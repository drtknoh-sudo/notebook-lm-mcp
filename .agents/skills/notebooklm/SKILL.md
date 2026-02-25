---
name: NotebookLM Research Assistant
description: "A skill for automating deep research using Google NotebookLM. Supports parallel notebook management, AI queries, and multi-source analysis."
---

# NotebookLM Research Assistant Skill

This skill allows the agent to control Google NotebookLM via a specialized MCP server. It is optimized for parallel research tasks and complex information synthesis.

## Prerequisites
- The `notebook-lm` MCP server must be running and available.
- A Google Account (login required on first run).

## Core Capabilities

1. **Autonomous Research Management**
   - Use `list_notebooks` to explore existing research projects.
   - Use `create_notebook` to start a new research topic instantly.
   - Use `open_notebook` to context-switch between different research areas.

2. **AI-Powered Synthesis**
   - Use `query_notebook` to ask deep questions across all uploaded sources.
   - The skill can handle long-form responses and complex instruction sets within the NotebookLM environment.

3. **Parallel Execution (Efficiency)**
   - The underlying MCP server supports tab-pooling. You can perform multiple queries or notebook creations concurrently without waiting for serial completion.

## Best Practices
- **Naming**: Use clear, descriptive titles for notebooks (e.g., "Market Analysis - EV Sector 2026") to make retrieval easier.
- **Verification**: If you are unsure if sources were processed correctly, use `open_notebook_lm` to manually inspect the UI.
- **Parallelism**: When dealing with 3+ distinct research questions, trigger them in parallel to save time.

## Multi-Skill Integration (e.g., Obsidian)
You can combine this skill with the **Obsidian Vault Management** skill:
1. Conduct research in NotebookLM.
2. Synthesize results.
3. Use `create_note` in Obsidian to save the final insights into your permanent knowledge base.
