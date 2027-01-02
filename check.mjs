// Looks for keys, private files and personal data before something is pushed.
//   node check.mjs [folder]             files that Git holds now, and those that are staged
//   node check.mjs [folder] --history   every version of every file, before a repository becomes public
// Shows places, never whole values. Exit code 1: do not push.
import { execFileSync } from 'node:child_process';

const all = process.argv.includes('--history');
const folder = process.argv.slice(2).find((it) => !it.startsWith('--')) ?? '.';
const git = (args, input) => execFileSync('git', ['-C', folder, ...args], { input, maxBuffer: 1 << 30, stdio: ['pipe', 'pipe', 'inherit'] });

const STOP = {
  'Google key': /AIza[\w-]{35}|AQ\.[\w-]{40,}|GOCSPX-[\w-]{28}/, 'AI service key': /sk-(?:proj-|or-v1-|ant-)?[A-Za-z0-9_-]{32,}|gsk_[A-Za-z0-9]{40,}|hf_[A-Za-z]{30,}/,
  'GitHub token': /gh[pousr]_[A-Za-z0-9]{36}|github_pat_\w{60,}/, 'cloud or payment key': /AKIA[0-9A-Z]{16}|[sr]k_live_\w{20,}|sb_secret_[\w-]{20,}|SG\.[\w-]{20,}\.[\w-]{30,}/,
  'chat token': /xox[baprs]-[\w-]{20,}|\b\d{8,10}:AA[\w-]{33}\b|\bEAA[A-Za-z0-9]{80,}/, 'private key': /-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----\s*[A-Za-z0-9+/=]{20,}/,
  'database address with password': /(?:mongodb(?:\+srv)?|postgres(?:ql)?|mysql(?:\+\w+)?|redis):\/\/[^\s:@/"'<>]+:(?!(?:pass|password|postgres|root|user|admin)@|\$|<|\{|your)[^\s@"'<>]{4,}@(?!localhost|127\.)/i,
};
const LOOK = {
  'secret with a fallback value': /(?:process\.env\.|process\.env\[["']|getenv\(["']|environ\.get\(["'])\w*(?:SECRET|KEY|TOKEN|PASSWORD|PASS)\w*["'\]]*\s*(?:\|\||\?\?|,)\s*["'][^"'\s]{4,}["']/i,
  'password or key in the code': /(?:password|passwd|secret|api_?key|access_?token)["']?\s*[:=]\s*["'](?!your|example|change|test|<|\$|\{)[^"'\s]{8,80}["']/i,
  'e-mail address': /[\w.%+-]{3,}@(?:gmail|yahoo|hotmail|outlook|icloud)\.com/i, 'phone number': /(?<![\d.])(?:\+92|0092|0)[\s-]?3\d{2}[\s-]?\d{7}(?!\d)/, 'CNIC number': /\b\d{5}-\d{7}-\d\b/,
};
const FILES = /(^|\/)(\.env(\.(?!example$|sample$|template$)[\w.]+)?|[^/]*\.(db|sqlite3?|sqlite-(wal|shm)|bak|dump|mdf|ldf|jks|keystore|p12|pfx|pem|ppk|kdbx)|id_(rsa|ed25519|ecdsa)|service[-_]?account[^/]*\.json|client_secret[^/]*\.json|key\.properties)$/i;
const DATA = /\.(xlsx?|csv|sql)$/i;
const REBUILT = /(^|\/)(node_modules|\.venv|venv|__pycache__|\.vs)\//;
const PLAIN = /\.(png|jpe?g|gif|webp|ico|mp[34]|wav|ogg|webm|ttf|otf|woff2?|zip|apk|exe|dll|pdf|docx|pptx|xlsx)$|(^|\/)[^/]*lock[^/]*$/i;

const found = new Map();
const add = (level, what, where) => found.set(`${level}|${what}|${where}`, [level, what, where]);
const places = new Map();
for (const line of git(['ls-files', '-s']).toString().split('\n')) if (line) places.set(line.split('\t')[1], line.split(/\s/)[1]);
let list = [...places].map(([path, id]) => [id, path]);
if (all) list = git(['rev-list', '--objects', '--all']).toString().split('\n').map((it) => [it.slice(0, 40), it.slice(41)]).filter(([, path]) => path);

for (const [, path] of list) {
  if (REBUILT.test(path)) add('STOP', 'folder that can be made again', path.replace(/(node_modules|\.venv|venv|__pycache__|\.vs)\/.*/, '$1/'));
  else if (FILES.test(path)) add(/(^|\/)(tests?|fixtures)\//i.test(path) ? 'look' : 'STOP', 'private kind of file', path);
  else if (DATA.test(path)) add('look', 'data file, make sure it holds no real people', path);
}
list = list.filter(([, path]) => !PLAIN.test(path) && !REBUILT.test(path));
const names = new Map(list);
const data = list.length ? git(['cat-file', '--batch'], [...names.keys()].join('\n') + '\n') : Buffer.alloc(0);
for (let at = 0; at < data.length;) {
  const end = data.indexOf(10, at), [id, kind, size] = data.subarray(at, end).toString().split(' ');
  if (kind === 'missing') { at = end + 1; continue; }
  const text = kind === 'blob' && +size < 6e6 ? data.subarray(end + 1, end + 1 + +size).toString('latin1') : '';
  at = end + 2 + +size;
  for (const [level, rules] of [['STOP', STOP], ['look', LOOK]]) for (const [what, rule] of Object.entries(rules)) {
    const hit = rule.exec(text);
    if (hit) add(level, what, `${names.get(id)}:${text.slice(0, hit.index).split('\n').length}`);
  }
}
let mail = '';
try { mail = git(['config', 'user.email']).toString().trim(); } catch { /* none set */ }
if (!/noreply/.test(mail)) add('look', 'commits carry a real e-mail address', 'git config user.email');

const rows = [...found.values()].sort((a, b) => (a[0] === 'STOP' ? 0 : 1) - (b[0] === 'STOP' ? 0 : 1));
for (const [level, what, where] of rows) console.log(`${level}  ${what}: ${where}`);
const stops = rows.filter(([level]) => level === 'STOP').length;
console.log(stops ? `${stops} to take out before the push. A key that was ever pushed must be replaced at its provider.` : `Nothing that stops a push. ${rows.length} to look at.`);
process.exit(stops ? 1 : 0);
