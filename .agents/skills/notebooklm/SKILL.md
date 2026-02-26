---
name: NotebookLM Master Research Assistant
description: "A professional-grade skill for automating complex research, data synthesis, and content generation using Google NotebookLM. Supports deep research, parallel execution, and Obsidian integration."
---

# NotebookLM Master Research Assistant Skill

This skill transforms the agent into a research powerhouse by controlling Google NotebookLM. It supports multiple input sources, long-context reasoning, and automated artifact generation (Briefing Docs, FAQs, etc.).

## 🛠 Prerequisites
- **MCP Server**: The `notebook-lm` MCP server must be active.
- **Environment**: Chrome/Playwright must have access to a logged-in Google account.
- **Parallelism**: This skill is built for speed. You can trigger multiple research tasks simultaneously.

## 🚀 Key Capabilities

### 1. Research & Data Acquisition
- **Deep Research**: Use `add_web_sources(mode='deep')` for comprehensive web analysis.
- **Fast Research**: Use `add_web_sources(mode='fast')` for quick information gathering.
- **Sidebar Integration**: Use `search_sidebar_sources` to add specific context without leaving the chat.

### 2. Studio & Content Generation
- **Automated Artifacts**: Use `customize_studio_artifact` to create:
    - `briefing`: Comprehensive manual or summary.
    - `faq`: Frequently asked questions from sources.
    - `quiz`: Knowledge verification tests.
    - `flashcard`: Learning aids.
- **Querying**: Use `query_notebook` to interact with the LLM using the current sources as context.

### 3. Notebook Lifecycle
- `create_notebook`: Start fresh for a new topic.
- `list_notebooks`: Audit existing knowledge blocks.
- `open_notebook`: Switch context to a specific research goal.

## 📋 Best Practices
- **Tab Pooling**: Don't wait for one task to finish. You can open multiple notebooks or add multiple sources in parallel.
- **Context Management**: NotebookLM works best when sources are focused. Create separate notebooks for unrelated topics.
- **AI Feedback**: If `query_notebook` returns a "No context" error, ensure you have successfully added sources using `add_web_sources`.

## 🔗 Multi-Skill Workflow (The "Power Loop")
1. **Research**: Use this skill to gather and synthesize complex data in NotebookLM.
2. **Refine**: Ask `query_notebook` to extract specific "Action Items" or "Key Insights".
3. **Capture**: Use the **Obsidian Vault Management** skill (`create_note`) to save these insights permanently.
4. **Iterate**: Use your Obsidian knowledge to seed the next round of research.
