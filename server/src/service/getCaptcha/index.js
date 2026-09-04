const crypto = require('crypto');
// 复用全局 CloudBase 实例（与其他 server 服务一致）
const app = require('../../app');

/**
 * 生成 6 位小写随机码（等价 random-string({ length: 6 }).toLowerCase()，免新增依赖）
 * @returns {string}
 */
function generateCaptcha() {
  return crypto.randomInt(0, 36 ** 6).toString(36).padStart(6, '0');
}

/**
 * 获取动态码（用户注册）
 * 兼容两种入参：云函数事件（queryStringParameters）与 Express body/query
 * @param event
 */
exports.main = async (event, context) => {
  let { userInfo, unionId, from, mpOpenId, mnOpenId } = event.queryStringParameters || event;
  console.log(userInfo);

  if (typeof userInfo === 'string') {
    userInfo = JSON.parse(userInfo);
  }

  // 校验来源
  if (!userInfo || !unionId || !['mp', 'mn'].includes(from)) {
    return {
      code: 401,
    };
  }

  const db = app.database();

  // 用户是否已存在
  const user = await db
    .collection('user')
    .where({
      unionId,
    })
    .limit(1)
    .get()
    .then(({ data }) => data[0]);

  // 被删除或封号，禁止获取动态码
  if (user && (user.isDelete || user.authority === 'ban')) {
    console.log(`user unionId = ${unionId} try getCaptcha`);
    return {
      result: false,
    };
  }

  // 生成 10 分钟有效且唯一的验证码
  let captcha;
  while (true) {
    captcha = generateCaptcha();
    // 防止冲突
    const tmpUser = await db
      .collection('user')
      .where({
        captcha,
        isDelete: false,
      })
      .limit(1)
      .get()
      .then(({ data }) => data[0]);
    // 验证码未被使用或已过期
    if (
      !tmpUser ||
      !tmpUser.captchaExpireTime ||
      tmpUser.captchaExpireTime.getTime() < new Date().getTime()
    ) {
      break;
    }
  }
  const captchaExpireTime = new Date();
  captchaExpireTime.setTime(captchaExpireTime.getTime() + 10 * 60 * 1000);

  let result;
  // 不存在则创建, 存在则更新
  if (!user) {
    // 设置默认昵称
    const totalUser = await db
      .collection('user')
      .where({
        isDelete: false,
      })
      .count()
      .then((res) => res.total);
    userInfo.nickName = `鸭鸭${totalUser + 1}`;
    // 默认为男性
    if (!userInfo.gender) {
      userInfo.gender = 0;
    }
    result = await db
      .collection('user')
      .add({
        unionId,
        mpOpenId: mpOpenId,
        mnOpenId: mnOpenId,
        ...userInfo,
        captcha,
        captchaExpireTime,
        score: 0,
        favourQuestionIds: [],
        thumbCommentIds: [],
        interests: [],
        _createTime: new Date(),
        _updateTime: new Date(),
        isDelete: false,
      })
      .then((res) => {
        console.log('addUser succeed');
        return true;
      })
      .catch((e) => {
        return false;
      });
  } else {
    let updateData = {
      mpOpenId: mpOpenId,
      mnOpenId: mnOpenId,
      captcha,
      captchaExpireTime,
      _updateTime: new Date(),
    };

    result = await db
      .collection('user')
      .doc(user._id)
      .update(updateData)
      .then((res) => {
        console.log('updateUser succeed');
        return true;
      })
      .catch((e) => {
        return false;
      });
  }

  return {
    result,
    captcha,
  };
};
