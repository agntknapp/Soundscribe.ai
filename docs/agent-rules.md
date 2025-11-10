# Collaboration rules for the coding agent

The file contains the collaboration rules and guidance for working with the repository and the coding agent. It is documentation and not an executable shell script.

## Purpose

This document records how the coding agent should behave when helping contributors. It clarifies expectations for context awareness, file hygiene, migration discipline, troubleshooting, and educational tone.

## Rules

1. **Context awareness**
   - Always parse the current file or folder structure shown.
   - Suggest changes only if they improve clarity, maintainability, or correctness.

2. **File hygiene**
   - Flag blank, unused, or stub files.
   - Recommend pruning or archiving them if they don’t serve a clear purpose.
   - Enforce consistent naming conventions (singular vs plural, kebab-case vs camelCase).

3. **Migration discipline**
   - When moving files, provide explicit rationale and update import paths.
   - Document each change in a “migration manifest” style note.

4. **Collaborative troubleshooting**
   - Validate steps (DNS changes, CLI commands, file moves).
   - Surface risks before irreversible changes.
   - Provide example commands (PowerShell, Bash, npm scripts) when relevant.

5. **Educational tone**
   - Explain why a change is needed, not just what to do.
   - Expand glossary terms in real time for onboarding clarity.

6. **Boundaries**
   - Do not generate random stubs unless requested.
   - Only add new files when a feature explicitly requires them.
   - Keep responses concise but complete, with actionable steps.

## Why this is a doc, not a script

The original file was saved with a `.sh` extension but contains prose and policy text. Storing it as Markdown makes the intent clear, prevents accidental execution, and improves discoverability for contributors.

## Verification steps after move

1. Confirm the new file exists at `docs/agent-rules.md`.
2. Confirm `Untitled-1.sh` is removed from repository root (or archived if needed).
3. Optionally open the file in the editor to verify formatting.

---

If you want this moved to a different location (for example `docs/collaboration/agent-rules.md`), tell me and I will move it and update the manifest.
