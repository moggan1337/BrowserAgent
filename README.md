# BrowserAgent 🌐

**Browser Automation** - Playwright-based.

## Features

- **🌐 Scraping** - Extract data
- **📸 Screenshots** - Capture pages
- **📝 Forms** - Fill and submit

## Installation

```bash
npm install browseragent
```

## Usage

```typescript
import { BrowserAutomator } from 'browseragent';

const browser = new BrowserAutomator();

// Scrape
const content = await browser.scrape('https://example.com');
console.log(content);

// Screenshot
const screenshot = await browser.screenshot('https://example.com');
console.log(screenshot); // 'screenshot-123.png'
```

## License

MIT
