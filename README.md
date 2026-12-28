# AI Agent Rules

**One file that makes your AI coding agent work like a careful professional: it creates the repository, pushes your work, writes the README, and keeps your keys off GitHub.**

![Format](https://img.shields.io/badge/format-Markdown-1f6feb) ![Checker](https://img.shields.io/badge/checker-Node.js-3c873a) ![License](https://img.shields.io/badge/license-MIT-c08f2b)

### [⬇ Download AGENT-RULES.md](https://github.com/Muhammad-Hanzala103/ai-agent-rules/releases/latest/download/AGENT-RULES.md)

## Contents

1. [Quick start](#quick-start)
2. [Roman Urdu mein](#roman-urdu-mein)
3. [What your agent will do](#what-your-agent-will-do)
4. [How it works](#how-it-works)
5. [Which agents](#which-agents)
6. [The checker](#the-checker)
7. [Changing the rules](#changing-the-rules)
8. [Common problems](#common-problems)
9. [Known limits](#known-limits)
10. [License](#license)

## Quick start

1. Download `AGENT-RULES.md` and put it into any project folder.
2. Open that folder in your agent and write:

   > Read AGENT-RULES.md and do Part 1 for me.

3. The agent names what it wants to do without asking each time, and waits for your one yes. Then it sets everything up.
4. Start a new session. The rules now hold for all your projects.

You need [Git](https://git-scm.com), the [GitHub CLI](https://cli.github.com) and [Node.js](https://nodejs.org). If one is missing, the agent tells you. You sign in to GitHub yourself; never give an agent a password or token.

## Roman Urdu mein

1. Upar **Download** dabayein aur file apne project folder mein rakhein.
2. Apne agent (Antigravity, Codex, Claude, koi bhi) ko likhein: **"Read AGENT-RULES.md and do Part 1 for me."**
3. Agent ek dafa ijazat maangega, phir sab khud set kar dega.
4. Us ke baad naya session kholein. Ab yeh rules aap ke har project par chalenge.

## What your agent will do

| Rule | In short |
|---|---|
| **GitHub** | A new project gets a private repository, with a commit and push after every finished task |
| **Secrets** | Keys, `.env`, databases and data of real people never go to GitHub, not even into a private repository |
| **README** | Every project gets a complete README, without invented claims |
| **Downloads** | Finished apps are published as files that people can download |
| **Storage** | Build leftovers are cleaned up; your own files are never deleted without a yes |
| **Fonts** | A matching set for Urdu, Arabic and English. Leave this part out if you have your own |
| **Quality** | Test before saying "done", and say plainly what was not checked |

It always asks first before it makes something public, force-pushes, deletes a repository, spends money or sends messages.

## How it works

```mermaid
flowchart LR
  File[AGENT-RULES.md] -->|Part 1: setup| Agent[Your agent]
  Agent -->|Part 2| Rules[Global rules of the agent]
  Agent -->|Part 3| Check[check.mjs in .agent-rules]
  Rules --> Projects[Every project]
  Projects --> Check
  Check -->|clean| Push[Push to GitHub]
  Check -->|STOP| Fix[Take it out first]
```

| File here | For |
|---|---|
| `AGENT-RULES.md` | Everything: setup, rules and the checker inside it. This one is enough |
| `check.mjs` | The checker alone, if you only want that |

## Which agents

| Agent | Where the rules go |
|---|---|
| Antigravity, Gemini CLI | `~/.gemini/GEMINI.md` |
| Codex | `~/.codex/AGENTS.md` |
| Claude Code | `~/.claude/CLAUDE.md` |
| Cursor, Windsurf, Copilot and others | The user rules in their settings, or `AGENTS.md` in each project |

If you already have rules there, the agent makes a backup and adds these below yours.

## The checker

Looks through a project before a push. It sends nothing anywhere and never shows a key that it finds.

```
node check.mjs "path/to/project"
node check.mjs "path/to/project" --history
```

| It says | Meaning |
|---|---|
| `STOP` | A key, a database, `.env`, a signing key, or a folder like `node_modules`. Take it out first |
| `look` | Might be private: a password in the code, a phone number, an e-mail address. Decide yourself |

`--history` also reads all old versions. Do that before you make a repository public. Phone and ID card numbers are recognised in the Pakistani format.

## Changing the rules

The rules are plain text. Open the global rules file of your agent and change or delete what does not suit you, or tell the agent to do it.

## Common problems

| Problem | Solution |
|---|---|
| The agent ignores the rules | Start a new session; rules are read at the beginning |
| `gh` is not signed in | Run `gh auth login` yourself |
| A key was already pushed | Replace it at its provider first. Deleting the file does not remove it from the history |

## Known limits

- Rules guide an agent; they are not a lock. Look at its first project, above all whether the repository is really private.
- The checker knows common kinds of keys, not all. A clean result is no proof.
- The checker was tested on Windows with sample projects. The setup has not been run in every agent listed here.

## License

[MIT](LICENSE): use it, change it and pass it on.
