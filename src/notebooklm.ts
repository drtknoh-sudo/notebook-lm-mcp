import { Page } from 'puppeteer';
import { BrowserManager } from './browser.js';
import { Notebook } from './types.js';

export class NotebookLMClient {
    private baseUrl = 'https://notebooklm.google.com/';

    constructor() { }

    async ensureLoggedIn(page: Page): Promise<void> {
        if (page.url().startsWith(this.baseUrl)) return;
        await page.goto(this.baseUrl, { waitUntil: 'networkidle0' });

        if (page.url().includes('accounts.google.com')) {
            console.error('Please log in to your Google Account in the opened browser window.');
            try {
                await page.waitForNavigation({
                    timeout: 0,
                    waitUntil: 'networkidle0'
                });
                await page.waitForFunction((url) => window.location.href.startsWith(url), { timeout: 0 }, this.baseUrl);
            } catch (e) {
                console.error('Login wait encountered an issue:', e);
            }
        }
    }

    async listNotebooks(page: Page): Promise<Notebook[]> {
        await this.ensureLoggedIn(page);

        try {
            await page.waitForSelector('mat-card:not(.create-new-action-button)', { timeout: 10000 });
        } catch (e) {
            return [];
        }

        const notebooks = await page.evaluate(() => {
            const cards = Array.from(document.querySelectorAll('mat-card:not(.create-new-action-button)')) as HTMLElement[];
            return cards.map(card => {
                const titleEl = card.querySelector('.project-button-title') as HTMLElement;
                const buttonEl = card.querySelector('button.primary-action-button') as HTMLElement;
                return {
                    title: titleEl?.innerText?.trim() || 'Untitled',
                    id: buttonEl?.getAttribute('aria-label') || ''
                };
            }).filter(n => n.title);
        });

        return notebooks;
    }

    async createNotebook(page: Page, title: string): Promise<string> {
        await this.ensureLoggedIn(page);

        const createSelector = 'mat-card.create-new-action-button';
        await page.waitForSelector(createSelector);
        await page.click(createSelector);

        await page.waitForNavigation({ waitUntil: 'networkidle0' });

        const url = page.url();
        return `Notebook created successfully. URL: ${url}`;
    }

