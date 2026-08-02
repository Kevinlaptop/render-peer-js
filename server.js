const { PeerServer } = require('peer');

// Render自动注入PORT环境变量
const port = process.env.PORT || 9000;

const server = PeerServer({
  port: port,
  path: '/peerjs',
  allow_discovery: true,
  proxied: true // 适配Render反向代理，必须加
});

server.on('connection', (client) => {
  console.log('客户端连接成功：', client.id);
});

server.on('close', () => {
  console.log('服务已关闭');
});

console.log(`✅ PeerJS信令服务启动成功，端口：${port}，路径：/peerjs`);