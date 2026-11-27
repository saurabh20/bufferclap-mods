# Marketing Engineering Playbook (Claude Code mod)

The Bufferclap Marketing Engineering Playbook inside Claude Code: a `/mel` pane, a lifecycle-stage band above the prompt, and a checklist for each of the 12 MELC stages.

## Install (any project, any machine)

In a terminal Claude Code session:

```
/plugin marketplace add saurabh20/cleancityeye
/plugin install marketing-engineering-playbook@bufferclap-mods
```

Choose the **user** scope to have it in every project. Needs a recent Claude Code (`claude update`).

## Use

| Command | What it does |
|---|---|
| `/mel` | Open the pane; show current stage |
| `/mel <section>` | Print a section: principles, melc, stages, systems, repo, plan, governance, scorecard |
| `/mel stage <1-12>` | Set the current lifecycle stage |
| `/mel check [n]` | Show the stage checklist; toggle item n |
| `/mel reset` | Clear stage and checklist progress |

Stage and checklist progress are saved across sessions in Claude Code's plugin store.
