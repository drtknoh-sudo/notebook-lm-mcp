# Notebook LM MCP Server

Autonomous Multi-tasking & Remote Control for Google NotebookLM via Model Context Protocol (MCP).

## Features
- **Project Dashboard**: List existing notebooks.
- **Notebook Management**: Create new notebooks or open existing ones by title.
- **AI Chat**: Send queries into a notebook and retrieve the streaming response.
- **Parallel Execution**: Support for multi-tab operations via browser page pooling.
- **Persistent Session**: Uses a persistent Chrome user data directory so you only need to log in once.

## Installation

### 1. Prerequisites
- Node.js (v18+)
- Google Chrome installed.

### 2. Build the Server
```bash
npm install
npm run build
```

### 3. Setup in MCP Client
Add the following configuration to your MCP settings:

```json
{
  "mcpServers": {
    "notebook-lm": {
      "command": "node",
      "args": ["/path/to/notebook-lm-mcp/dist/index.js"],
      "env": {}
    }
  }
}
```

## Usage

### Automated Tools
1. `open_notebook_lm`: Launch the visible Chrome window and go to the dashboard.
2. `list_notebooks`: See all your notebooks.
3. `open_notebook`: Search and open a notebook by title.
4. `query_notebook`: Talk to your sources/AI inside the notebook.

### Important: First Run
The first time you run the server, a Chrome window will open. **You must manually log in to your Google Account.** Because we use a persistent profile (`~/.notebooklm-mcp-data`), you will remain logged in for future sessions.

## 🌟 Skill Integration & Workflows

This MCP server is designed to work seamlessly with other agents and skills.

### 🧩 Using as a Skill
If you are using an agentic environment like Antigravity, you can wrap this in a **Skill** by including the `SKILL.md` file found in the `.agents/skills/notebooklm/` directory. This provides the agent with semantic instructions on how to handle deep research tasks.

### 🔗 Integration with Obsidian
A powerful workflow is to combine NotebookLM with the **Obsidian MCP**.

**Example Workflow:**
1. **Parallel Research**: Ask the agent to perform market research on 3 different competitors simultaneously using NotebookLM.
2. **Comparison**: The agent uses the parallel execution capability to gather data from 3 separate notebooks at once.
3. **Knowledge Base Update**: Once the research is synthesized, the agent uses the Obsidian MCP `create_note` tool to save the competitive analysis into your local vault.

## Automation & Multi-tasking
This server allows an AI agent to:
- Simultaneously monitor multiple threads across different notebooks.
- Automate source analysis by creating specialized notebooks for different datasets.
- Remotely control your research process while you are focused on other tasks.
