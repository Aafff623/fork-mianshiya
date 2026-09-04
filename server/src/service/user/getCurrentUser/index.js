const { CURRENT_USER_SAFE_FIELDS } = require('../../../constant');
const { getLoginUser } = require('../userService');

/**
 * 获取当前登录用户信息
 * 返回白名单字段，剔除 email 等敏感/凭据类信息
 * @param event
 * @param context
 * @return {Promise<boolean|number>}
 */
exports.main = async (event, context) => {
  try {
    const currentUser = await getLoginUser(context);
    // 字段白名单过滤
    const safeUser = {};
    Object.keys(CURRENT_USER_SAFE_FIELDS).forEach((field) => {
      if (currentUser[field] !== undefined) {
        safeUser[field] = currentUser[field];
      }
    });
    return {
      code: 200,
      data: safeUser,
      message: 'ok',
    };
  } catch (e) {
    return null;
  }
};
