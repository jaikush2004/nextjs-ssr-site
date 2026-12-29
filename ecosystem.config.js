module.exports = {
  apps: [
    {
      name: 'nextjs-ssr-site',
      script: './server.js',
      cwd: '/var/www/nextjs-ssr-site',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '700M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        HOSTNAME: '127.0.0.1'
      }
    }
  ]
};module.exports = {
  apps: [
    {
      name: 'nextjs-ssr-site',
      script: './server.js',
      cwd: '/var/www/nextjs-ssr-site',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '700M',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        HOSTNAME: '127.0.0.1'
      }
    }
  ]
};
