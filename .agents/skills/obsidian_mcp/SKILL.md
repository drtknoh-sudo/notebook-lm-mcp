---
name: Obsidian Vault Management
description: "A skill for interacting with an Obsidian vault using the local obsidian MCP server. It provides capabilities to read, write, search, and manage markdown notes."
---

# Obsidian Vault Management Skill

This skill empowers the AI agent to manage a user's Obsidian vault. It utilizes the `obsidian` MCP server, which must be running and connected to provide these capabilities.

## Prerequisites
- The `obsidian` MCP server must be running and available to the agent.
- Tools provided by the server: `list_notes`, `get_note`, `create_note`, `update_note`, `search_notes`, `full_text_search`, `list_folders`, `get_tags`, `delete_note`, `get_vault_info`.

## Core Capabilities

1. **Information Retrieval & Context Gathering**
   - Use `full_text_search` or `search_notes` to find context relevant to a user's query.
   - Use `get_tags` to understand the taxonomy of the vault.
   - Use `list_notes` and `list_folders` to explore the vault structure.
   - Use `get_note` to read the specific contents of a note for deep context.

2. **Note Creation & Organization**
   - Use `create_note` to draft new ideas, summaries, or daily logs. The server automatically adds frontmatter with the creation date.
   - Group related notes into folders if needed by specifying the folder in the `path` (e.g., `projects/Project A.md`).

3. **Updating & Refinement**
   - Use `update_note` to append new information, correct details, or summarize existing notes. The server automatically updates the `modified` date in the frontmatter.

4. **Maintenance**
   - Use `delete_note` to move obsolete or duplicate notes to the `.trash` folder.

## Best Practices
- **Paths**: Always use relative paths from the root of the vault (e.g., `Meetings/2026-02-24.md`). Make sure to include the `.md` extension.
- **Frontmatter**: Do not manually add `created` or `modified` dates to frontmatter unless specifically requested, as the MCP auto-generates them.
- **Search First**: Before creating a new note to answer a question, perform a `full_text_search` to see if the user already has notes on the topic.
- **Non-Destructive Deletion**: The `delete_note` tool is safe to use as it moves items to the `.trash` folder rather than permanently deleting them.
