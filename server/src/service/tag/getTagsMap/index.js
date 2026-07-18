const { getTagsMap } = require('../tagService');
/**
 * 获取标签
 * @param event
 * @param context
 * @maintainer threetwoa
 */
exports.main = async (event, context) => {
  return getTagsMap();
};
