import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { BrowserManager } from "./browser.js";
import { NotebookLMClient } from "./notebooklm.js";

const browserManager = new BrowserManager();
const notebookClient = new NotebookLMClient();

const server = new Server(
    {
        name: "notebook-lm-mcp",
        version: "1.2.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "open_notebook_lm",
                description: "Launch the browser and navigate to NotebookLM Dashboard.",
                inputSchema: {
                    type: "object",
                    properties: {},
                },
            },
            {
                name: "list_notebooks",
                description: "List available notebooks in the dashboard.",
                inputSchema: {
                    type: "object",
                    properties: {},
                },
            },
            {
                name: "open_notebook",
                description: "Open an existing notebook by its title fragment.",
                inputSchema: {
                    type: "object",
                    properties: {
                        title: {
                            type: "string",
                            description: "Title fragment to search for"
                        }
                    },
                    required: ["title"]
                },
            },
            {
                name: "create_notebook",
                description: "Create a new blank notebook.",
                inputSchema: {
                    type: "object",
                    properties: {
                        title: {
                            type: "string",
                            description: "Initial title (experimental)"
                        }
                    }
                },
            },
            {
                name: "add_web_sources",
                description: "Search the web for new sources and add them to the notebook using Quick or Deep research.",
                inputSchema: {
                    type: "object",
                    properties: {
                        query: {
                            type: "string",
                            description: "The search query to find sources"
                        },
                        mode: {
                            type: "string",
                            enum: ["fast", "deep"],
                            description: "Research depth. 'fast' for quick results, 'deep' for comprehensive analysis."
                        }
                    },
                    required: ["query"]
                },
            },
            {
                name: "customize_studio_artifact",
                description: "Customize Studio artifacts (Audio, Quiz, etc.) via the pencil icon popup by providing specific instructions, language, or format.",
                inputSchema: {
                    type: "object",
                    properties: {
                        artifact_type: {
                            type: "string",
                            enum: ["audio", "video", "quiz", "flashcard", "briefing"],
                            description: "The type of artifact to customize"
                        },
                        language: {
                            type: "string",
                            description: "Desired language (e.g., 'Korean', 'English')"
                        },
                        format: {
                            type: "string",
                            description: "Format or level (e.g., 'Deep Dive', 'Easy', 'Hard', 'Explainer')"
                        },
                        instructions: {
                            type: "string",
                            description: "Specific rules or custom instructions to provide in the text area."
                        }
                    },
                    required: ["artifact_type"]
                },
            },
            {
                name: "search_sidebar_sources",
                description: "Add additional sources using the quick search input in the sidebar.",
                inputSchema: {
                    type: "object",
                    properties: {
                        query: {
                            type: "string",
                            description: "The search query to find additional sources"
                        }
                    },
                    required: ["query"]
                },
            },
            {
                name: "query_notebook",
                description: "Send a query to the currently open notebook and get the response.",
                inputSchema: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            description: "The prompt/question to send to NotebookLM",
                        },
                    },
                    required: ["message"],
                },
            },
        ],
    };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    let page;
    try {
        switch (request.params.name) {
            case "open_notebook_lm": {
                await browserManager.launch();
                page = await browserManager.acquirePage();
                await notebookClient.ensureLoggedIn(page);
                return {
                    content: [{ type: "text", text: "NotebookLM launched. Verification of login status performed." }],
                };
            }
            case "list_notebooks": {
                page = await browserManager.acquirePage();
                const notebooks = await notebookClient.listNotebooks(page);
                return {
                    content: [{ type: "text", text: JSON.stringify(notebooks, null, 2) }],
                };
            }
            case "open_notebook": {
                const args = request.params.arguments as { title: string };
                page = await browserManager.acquirePage();
                const success = await notebookClient.openNotebookByTitle(page, args.title);
                return {
                    content: [{ type: "text", text: success ? `Opened notebook: ${args.title}` : `Notebook not found: ${args.title}` }],
                };
            }
            case "create_notebook": {
                const args = request.params.arguments as { title?: string };
                page = await browserManager.acquirePage();
                const result = await notebookClient.createNotebook(page, args?.title || "Untitled");
                return {
                    content: [{ type: "text", text: result }],
                };
            }
            case "add_web_sources": {
                const args = request.params.arguments as { query: string; mode?: 'fast' | 'deep' };
                page = await browserManager.acquirePage();
                const result = await notebookClient.addWebSources(page, args.query, args.mode || 'fast');
                return {
                    content: [{ type: "text", text: result }],
                };
            }
            case "customize_studio_artifact": {
                const args = request.params.arguments as { artifact_type: string; language?: string; format?: string; instructions?: string };
                page = await browserManager.acquirePage();
                const result = await notebookClient.customizeStudioArtifact(page, args.artifact_type, {
                    language: args.language,
                    format: args.format,
                    instructions: args.instructions
                });
                return {
                    content: [{ type: "text", text: result }],
                };
            }
            case "search_sidebar_sources": {
                const args = request.params.arguments as { query: string };
                page = await browserManager.acquirePage();
                const result = await notebookClient.searchSidebarSources(page, args.query);
                return {
                    content: [{ type: "text", text: result }],
                };
            }
            case "query_notebook": {
                const args = request.params.arguments as { message: string };
                page = await browserManager.acquirePage();
                const response = await notebookClient.query(page, args.message);
                return {
                    content: [{ type: "text", text: response }],
                };
            }
            default:
                throw new Error("Unknown tool");
        }
    } catch (error: any) {
        return {
            content: [{ type: "text", text: `Error: ${error.message}` }],
            isError: true,
        };
    } finally {
        if (page) {
            await browserManager.releasePage(page);
        }
    }
});

async function runServer() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Studio-Ready Notebook LM MCP Server running on stdio");
}

runServer().catch((error) => {
    console.error("Fatal error running server:", error);
    process.exit(1);
});
