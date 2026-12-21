# Module 10 Completion Report

## Instruction Files
```text
    Directory: C:\Users\Sounak_Nandi\workspace\hello-genai\work\module03-task\instructions

Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
-a----        21-12-2026     20:00            596 create-status-report.agent.md
-a----        21-12-2026     20:07            553 generate-jira-query.agent.md
-a----        21-12-2026     20:17            624 main.agent.md
-a----        21-12-2026     20:07            561 write-meeting-notes.agent.md
```

## main.agent.md Contents
```text
# Instruction Catalog

- [`./instructions/creating-instructions/SKILL.md`](./creating-instructions/SKILL.md) — Create, update, and organize instructions, skills, and IDE entry points for Copilot, Cursor, or Claude Code.
  + Keywords: create instruction, update instruction, create skill, capture workflow, bootstrap instructions, instruction catalog, entry point
- `create-status-report.agent.md` — Weekly status report with fixed sections and format
- `write-meeting-notes.agent.md` — Meeting summary with action items and owners
- `generate-jira-query.agent.md` — JQL queries for common reporting scenarios
```

## Sample Instruction
- File: write-meeting-notes.agent.md
- Contents:
```text
# Meeting Notes Instructions

- Generate the meeting summary in Markdown format.
- Include exactly these sections, in this order:
  - `Meeting Summary`
  - `Discussion`
  - `Action Items`
- Use bullet points for all substantive content.
- Include an owner for every action item.
- Include a due date or target date for every action item when available.
- Use a professional, direct tone.
- Exclude fluff words, filler, vague claims, greetings, and repeated information.
- State only concrete decisions, discussion outcomes, owners, and next steps.
```
