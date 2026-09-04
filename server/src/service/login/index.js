const app = require('../../app');
// 复用 server 的 Redis 连接做登录限流；redisService 云函数在当前 Node 部署形态不存在
const { redisClient, getClientIp } = require('../../server');
const { FORBIDDEN_CODE } = require('../../constant');
const { isValidUser } = require('../../utils/bUtils');
const { FORBIDDEN_ERROR_CODE } = require('../../exception/errorCode');
const MyError = require('../../exception');

const db = app.database();
const _ = db.command;

/**
 * 登录
 * @param event
 * @param context
 */
exports.main = async (event, context) => {
  // 用 XFF 等头取真实来源 IP，避免网关部署下退化为网关 IP 导致全站共享节流；
  // 取舍：XFF 可被客户端伪造，仅在信任网关会覆写 XFF 的部署下用作限流依据
  const clientIp = getClientIp(context);
  const { captcha } = event;
  if (!captcha) {
    console.error(`captcha is null, ip = ${clientIp}`);
    return null;
  }
  // 限流：同一 IP 3 秒内只允许一次登录尝试（SETNX + 过期）
  const getLock = await new Promise((resolve) => {
    redisClient.set(`login_${clientIp}`, '1', 'EX', 3, 'NX', (err, reply) => {
      if (err) {
        // Redis 异常时放行并告警，避免外部依赖故障导致登录不可用
        console.error(`login rateLimit redis error, ip = ${clientIp}`, err);
        resolve(true);
        return;
      }
      resolve(reply === 'OK');
    });
  });
  if (!getLock) {
    console.error(`cannot getLock, ip = ${clientIp}`);
    return FORBIDDEN_CODE;
  }

  // 登录
  const user = await db
    .collection('user')
    .where({
      captcha,
      captchaExpireTime: _.gt(new Date()),
      isDelete: false,
    })
    .limit(1)
    .get()
    .then(({ data }) => data[0]);
  // 用户不存在
  if (!user) {
    console.log(`user not exists, captcha = ${captcha}`);
    return null;
  }
  // 用户非法
  if (!isValidUser(user)) {
    console.error(`user is invalid, ip = ${clientIp}, user = ${JSON.stringify(user)}`);
    throw new MyError(FORBIDDEN_ERROR_CODE, '禁止访问');
  }

  // 创建登录凭证
  const ticket = app.auth().createTicket(user.unionId, {
    refresh: 30 * 24 * 60 * 60 * 1000, // 30 天刷新一次
  });

  // 存 session 登录态
  context.session.userInfo = user;

  return {
    ticket,
    user,
  };
};
