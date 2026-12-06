// pm2 守护进程配置 —— 服务器上长期运行用（npm i -g pm2）
// 启动:  pm2 start ecosystem.config.cjs
// 开机自启: pm2 save && pm2 startup
// 日志:  pm2 logs marea-skill
module.exports = {
  apps: [{
    name: 'marea-skill',
    script: 'server.js',
    env: {
      PORT: 8100,
      // 上生产前务必设置：
      // SKILL_API_KEYS: '换一个长随机串',
      // CORS_ORIGINS: 'https://你的前端域名,http://localhost:5173',
    },
    max_memory_restart: '300M',
    time: true,
  }],
};
