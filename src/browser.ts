import puppeteer, { Browser, Page } from 'puppeteer';
import * as path from 'path';
import * as os from 'os';
import * as fs from 'fs';

export class BrowserManager {
    private browser: Browser | null = null;
    private userDataDir: string;
    private activePages: Set<Page> = new Set();

    constructor() {
        // Use a persistent user data directory in the home folder
        this.userDataDir = path.join(os.homedir(), '.notebooklm-mcp-data');
    }

    async launch(): Promise<void> {
        if (this.browser) return;

        // Ensure the directory exists
        if (!fs.existsSync(this.userDataDir)) {
            try {
                fs.mkdirSync(this.userDataDir, { recursive: true });
            } catch (err) {
                console.error('Failed to create userDataDir:', err);
            }
        }

        const executablePath = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
        const isSystemChrome = fs.existsSync(executablePath);

        this.browser = await puppeteer.launch({
            headless: false,
            defaultViewport: null,
            userDataDir: this.userDataDir,
            executablePath: isSystemChrome ? executablePath : undefined,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
            ]
        });
    }

    async acquirePage(): Promise<Page> {
        if (!this.browser) {
            await this.launch();
        }

        const page = await this.browser!.newPage();
        await page.setViewport({ width: 1280, height: 1024 });
        this.activePages.add(page);

        // Handle page close events
        page.on('close', () => {
            this.activePages.delete(page);
        });

        return page;
    }

    async releasePage(page: Page): Promise<void> {
        if (this.activePages.has(page)) {
            await page.close();
            this.activePages.delete(page);
        }
    }

    async close(): Promise<void> {
        if (this.browser) {
            // Close all active pages first
            const pages = Array.from(this.activePages);
            await Promise.all(pages.map(p => p.close()));
            this.activePages.clear();

            await this.browser.close();
            this.browser = null;
        }
    }

    async isConnected(): Promise<boolean> {
        return this.browser !== null && this.browser.isConnected();
    }
}
