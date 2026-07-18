/** 从环境变量解析云开发登录凭据，真实私钥不得落盘到仓库。 */
const credentials = process.env.TCB_CUSTOM_LOGIN_KEY_JSON
  ? JSON.parse(process.env.TCB_CUSTOM_LOGIN_KEY_JSON)
  : undefined;

/** 默认配置 */
module.exports = {
  tcbConfig: {
    env: 'mianshiya-test-xxx', // 改为你的云开发 id
    secretId: 'xxx',
    secretKey: 'xxx',
    credentials,
  },
  redisConfig: {
    host: 'xxx.com',
    port: '6379',
    password: 'xxx',
  },
};
