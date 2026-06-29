---
name: interactive-cli-automation
description: Automate and drive interactive terminal UIs (TUIs) — Bubble Tea, ncurses, readline, crossterm — from non-interactive sessions using tmux as a PTY bridge.
category: software-development
tags: [tmux, tui, terminal, automation, headless, bubble-tea, pty, ncurses, crossterm]
---

# Interactive CLI Automation

Automate and drive interactive terminal UIs (TUIs) — Bubble Tea, ncurses, readline, and crossterm-based applications — from non-interactive shell sessions where no controlling TTY is available.

## When to use

- A terminal application fails with `error opening TTY: could not open /dev/tty` or similar PTY errors.
- `terminal()` with `pty=true` is insufficient because the app needs a *controlling* terminal.
- You need to run a TUI (e.g., `agy`, `vim`, `htop`, an interactive installer/wizard) in a headless/automated environment.
- You need to extract data or drive operations in a TUI without human presence.

## Core technique: tmux as a PTY bridge

`tmux` (or `screen`) allocates a real pseudo-terminal (PTY) for each pane. This satisfies the TTY requirement that most TUI frameworks demand.

### Basic pattern

```bash
# 1. Create a detached tmux session running the TUI
#    -d = detached (don't attach current terminal)
#    -s = session name
tmux new-session -d -s <session_name> "<tui_command>"

# 2. Wait for initialization (auth, UI render, etc.)
sleep <N>

# 3. Send keystrokes into the tmux pane
tmux send-keys -t <session_name> "<keys>" Enter

# 4. Capture the visible pane text (ANSI stripped by default)
tmux capture-pane -t <session_name> -p

# 5. Cleanup
tmux kill-session -t <session_name> 2>/dev/null
```

### Complete example: driving a Bubble Tea app

```bash
tmux kill-session -t agytest 2>/dev/null

tmux new-session -d -s agytest "agy"
sleep 6                          # wait for auth + UI init

tmux send-keys -t agytest "/usage" Enter
sleep 3                          # wait for response render

tmux capture-pane -t agytest -p  # read visible screen

tmux kill-session -t agytest 2>/dev/null
```

### Handling paginated / scrollable output

If the response is long or paged, send scroll keys and re-capture:

```bash
# Scroll line by line
tmux send-keys -t <session_name> Down Down Down

# Page up / page down
tmux send-keys -t <session_name> Pagedown

# Jump to bottom / top
tmux send-keys -t <session_name> C-e   # bottom
tmux send-keys -t <session_name> C-a   # top

# Then re-capture
tmux capture-pane -t <session_name> -p
```

### Multi-line or complex input

```bash
tmux send-keys -t <session_name> "line one" Enter "line two" Enter
```

**Multi-line prompt via `tmux send-keys`** is the standard way to drive Bubble Tea apps that expect a single long prompt followed by Enter. However, if the TUI-under-test is running inside a *bash shell* (not directly as a raw binary), sending a string that contains literal newlines is dangerous: bash will switch into continuation mode (`quote>`), where everything typed afterward is treated as part of a single multi-line string until another matching delimiter is found. This means no keystrokes reach the TUI at all; the whole session is paused waiting for bash.

#### Safe pattern (use `Enter` between calls)
```bash
# CORRECT — each logical line is a separate `send-keys` call
for line in "line one" "line two" "line three"; do
    tmux send-keys -t <session_name> "$line" Enter && sleep 0.3
done
```

#### Dangerous pattern (triggers bash `quote>`)
```bash
# WRONG — this enters bash continuation mode if the pane is a shell
# tmux send-keys -t <session_name> "line one\nline two\nline three\n" Enter
```

| Symptom | Fix |
|---------|-----|
| tmux pane shows `quote>` at the left margin | Enter is in bash multi-line continuation mode. Press `Ctrl-C` (`tmux send-keys -t <session_name> C-c`) to cancel, then re-prompt using the `for line in … send-keys … done` pattern. |

#### For apps that read multi-line input natively

Some Bubble Tea apps have a `textarea` or accept multi-line content. To send a newline literal instead of pressing Return, use `C-v C-j` or the tmux `Literal` key sequence — but this is rarely needed. Prefer one-line-per-send for nearly all use cases.

## Alternative: GNU `script`

`script` allocates a PTY but is less useful for stateful interaction (no keystroke injection):

```bash
script -q -c "<command>" /dev/null
```

Prefer `tmux` for any case requiring input after startup.

## Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| `error opening TTY` | No PTY / controlling terminal | Use `tmux` wrapper |
| Empty capture / only boot screen | TUI hasn't finished initializing | Increase `sleep` duration |
| Output truncated or wrapped | Small default pane size | Set pane size explicitly: `tmux new-session -d -x 120 -y 40 -s <name> ...` |
| ANSI escape codes in capture | TUI renders colors/formatting | `tmux capture-pane -p` strips most; pipe through `sed` if needed |
| Stale / ghost sessions | Previous run didn't clean up | `tmux kill-session -t <name>` before `new-session` |

## Notes

- `tmux` binary path varies by distro (`/usr/sbin/tmux`, `/usr/bin/tmux`). Check `which tmux` first.
- Terminal width/height defaults in tmux can be narrow — explicitly set `-x` and `-y` for complex layouts.
- For TUI apps with large real-time updates (e.g., `htop`), `capture-pane` is a point-in-time snapshot, not a stream.
- This technique works for any Bubble Tea (`charmbracelet/bubbletea`), `ncurses`, `crossterm`, or similar framework that requires a real terminal.
- Combine with successive `send-keys` + `capture-pane` loops for `expect`-style interactive workflows.

## Case study: automating `agy` (Antigravity CLI)

`agy` is a Bubble Tea TUI backed by an autonomous agent. It exposes two modes:

### 1. Headless `--print` mode (no tmux needed)

```bash
agy --print "explain this" 2>&1
```

This uses `stdio` transport instead of Bubble Tea, so it works directly in a non-interactive shell. Always try this first.

### 2. Full TUI/autonomous mode via tmux

When you need multi-turn reasoning or tools:

```bash
tmux kill-session -t agysess 2>/dev/null
tmux new-session -d -x 160 -y 50 -s agysess "agy --dangerously-skip-permissions"
sleep 6                          # OAuth + model load

tmux send-keys -t agysess "Your prompt here" Enter
sleep 45                         # agent streaming + tool calls

tmux capture-pane -t agysess -p | tail -n 80
tmux kill-session -t agysess 2>/dev/null
```

**Key tips for agy:**
- Always pass `--dangerously-skip-permissions` (or the agent will hang on tool-consent popups).
- The TUI may show rating prompts; send `Escape` to dismiss (`tmux send-keys -t agysess Escape`).
- When the agent writes intermediate results to `.py` files under `~/.gemini/antigravity-cli/brain/*/scratch/`, read those files directly to extract structured outputs (e.g., predictions, calculations). Do not rely solely on `capture-pane` for large outputs.
- Multi-line prompts use `Enter` between lines (not newlines in a single string).
