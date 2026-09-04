const express = require('express');
const bodyParser = require('body-parser');
const expressSession = require('express-session');
const redis = require('redis');
const { redisConfig } = require('./config/getConfig');
const { BLACK_IP_LIST, FORBIDDEN_CODE } = require('./constant');
const MyError = require('./exception');
const RedisStore = require('connect-redis')(expressSession);

// 创建Redis连接配置
const redisClient = redis.createClient(redisConfig);
redisClient.on('connect', function () {
  console.log('Redis client connected');
});
redisClient.on('error', function (e) {
  console.error(e);
});

// 请求大小限制
const requestLimit = '5120kb';

// 临时 IP 黑名单
const tempBlackIpList = [];

// CORS 白名单：仅允许配置的前端来源携带凭据跨域（CLIENT_ORIGIN，逗号分隔），
// 缺省覆盖本地开发地址，线上前端域名固定保留
const ALLOWED_ORIGINS = (
  process.env.CLIENT_ORIGIN
    ? process.env.CLIENT_ORIGIN.split(',')
    : ['http://localhost:8000', 'http://local.mianshiya.com:8000']
).concat(['https://fly.mianshiya.com']);

// 会话密钥：部署必须通过 SESSION_SECRET 注入；缺省使用随机值，重启后所有会话失效
const SESSION_SECRET =
  process.env.SESSION_SECRET || require('crypto').randomBytes(32).toString('hex');
if (!process.env.SESSION_SECRET) {
  console.warn('SESSION_SECRET 未配置，已使用随机密钥，重启后所有会话将失效');
}

class CloudBaseRunServer {
  constructor() {
    this.server = express();
    this.server.use(bodyParser.urlencoded({ extended: false, limit: requestLimit }));
    this.server.use(bodyParser.json({ limit: requestLimit }));
    this.server.set('x-powered-by', false);
    this.server.all('*', (req, res, next) => {
      // 仅白名单来源反射 Origin 并允许凭据，防止任意站点带 cookie 跨域
      const origin = req.get('Origin');
      if (origin && ALLOWED_ORIGINS.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Access-Control-Allow-Credentials', 'true');
        // 允许跨域请求的方法
        res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS, DELETE, PUT');
        // 允许跨域请求 header 携带哪些东西
        res.header(
          'Access-Control-Allow-Headers',
          'Origin, X-Requested-With, Content-Type, Accept, If-Modified-Since',
        );
        // 预检请求短路返回，避免落入 POST 路由 404
        if (req.method === 'OPTIONS') {
          res.sendStatus(204);
          return;
        }
      }
      next();
    });
    // 设置Express的Session存储中间件(跟之前session设置方法一样，只加了store项为redis存储)
    this.server.use(
      expressSession({
        // store session存储实例，默认为一个新的 MemoryStore 实例。
        store: new RedisStore({ client: redisClient }), // 只需设置这个就可存储到redis
        name: 'session_id', // 默认connect.sid
        secret: SESSION_SECRET,
        resave: false, // 强制保存，如果session没有被修改也要重新保存,默认true(推荐false)
        saveUninitialized: true, // 如果原先没有session那么就设置，否则不设置(推荐true)
        rolling: true, // 每次请求更新有效时长
        cookie: {
          // Cookie 域仅在显式配置 COOKIE_DOMAIN 时下发；缺省不设置以保证本地开发可用
          ...(process.env.COOKIE_DOMAIN ? { domain: process.env.COOKIE_DOMAIN } : {}),
          // 全局设置cookie,就是访问随便api就会设置cookie，也可以在登录的路由下单独设置
          maxAge: 1000 * 60 * 60 * 24 * 15, // 15 天后过期
          httpOnly: true, // 是否允许客户端修改cookie,(默认true 不能被修改)
        },
      }),
    );
  }

  setRoute(path, handlerFunction) {
    const handler = async (req, res) => {
      // 黑名单过滤
      const requestClientIp = getClientIp(req);
      if (
        !requestClientIp ||
        BLACK_IP_LIST.includes(requestClientIp) ||
        tempBlackIpList.includes(requestClientIp)
      ) {
        console.error(`ip ${requestClientIp} is in blackList, banned!`);
        // 黑名单命中必须给出 403 响应并终止，而不是静默返回常量
        res.status(403).json({
          code: FORBIDDEN_CODE,
          data: null,
          message: 'forbidden',
        });
        return;
      }
      const event = req.body;
      if (event?.pageSize === 100) {
        tempBlackIpList.push(requestClientIp);
        console.log('tempBlackIpList = ' + JSON.stringify(tempBlackIpList));
      }
      let result;
      try {
        const startTime = new Date().getTime();
        let params;
        if (event.file) {
          let eventCopy = { ...event };
          eventCopy.file = undefined;
          params = JSON.stringify(eventCopy);
        } else {
          params = JSON.stringify(event);
        }
        console.log(
          `req start path = ${req.path}, clientIp = ${requestClientIp}, params = ${params}`,
        );

        result = await handlerFunction(event, req, res);
        console.log(
          `req end path = ${req.path}, clientIp = ${requestClientIp}, params = ${params}, costTime = ${new Date().getTime() - startTime}`,
        );
      } catch (e) {
        // 全局异常处理
        if (e instanceof MyError) {
          result = {
            code: e.code,
            message: e.message,
            data: null,
          };
        } else {
          result = {
            code: 500,
            data: null,
            message: 'server error',
          };
        }
        console.error(
          `req error path = ${req.path}, clientIp = ${requestClientIp}, params = ${JSON.stringify(
            event,
          )}`,
          e,
        );
      }

      res.send(result);
    };
    const contextPath = '/api';
    this.server.post(contextPath + path, handler);
  }

  listen(port, ...args) {
    this.server.listen(port, ...args);
    console.log(`server start at ${port}, env = ${process.env.NODE_ENV}`);
  }
}

/**
 * 获取真实客户端 ip
 * @param req
 * @returns {*|string}
 */
function getClientIp(req) {
  if (!req) {
    return '';
  }
  return (
    req.headers['x-forwarded-for'] ||
    req.connection?.remoteAddress ||
    req.socket?.remoteAddress ||
    req.connection?.socket?.remoteAddress ||
    req.ip
  );
}

module.exports.CloudBaseRunServer = CloudBaseRunServer;
// 复用同一 Redis 连接（如登录限流），避免各服务重复建连
module.exports.redisClient = redisClient;
// 服务内部复用同一套真实客户端 IP 提取逻辑（如登录限流），与黑名单过滤保持一致
module.exports.getClientIp = getClientIp;
