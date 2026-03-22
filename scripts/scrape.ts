import { scrape } from 'master-ball-js';
import { writeFileSync } from 'fs';
import { join } from 'path';

const DATA_PATH = join(process.cwd(), 'data', 'raw.json');
const TIERLIST_URL = 'https://pokecabook.com/archives/26148';

async function main() {
    console.log('Scraping pokecabook...');

    const result = await scrape({
        url: TIERLIST_URL,
        schema: {
            title: {
                selector: 'h1.entry-title',
                extract: 'text',
            },
            content: {
                selector: '.entry-content p',
                extract: 'text',
                multiple: true,
            },
            images: {
                selector: 'figure.wp-block-image img',
                extract: 'attr:data-src',
                multiple: true,
            }
        },
    });

    const raw = {
        scrapedAt: result.meta.scrapedAt,
        durationMs: result.meta.durationMs,
        data: result.data,
    };

    writeFileSync(DATA_PATH, JSON.stringify(raw, null, 2), 'utf-8');
    console.log(`Done! Saved to data/raw.json`);
    console.log(`Pages visited: ${result.meta.pagesVisited}`);
    console.log(`Duration: ${result.meta.durationMs}ms`);
}

main().catch(console.error);