# Notebook LM MCP Server

Autonomous Multi-tasking & Remote Control for Google NotebookLM via Model Context Protocol (MCP).

## 🚀 Key Features

- **Parallel Execution**: Leverage browser tab pooling to perform multiple research tasks or queries concurrently.
- **Smart Sourcing**: 
    - **Add Web Sources**: Use 'Fast' or 'Deep' research modes to automatically discover and ingest web-based sources.
    - **Sidebar Search**: Quickly add context from the sidebar without interrupting the main workflow.
- **AI Synthesis**: 
    - **Custom AI Queries**: Send complex prompts to the NotebookLM AI and receive contextual responses.
    - **Artifact Generation**: Automate and customize the creation of Audio Overviews, Quizzes, Flashcards, and Briefing Docs with specific language and formatting rules.
- **Workflow Automation**: Designed to integrate with other MCPs (like Obsidian) to build end-to-end research-to-knowledge pipelines.
- **Persistent Sessions**: Uses a persistent Chrome profile so you only need to log in once.

## 🛠️ Tool Overview

1. `open_notebook_lm`: Launch the browser and navigate to the dashboard.
2. `list_notebooks`: List all existing notebooks in your account.
3. `open_notebook`: Search and open a specific notebook by its title.
4. `create_notebook`: Create a new blank notebook for a new project.
5. `add_web_sources`: Perform deep or fast research to add new URL-based sources.
6. `customize_studio_artifact`: Fine-tune studio outputs (Audio, Video, etc.) with custom instructions and language settings.
7. `search_sidebar_sources`: Add supplementary info via sidebar quick-discovery.
8. `query_notebook`: The core chat interface to interact with your sources.

## 📦 Installation

### 1. Prerequisites
- Node.js (v18+)
- Google Chrome.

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
      "args": ["/path/to/notebook-lm-mcp/dist/index.js"]
    }
  }
}
```

## 🌟 Skill Integration & Workflows
This MCP server is optimized for **Agentic workflows**. By including the `.agents/skills/notebooklm/` folder, you empower your agent to handle research autonomously.

### Example: Multi-Agent Market Research
1. Ask the agent to "Compare the 2026 strategies of Tesla, Rivian, and Lucid."
2. The agent will open 3 parallel tabs, create/open relevant notebooks, and gather data simultaneously.
3. Once research is done, the agent can summarize it and use the **Obsidian MCP** to commit the results to your local vault.

---

## 🌍 Multilingual Support
- [한글 매뉴얼 (README.ko.md)](README.ko.md)
