# Jai Kushwah - Next.js SSR Website (EC2 + PM2 + GitHub Actions)

Server-side rendered website (Next.js App Router) with a complete production setup:
GitHub repo -> GitHub Actions (CI/CD) -> EC2 (Ubuntu) -> Nginx -> PM2 -> Next.js.

## 1. Local par chalao
1. Node.js 22 LTS (ya 20.9+) install karo.
2. Terminal mein:

   npm install        (isse package-lock.json banega, use commit karna zaroori hai)
   npm run dev        (http://localhost:3000)

3. Production jaisa test:

   npm run build
   npm start

## 2. Content badalna
Sab content `data/` folder mein hai:
- data/site.js     : naam, intro, skills, email, LinkedIn, GitHub link
- data/projects.js : projects
- data/posts.js    : notes (blog)

## 3. SSR check
- `curl http://localhost:3000/blog` : poora HTML seedha aata hai.
- /blog?q=pm2 : search server par hota hai.
- /status : server ki live info + deployed commit.

## 4. Project structure
- app/                 pages, API routes (health, contact)
- components/          Header, Footer, cards, contact form
- ecosystem.config.js  PM2 config
- deploy/nginx-site.conf   Nginx reverse proxy config
- server-scripts/      server par chalne wali scripts (setup, deploy, healthcheck)
- .github/workflows/deploy.yml   CI/CD pipeline

## 5. Deploy ka poora flow
Steps ka detail chat mein diya gaya hai. Short version:
1. GitHub repo banao aur code push karo (branch: main).
2. EC2 (Ubuntu) banao, Security Group: 22 (My IP), 80 (anywhere).
3. Server par: bash setup-server.sh  (Node, Nginx, PM2, swap)
4. Repo clone karo: ~/nextjs-ssr-site
5. Nginx config lagao, PM2 se app start karo, pm2 save aur pm2 startup.
6. server-scripts/deploy.sh ko ~/deploy.sh bana lo.
7. GitHub Secrets: EC2_HOST, EC2_USER, EC2_SSH_KEY.
8. main par push karo: pipeline chalegi aur server par deploy ho jayega.
