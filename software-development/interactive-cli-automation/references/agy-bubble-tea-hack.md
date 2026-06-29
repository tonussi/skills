# Reference: Automating `agy` (Antigravity CLI) via tmux

## Context

`agy` is a Bubble Tea TUI (`charmbracelet/bubbletea`) that fails with:

```
bubbletea: error opening TTY: bubbletea: could not open TTY: open /dev/tty: no such device or address
```

when run in non-interactive shells (no PTY).

## Reproduction (proven working)

```bash
# Kill any stale session first
tmux kill-session -t agytest 2>/dev/null

# Start agy in a detached tmux session
tmux new-session -d -s agytest "agy"
sleep 6

# Send a slash command (e.g., /usage)
tmux send-keys -t agytest "/usage" Enter
sleep 3

# Capture the visible pane text
tmux capture-pane -t agytest -p

# Cleanup
tmux kill-session -t agytest 2>/dev/null
```

## Sample output

```
Antigravity CLI 1.0.13
email@example.com (Google AI Ultra for Business)
Model name
```

## Agy-specific notes

- Boot auth takes ~4-6 seconds (OAuth via keyring, then model fetch).
- The UI opens with a splash header; slash commands are typed directly (no `:` prefix needed).
- `tmux capture-pane` strips ANSI, producing clean text for parsing.
- The default tmux pane width truncates some progress bars; use `-x 120` for wider output.

## Other useful agy commands to automate

```bash
# List available models
tmux send-keys -t agytest "/models" Enter    # if a slash command exists
# Or via CLI flag:
agy models

# --print mode works without tmux (non-interactive prompt):
agy --print "explain this"
```
