export const projects = [
  {
    slug: 's3-cloudfront-react-hosting',
    title: 'Secure React Hosting on AWS (S3 + CloudFront)',
    summary:
      'A React (Vite) app hosted on a private S3 bucket and served only through CloudFront over HTTPS with caching.',
    tools: ['Amazon S3', 'CloudFront', 'OAC', 'React (Vite)', 'AWS CLI'],
    problem:
      'A static React app should be fast, cheap and secure. Making the S3 bucket public is risky, and without a CDN every user hits the origin.',
    steps: [
      'Built the React application with Vite and generated the production build.',
      'Created a private S3 bucket with all public access blocked.',
      'Created a CloudFront distribution and secured the origin with Origin Access Control (OAC) and a bucket policy.',
      'Used the CachingOptimized cache policy and verified cache hits with the X-Cache response header.',
      'Documented the complete resource architecture with a diagram.',
    ],
    outcome:
      'The site is reachable only through CloudFront over HTTPS, the bucket stays private, and repeat requests are served from the edge cache.',
  },
  {
    slug: 'ec2-linux-automation-monitoring',
    title: 'Linux Automation and Monitoring on AWS EC2',
    summary:
      'Bash scripts and threshold-based alerts to automate routine server work and catch CPU, RAM and disk problems early.',
    tools: ['AWS EC2', 'Linux', 'Bash'],
    problem:
      'Manual server checks are slow and easy to forget, so resource problems are found only after something breaks.',
    steps: [
      'Wrote Bash scripts to automate routine administration and operational tasks on EC2 Linux servers.',
      'Implemented CPU, RAM and disk utilization checks with threshold-based alerts.',
      'Investigated and resolved live issues related to performance, disk usage and services.',
    ],
    outcome:
      'Routine tasks run without manual effort and resource problems are detected proactively instead of reactively.',
  },
  {
    slug: 'spring-boot-systemd-ec2',
    title: 'Java Spring Boot Deployment with systemd',
    summary:
      'A Spring Boot application deployed on an EC2 Linux server and managed as a systemd service.',
    tools: ['AWS EC2', 'Linux', 'Java', 'Spring Boot', 'systemd'],
    problem:
      'Running a Java app from a terminal stops when the session ends and does not recover after a reboot.',
    steps: [
      'Deployed the Spring Boot application on an EC2 Linux server.',
      'Created a systemd service for controlled start, stop, restart and boot-time behavior.',
      'Debugged deployment issues using service logs.',
    ],
    outcome: 'The application runs as a managed service that starts on boot and is easy to operate.',
  },
  {
    slug: 'github-actions-cicd',
    title: 'CI/CD Pipeline with GitHub Actions',
    summary: 'A GitHub Actions pipeline that automates the build and deployment workflow.',
    tools: ['GitHub Actions', 'Git', 'GitHub'],
    problem: 'Manual builds and deployments are repetitive and error-prone.',
    steps: [
      'Built a GitHub Actions workflow to automate the build and deployment steps.',
      'Validated and troubleshot the pipeline end to end in a live environment.',
    ],
    outcome: 'Code changes move through the pipeline with much less manual intervention.',
  },
  {
    slug: 'hardened-wordpress-lemp',
    title: 'Hardened WordPress Hosting on a LEMP Stack',
    summary: 'A production-style WordPress site on Linux, Nginx, MySQL and PHP with security hardening.',
    tools: ['Linux', 'Nginx', 'MySQL', 'PHP', 'WordPress'],
    problem: 'A default WordPress install is an easy target and needs proper server and application hardening.',
    steps: [
      'Set up the LEMP stack and deployed WordPress.',
      'Applied server and application hardening practices.',
      'Performed security assurance checks on the final setup.',
    ],
    outcome: 'A cleaner, more secure WordPress deployment that follows basic hardening practices.',
  },
  {
    slug: 'nextjs-ssr-ec2-pm2',
    title: 'This Website: Next.js SSR on EC2 with PM2 and CI/CD',
    summary:
      'A server-side rendered Next.js site running on EC2 behind Nginx, managed by PM2 and deployed by GitHub Actions.',
    tools: ['Next.js', 'AWS EC2', 'PM2', 'Nginx', 'GitHub Actions', 'Bash'],
    problem: 'A server-rendered app needs a running Node process, a reverse proxy and a repeatable way to ship changes.',
    steps: [
      'Built the SSR website with the Next.js App Router.',
      'Provisioned an Ubuntu EC2 instance and installed Node.js, Nginx and PM2.',
      'Kept the app alive with PM2 and exposed it through an Nginx reverse proxy.',
      'Wrote a deploy script on the server and a GitHub Actions workflow that runs it on every push to main.',
      'Added a health check endpoint and a status page that shows the deployed commit.',
    ],
    outcome: 'Every push to main builds, deploys and verifies the site automatically.',
  },
];
