// PM2 config: app ko background mein chalata hai, crash par restart karta hai
module.exports = {
  apps: [
    {
      name: 'nextjs-ssr-site',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000 -H 127.0.0.1', // sirf server ke andar sunta hai, bahar Nginx se aayega
      cwd: __dirname,
      exec_mode: 'fork',
      instances: 1,
      autorestart: true,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'production',
        SITE_URL: 'http://YOUR_DOMAIN_OR_EC2_IP', // apna URL daalo (sitemap ke liye)
      },
    },
  ],
};
