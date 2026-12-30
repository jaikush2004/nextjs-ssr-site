import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Server Status',
  description: 'Live information from the server that rendered this page.',
};

function readDeployInfo() {
  try {
    const file = path.join(process.cwd(), 'deploy-info.json');
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return null;
  }
}

function formatDuration(totalSeconds) {
  const s = Math.floor(totalSeconds);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  return `${d}d ${h}h ${m}m`;
}

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(0)} MB`;

export default function StatusPage() {
  const deploy = readDeployInfo();
  const mem = process.memoryUsage();

  const rows = [
    ['Rendered at (IST)', new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })],
    ['Server hostname', os.hostname()],
    ['Operating system', `${os.type()} ${os.release()}`],
    ['Node.js version', process.version],
    ['Environment', process.env.NODE_ENV || 'development'],
    ['App uptime', formatDuration(process.uptime())],
    ['Server uptime', formatDuration(os.uptime())],
    ['App memory (RSS)', mb(mem.rss)],
    ['CPU cores', String(os.cpus().length)],
  ];

  return (
    <section className="container page narrow">
      <h1 className="page-title">Server status</h1>
      <p className="page-sub">
        This page is rendered on the server for every request. After each deployment you can see the new commit here.
      </p>
 <p className="page-sub">
        This page is rendered on the server for every request. After each deployment you can see the new commit here.
      </p>
      <div className="card">
        <h3>Deployment</h3>
        {deploy ? (
          <table className="table">
            <tbody>
              <tr><th>Commit</th><td><code>{deploy.commit}</code></td></tr>
              <tr><th>Message</th><td>{deploy.message}</td></tr>
              <tr><th>Deployed at (UTC)</th><td>{deploy.deployedAt}</td></tr>
            </tbody>
          </table>
        ) : (
          <p className="muted">No deployment info yet. It appears after the first run of the deploy script on the server.</p>
        )}
      </div>

      <div className="card mt-sm">
        <h3>Server</h3>
        <table className="table">
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k}><th>{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
