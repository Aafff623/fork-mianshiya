const app = require('../../../app');
const cheerio = require("cheerio");
// 消息正文会以前端 dangerouslySetInnerHTML 渲染，入库前必须过滤 XSS
const xss = require('xss');
const { getLoginUser } = require('../../user/userService');
const { isAdminUser } = require('../../../utils/bUtils');
const MyError = require('../../../exception');
const { FORBIDDEN_ERROR_CODE } = require('../../../exception/errorCode');

const db = app.database();
const sendMail = require('../../common/sendEmail/index').main;

/**
 * 发送系统消息（内部调用）
 * @param event
 * @param context
 * @return {Promise<*|boolean>}
 */
exports.main = async (event, context) => {
  const { toUserId, title, content, sendEmail = true, mailContent } = event;
  // 请求参数校验
  if (!toUserId || !title) {
    return false;
  }

  // 判断用户是否存在
  const user = await db
    .collection('user')
    .where({
      _id: toUserId,
      isDelete: false,
    })
    .limit(1)
    .get()
    .then(({ data }) => data[0]);
  if (!user) {
    return false;
  }

  // 发送邮件
  if (sendEmail && user.email) {
    const mailTitle = cheerio.load(title).text().trim();
    sendMail(
      {
        to: user.email,
        subject: `【面试鸭】${mailTitle}`,
        content: mailContent ?? content,
      },
      context,
    ).catch((e) => console.log('发送邮件失败', e));
  }

  // 封装数据（title / content 入库前统一过滤，防止存储型 XSS）
  const data = {
    toUserId,
    title: xss(title),
    content: xss(content ?? ''),
    fromUserId: 0,
    status: 0,
    type: 0,
    _createTime: new Date(),
    _updateTime: new Date(),
    isDelete: false,
  };

  // 插入数据
  return await db
    .collection('message')
    .add(data)
    .then((res) => {
      console.log(`addMessage succeed, id = ${res.id}`);
      return true;
    })
    .catch((e) => {
      console.error('addMessage error', e);
      return false;
    });
};

/**
 * 管理员手动投递消息（HTTP 路由专用入口）
 * 系统内部通知（审核、评论、回复等）仍直调上方 main，不受此鉴权限制
 * @param event
 * @param context
 */
exports.adminMain = async (event, context) => {
  // 获取当前登录用户
  const currentUser = await getLoginUser(context);
  // 仅管理员可操作
  if (!isAdminUser(currentUser)) {
    throw new MyError(FORBIDDEN_ERROR_CODE, '禁止访问');
  }
  return exports.main(event, context);
};
