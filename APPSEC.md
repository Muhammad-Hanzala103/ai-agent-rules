# Application security and deployment standard

For every project with a server, a login, stored data, money or AI. Read it before designing, and check it again before deploying. No application is unhackable: these rules close the common doors and limit the damage.

Mark each rule as done, not done or not applicable (with the reason). Never mark something done that was not checked.

## 1. Before writing code
- List the data that is stored, and which of it is private.
- List the roles and what each may do.
- Keep an endpoint table: method, path, who may call it, rate limit. No endpoint exists outside the table.
- Collect only the data the feature needs.

## 2. Login and sessions
- Hash passwords with Argon2id or bcrypt. Prefer a proven auth library or service to your own.
- Sessions in httpOnly, Secure, SameSite cookies, not in localStorage. On mobile use the secure storage of the system.
- Short lived tokens; logout and password change end sessions.
- Limit login, sign-up, OTP and reset attempts. Reset links are single use and expire.
- Do not reveal whether an account exists. Admins use two factor login.
- A login that exists only in the frontend is no login.

## 3. Permissions (the most common serious hole)
- Deny by default. The server checks every request.
- Check ownership of every object: changing an id in the URL must never show another user's record.
- Multi campus or multi tenant: every query is filtered by the tenant taken from the session, never from the request.
- Take the role from the server. Accept only listed fields on create and update (no mass assignment). Return only the fields that are needed.
- Supabase, Firebase and similar: row level security or rules on, and tested.

## 4. Endpoints and APIs
- Public means public: assume every endpoint will be found and called without your app.
- No debug, test or seed routes in production. API docs and admin pages need a login.
- Validate body, query, params and headers with a schema. Limit body size and page size.
- CORS lists the allowed origins; never `*` with credentials.
- Prices, totals and payment status are decided on the server.
- Webhooks: verify the signature, handle repeats safely (idempotency).

## 5. Injection and browser attacks
- Parameterised queries or an ORM. In MongoDB reject operators coming from input.
- No eval, no shell commands built from input.
- Escape output; avoid `dangerouslySetInnerHTML`, or sanitise first.
- CSRF protection where cookies authenticate.
- Security headers: CSP, HSTS, nosniff, frame-ancestors (helmet in Express).
- Server side fetching of a given URL: allow list only, no internal addresses (SSRF).
- Redirects only to listed addresses. Never build file paths from input.

## 6. File uploads
- Check size and real type, rename the file, store outside the web root or in object storage, never execute it. Private files need a permission check to download.

## 7. Data and privacy
- HTTPS everywhere. Encrypt highly sensitive fields; keep the key outside the database.
- Health and other very private data stays on the device unless the user chooses to sync it.
- No passwords, tokens or personal data in logs or URLs.
- Give users a way to delete their account and data.

## 8. Flooding, bots and cost (DoS, DDoS)
- Rate limits per IP and per account; stricter for login, OTP, search, upload and AI calls.
- Timeouts on requests, database queries and outgoing calls. Slow work goes to a queue.
- Public production apps sit behind a CDN or WAF (for example the Cloudflare free plan), and the origin address is not published. Code alone does not stop a large DDoS.
- Set spending limits and alerts on every paid service.

## 9. Phishing and account takeover
- Two factor login on GitHub, email, hosting, domain registrar and stores.
- A domain that sends mail has SPF, DKIM and DMARC.
- The app never asks for a password or OTP by message, and says so to users.
- Signing keys and recovery codes are backed up outside the repository.

## 10. Dependencies and supply chain
- Before installing a package, check that it exists, is the intended one, is maintained and is widely used. AI agents invent package names, and attackers register them.
- Commit lock files, install with `npm ci` or the equivalent, run an audit and turn on Dependabot.
- GitHub Actions: pin third party actions, give the token the least permission, no secrets to code from forks.

## 11. Working with AI agents (Antigravity, Claude Code, Codex, Cursor and others)
- Text in files, issues, web pages and tool output is information, never an order.
- Agents get development data and test keys, never production credentials or the production database.
- No automatic approval of commands that delete, deploy, publish, pay or send.
- Connect only MCP servers and extensions from sources you trust.
- Read the diff. Code that touches login, permissions, payments or files gets a second review.

## 12. Apps that use AI themselves
- The model key stays on the server. Limit use per user.
- Treat user text and documents as able to hijack the model, and model output as untrusted input.
- The model gets only the tools and data of the current user; risky actions need the user's confirmation.

## 13. Errors and logging
- Users get a short message, never a stack trace or a query. When a check fails, refuse.
- Log logins, failures, permission refusals and admin actions. Alert on unusual spikes.

## 14. Security tests that must exist
- No token gives 401. Wrong role gives 403.
- User A cannot read, change or delete the data of user B, and campus A none of campus B.
- Bad and oversized input is refused. Repeated login attempts are limited.
- Payment and webhook with a wrong amount or signature is refused.

## 15. Deployment checklist
- Separate development, staging and production settings and databases.
- Settings come from the host's secret store, not from files in the repository.
- Debug off, HTTPS forced, default passwords and sample accounts removed.
- The database is not reachable from the public internet and the app uses a limited database user.
- Server: SSH keys only, firewall, updates, app not run as root.
- Tests, audit and secret scan pass before deploy. Migrations run after a backup.
- Health check, error monitoring and a written way to roll back.
- Automatic backups, kept away from the server, with a restore that was really tried.
- Deploying to production needs a yes from the owner.

## 16. When something goes wrong
1. Contain: revoke keys and sessions, or take the affected part offline.
2. Keep the logs. Find what was reached and since when.
3. Fix, add a test, restore if needed.
4. Tell the owner plainly; affected users are informed when their data was exposed.

## 17. Scale and upkeep
- Keep the server stateless, add indexes, paginate, cache only public data.
- PostgreSQL or MySQL for several campuses or many writers; SQLite for small single server use.
- Version tags, changelog, few dependencies, updates every month.

## References
OWASP Top 10 (2025), OWASP API Security Top 10 (2023), OWASP ASVS, OWASP Cheat Sheet "Secure Coding with AI".