    async addWebSources(page: Page, query: string, mode: 'fast' | 'deep' = 'fast'): Promise<string> {
        await this.ensureLoggedIn(page);
        const addSourceBtn = 'button[aria-label="Add source"], button.add-source-button';
        await page.waitForSelector(addSourceBtn);
        await page.click(addSourceBtn);

        const searchInputSelector = 'textarea[aria-label="Discover sources based on the inputted query"]';
        await page.waitForSelector(searchInputSelector);

        const modeTrigger = 'button.researcher-menu-trigger';
        await page.waitForSelector(modeTrigger);
        await page.click(modeTrigger);

        const modeSelector = mode === 'deep' ? 'button.research-option-deep-research' : 'button.research-option-fast-research';
        await page.waitForSelector(modeSelector);
        await page.click(modeSelector);

        await page.type(searchInputSelector, query);
        await page.keyboard.press('Enter');

        console.error(`Starting ${mode} research for: ${query}`);

        try {
            await page.waitForFunction(() => {
                const btns = Array.from(document.querySelectorAll('button:not([disabled])')) as HTMLElement[];
                return btns.some(b => b.innerText.toLowerCase().includes('add') || b.innerText.toLowerCase().includes('import'));
            }, { timeout: mode === 'deep' ? 180000 : 60000 });

            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('button:not([disabled])')) as HTMLElement[];
                const target = btns.find(b => b.innerText.toLowerCase().includes('add') || b.innerText.toLowerCase().includes('import'));
                target?.click();
            });

            return `Successfully added web sources for "${query}" using ${mode} research.`;
        } catch (e) {
            return `Failed to add sources for "${query}" or search timed out. ${e}`;
        }
    }

    async customizeStudioArtifact(page: Page, artifactType: string, options: { language?: string, format?: string, instructions?: string }): Promise<string> {
        await this.ensureLoggedIn(page);
        const buttonLabelMap: Record<string, string> = {
            audio: 'Customize Audio Overview',
            video: 'Customize Video Overview',
            quiz: 'Customize Quiz',
            flashcard: 'Customize Flashcards',
            briefing: 'Customize Briefing Doc'
        };

        const label = buttonLabelMap[artifactType.toLowerCase()];
        if (!label && artifactType.toLowerCase() !== 'briefing') {
            throw new Error(`Unsupported artifact type for customization: ${artifactType}`);
        }

        if (artifactType.toLowerCase() === 'briefing') {
            await page.click('button[aria-label="Reports"]');
            await page.waitForSelector('button[aria-label="Customize Briefing Doc"]');
        }

        const pencilSelector = `button[aria-label="${label}"]`;
        await page.waitForSelector(pencilSelector);
        await page.click(pencilSelector);

        if (options.language) {
            const langSelect = 'mat-select[aria-label="Language"], [id^="mat-select-"]';
            await page.waitForSelector(langSelect);
            await page.click(langSelect);
            await page.waitForSelector('mat-option');
            await page.evaluate((lang) => {
                const options = Array.from(document.querySelectorAll('mat-option')) as HTMLElement[];
                const target = options.find(o => o.innerText.toLowerCase().includes(lang.toLowerCase()));
                target?.click();
            }, options.language);
        }

        if (options.format) {
            await page.evaluate((fmt) => {
                const btns = Array.from(document.querySelectorAll('mat-button-toggle, mat-radio-button, button')) as HTMLElement[];
                const target = btns.find(b => b.innerText.toLowerCase().includes(fmt.toLowerCase()));
                target?.click();
            }, options.format);
        }

        if (options.instructions) {
            const textareaSelector = 'textarea[placeholder*="instructions"], textarea[placeholder*="Rules"], .mat-mdc-input-element';
            await page.waitForSelector(textareaSelector);
            await page.type(textareaSelector, options.instructions);
        }

        const generateBtn = 'button.generate-button';
        await page.waitForSelector(generateBtn);
        await page.click(generateBtn);

        return `Customization applied for ${artifactType}. Generation started.`;
    }

    async searchSidebarSources(page: Page, query: string): Promise<string> {
        await this.ensureLoggedIn(page);
        const sidebarSearchSelector = 'textarea.query-box-textarea';
        await page.waitForSelector(sidebarSearchSelector);

        await page.type(sidebarSearchSelector, query);
        await page.keyboard.press('Enter');

        try {
            await page.waitForFunction(() => {
                const btns = Array.from(document.querySelectorAll('button:not([disabled])')) as HTMLElement[];
                return btns.some(b => b.innerText.toLowerCase().includes('add') || b.innerText.toLowerCase().includes('import'));
            }, { timeout: 60000 });

            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('button:not([disabled])')) as HTMLElement[];
                const target = btns.find(b => b.innerText.toLowerCase().includes('add') || b.innerText.toLowerCase().includes('import'));
                target?.click();
            });

            return `Successfully added sidebar web sources for "${query}".`;
        } catch (e) {
            return `Failed to add sidebar sources for "${query}". ${e}`;
        }
    }

    async query(page: Page, message: string): Promise<string> {
        await this.ensureLoggedIn(page);
        const inputSelector = 'textarea[aria-label="Query box"]';
        await page.waitForSelector(inputSelector);

        await page.type(inputSelector, message);
        await page.keyboard.press('Enter');

        console.error("Waiting for AI response...");
        await new Promise(r => setTimeout(r, 10000));

        const responseText = await page.evaluate(() => {
            const responseBlocks = document.querySelectorAll('.to-user-message-card-content .message-text-content');
            if (responseBlocks.length === 0) return "No response found.";
            return (responseBlocks[responseBlocks.length - 1] as HTMLElement).innerText;
        });

        return responseText;
    }

    async openNotebookByTitle(page: Page, title: string): Promise<boolean> {
        await this.ensureLoggedIn(page);

        const notebooks = await this.listNotebooks(page);
        const target = notebooks.find(n => n.title.toLowerCase().includes(title.toLowerCase()));

        if (!target) return false;

        await page.evaluate((targetTitle) => {
            const cards = Array.from(document.querySelectorAll('mat-card:not(.create-new-action-button)')) as HTMLElement[];
            const targetCard = cards.find(c => {
                const t = c.querySelector('.project-button-title') as HTMLElement;
                return t?.innerText?.toLowerCase().includes(targetTitle.toLowerCase());
            });
            if (targetCard) {
                const btn = targetCard.querySelector('button.primary-action-button') as HTMLButtonElement;
                btn?.click();
            }
        }, title);

        await page.waitForNavigation({ waitUntil: 'networkidle0' });
        return true;
    }
}
