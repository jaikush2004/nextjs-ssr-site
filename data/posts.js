// Block types: h (heading), p (paragraph), ul (list), code (code block)
export const posts = [
  {
    slug: 'host-react-on-s3-cloudfront-securely',
    title: 'How I host a React app on S3 and CloudFront securely',
    excerpt: 'Keep the bucket private, serve through CloudFront with OAC, and verify caching with one header.',
    date: '2026-12-10',
    readTime: '4 min read',
    tags: ['AWS', 'CloudFront', 'React'],
    content: [
      { t: 'p', v: 'A React build is just static files, so S3 plus CloudFront is a cheap and fast way to host it. The important part is doing it securely.' },
      { t: 'h', v: 'The idea' },
      { t: 'ul', v: [
        'Keep the S3 bucket private (Block Public Access stays ON).',
        'Put CloudFront in front and use Origin Access Control (OAC) so only CloudFront can read the bucket.',
        'Add a bucket policy that allows the CloudFront distribution to call s3:GetObject.',
        'Use the CachingOptimized cache policy and redirect HTTP to HTTPS.',
      ] },
      { t: 'h', v: 'Upload with the right cache headers' },
      { t: 'code', v: 'aws s3 sync dist/ s3://my-bucket --delete \\\n  --exclude "index.html" \\\n  --cache-control "public,max-age=31536000,immutable"\n\naws s3 cp dist/index.html s3://my-bucket/index.html \\\n  --cache-control "no-cache"' },
      { t: 'p', v: 'Hashed asset files can be cached for a year. index.html must not be cached, so new deployments show up immediately.' },
      { t: 'h', v: 'Verify caching' },
      { t: 'code', v: 'curl -I https://dxxxxxxxx.cloudfront.net/assets/index-XXXX.js\n# second request should show: X-Cache: Hit from cloudfront' },
    ],
  },
  {
    slug: 'ssr-vs-csr-vs-ssg-simple-words',
    title: 'SSR vs CSR vs SSG in simple words',
    excerpt: 'Where the HTML is created decides speed, SEO and server cost.',
    date: '2026-12-12',
    readTime: '3 min read',
    tags: ['Next.js', 'Web'],
    content: [
      { t: 'p', v: 'All three are ways of deciding where and when the HTML of a page is created.' },
      { t: 'ul', v: [
        'CSR (client-side rendering): the browser downloads JavaScript and builds the page. The first HTML is almost empty.',
        'SSR (server-side rendering): the server builds the full HTML on every request and sends it ready to the browser.',
        'SSG (static site generation): the HTML is built once at build time and served as a file.',
      ] },
      { t: 'h', v: 'When to use what' },
      { t: 'ul', v: [
        'SSR: pages with fresh or personalised data that also need good SEO.',
        'SSG: content that rarely changes, like documentation.',
        'CSR: dashboards behind a login where SEO does not matter.',
      ] },
      { t: 'h', v: 'See SSR yourself' },
      { t: 'code', v: 'curl http://localhost:3000/blog\n# the full list of posts is already inside the HTML response' },
      { t: 'p', v: 'In the Next.js App Router, adding export const dynamic = "force-dynamic" makes a route render on every request.' },
    ],
  },
  {
    slug: 'pm2-in-five-minutes',
    title: 'PM2 in 5 minutes: keep your Node app alive',
    excerpt: 'Run a Node app in the background, restart it on crashes and start it again after a reboot.',
    date: '2026-12-15',
    readTime: '3 min read',
    tags: ['PM2', 'Linux', 'Node.js'],
    content: [
      { t: 'p', v: 'If you start a Node app with node server.js, it stops when you close the terminal. PM2 is a process manager that keeps it running.' },
      { t: 'code', v: 'sudo npm install -g pm2\npm2 start ecosystem.config.js     # start the app\npm2 list                          # see all apps and their status\npm2 logs my-app                   # live logs\npm2 restart my-app\npm2 save                          # remember the current process list\npm2 startup                       # prints a command to start PM2 on boot' },
      { t: 'ul', v: [
        'Run the command that "pm2 startup" prints, with sudo. Then run "pm2 save".',
        'Use max_memory_restart to restart an app that leaks memory.',
        'Keep your settings in ecosystem.config.js so they live in Git.',
      ] },
    ],
  },
  {
    slug: 'github-actions-to-ec2-deploy',
    title: 'A simple CI/CD pipeline: GitHub Actions to EC2',
    excerpt: 'Push to main, build in CI, then run a deploy script on the server over SSH.',
    date: '2026-12-18',
    readTime: '4 min read',
    tags: ['CI/CD', 'GitHub Actions', 'AWS'],
    content: [
      { t: 'p', v: 'The pipeline has two jobs. CI installs dependencies and builds the app. CD connects to the server over SSH and runs a deploy script.' },
      { t: 'h', v: 'Secrets you need' },
      { t: 'ul', v: ['EC2_HOST: the public IP or Elastic IP of the server', 'EC2_USER: ubuntu', 'EC2_SSH_KEY: the private key used only for deployments'] },
      { t: 'h', v: 'The deploy script does' },
      { t: 'code', v: 'git pull  ->  npm ci  ->  npm run build  ->  pm2 reload  ->  health check' },
      { t: 'p', v: 'If the health check fails, the script exits with an error and the workflow turns red, so you notice right away.' },
    ],
  },
  {
    slug: 'nginx-reverse-proxy-for-node',
    title: 'Nginx as a reverse proxy for a Node app',
    excerpt: 'Why Node should not face the internet directly, and the 10 lines that fix it.',
    date: '2026-12-20',
    readTime: '3 min read',
    tags: ['Nginx', 'Linux'],
    content: [
      { t: 'p', v: 'A Node app usually listens on port 3000. Nginx listens on port 80 or 443 and forwards requests to it. This gives you one public entry point, HTTPS support and extra protection.' },
      { t: 'code', v: 'server {\n    listen 80;\n    server_name _;\n\n    location / {\n        proxy_pass http://127.0.0.1:3000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n}' },
      { t: 'code', v: 'sudo nginx -t                 # always test the config first\nsudo systemctl reload nginx' },
      { t: 'p', v: 'Open only ports 80 and 443 in the Security Group. Port 3000 stays private on the server.' },
    ],
  },
  {
    slug: 'linux-commands-for-troubleshooting',
    title: 'Linux commands I use every day for troubleshooting',
    excerpt: 'A short checklist for when a server is slow, full or not responding.',
    date: '2026-12-22',
    readTime: '3 min read',
    tags: ['Linux', 'Troubleshooting'],
    content: [
      { t: 'code', v: 'uptime              # load average\nfree -h             # memory\ndf -h               # disk space\ntop                 # who is using CPU and memory\nss -tulnp           # which process listens on which port\njournalctl -u nginx -f   # live logs of a service\ntail -f /var/log/nginx/error.log\npm2 logs            # logs of PM2 apps' },
      { t: 'ul', v: [
        'Start with the symptom: slow, full, down or unreachable.',
        'Check the logs before you restart anything, so you do not lose evidence.',
        'Change one thing at a time and note what you changed.',
      ] },
    ],
  },
];

export const allTags = Array.from(new Set(posts.flatMap((p) => p.tags))).sort();

export function formatDate(iso) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
