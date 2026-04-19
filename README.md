# BrowserAgent 🌐

> A powerful, flexible browser automation library built on TypeScript with Playwright integration.

[![npm version](https://img.shields.io/npm/v/browseragent.svg)](https://www.npmjs.com/package/browseragent)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](https://nodejs.org/)

BrowserAgent is a modern browser automation framework designed for web scraping, automated testing, screenshot capture, and form manipulation. Built with TypeScript from the ground up, it provides a clean, intuitive API that abstracts away the complexities of browser automation while maintaining full flexibility.

## Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Usage Examples](#usage-examples)
  - [Web Scraping](#web-scraping)
  - [Screenshot Capture](#screenshot-capture)
  - [Form Handling](#form-handling)
  - [Advanced Scraping](#advanced-scraping)
- [API Reference](#api-reference)
  - [BrowserAutomator Class](#browserautomator-class)
  - [Methods](#methods)
- [Configuration](#configuration)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Features

BrowserAgent provides a comprehensive suite of browser automation capabilities:

### 🌐 Web Scraping

Extract structured data from any website with powerful selector-based extraction. Support for CSS selectors, XPath queries, and JSON path extraction makes data retrieval flexible and precise.

- CSS selector-based element extraction
- XPath query support for complex document traversal
- JSON data extraction from JavaScript-rendered pages
- Batch data collection from multiple sources
- Automatic waiting for dynamic content

### 📸 Screenshot Capture

Capture full-page or viewport screenshots in multiple formats with customizable quality settings.

- Full-page screenshots (entire scrollable content)
- Viewport-only screenshots
- Multiple image formats (PNG, JPEG, WebP)
- Customizable quality and compression
- Element-specific screenshot capture
- Dark mode and light mode handling

### 📝 Form Handling

Complete form manipulation capabilities including text inputs, checkboxes, radio buttons, dropdowns, and file uploads.

- Text input and textarea manipulation
- Checkbox and radio button selection
- Dropdown and select element handling
- File upload support
- Form submission automation
- Multi-step form workflows
- Form validation assistance

### 🔄 Navigation & Interaction

Robust navigation and user interaction simulation for complex automation workflows.

- Multi-tab and multi-window management
- Cookie and session handling
- Custom header injection
- Proxy support
- User agent spoofing
- Keyboard and mouse simulation
- Scroll automation

### 🛡️ Reliability Features

Built-in reliability features to handle real-world automation challenges.

- Automatic retry with configurable attempts
- Intelligent waiting for dynamic content
- Error recovery mechanisms
- Resource cleanup guarantees
- Memory leak prevention
- Connection pooling

---

## Installation

### Prerequisites

Before installing BrowserAgent, ensure you have the following:

- **Node.js** version 18.0.0 or higher
- **npm** version 8.0.0 or higher (or yarn/pnpm equivalent)
- A compatible operating system (Windows, macOS, Linux)

### Install via npm

```bash
npm install browseragent
```

### Install via yarn

```bash
yarn add browseragent
```

### Install via pnpm

```bash
pnpm add browseragent
```

### TypeScript Configuration

BrowserAgent includes TypeScript definitions out of the box. Ensure your `tsconfig.json` includes the following for optimal compatibility:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### Playwright Installation

BrowserAgent uses Playwright under the hood. You'll need to install the browser binaries:

```bash
npx playwright install
```

Or install specific browsers:

```bash
npx playwright install chromium  # Chrome/Chromium
npx playwright install firefox   # Firefox
npx playwright install webkit   # Safari (macOS only)
```

---

## Quick Start

Get up and running with BrowserAgent in under a minute:

```typescript
import { BrowserAutomator } from 'browseragent';

// Initialize the browser automation instance
const browser = new BrowserAutomator();

// Basic usage example
async function main() {
  try {
    // Scrape content from a website
    const content = await browser.scrape('https://example.com');
    console.log('Scraped content:', content);

    // Capture a screenshot
    const screenshotPath = await browser.screenshot('https://example.com');
    console.log('Screenshot saved to:', screenshotPath);
  } catch (error) {
    console.error('Automation failed:', error);
  } finally {
    // Always clean up resources
    await browser.close();
  }
}

main();
```

---

## Usage Examples

### Web Scraping

BrowserAgent provides flexible web scraping capabilities for extracting data from websites.

#### Basic Content Scraping

```typescript
import { BrowserAutomator } from 'browseragent';

async function basicScraping() {
  const browser = new BrowserAutomator();

  try {
    // Scrape the main content from a blog post
    const content = await browser.scrape('https://example-blog.com/posts/typescript-guide');
    console.log('Blog post content:', content);

    // The scrape method returns the page's text content
    // which can be parsed further as needed
  } finally {
    await browser.close();
  }
}
```

#### Extracting Structured Data

```typescript
import { BrowserAutomator, ScrapeOptions } from 'browseragent';

async function structuredScraping() {
  const browser = new BrowserAutomator();

  const options: ScrapeOptions = {
    // Wait for specific elements before extracting
    waitForSelector: '.article-content',
    
    // Extract only specific elements
    selectors: [
      'h1.title',
      '.article-content p',
      '.author-name',
      '.publish-date'
    ],
    
    // Timeout in milliseconds
    timeout: 30000,
    
    // Include HTML markup in results
    includeHtml: false,
    
    // Remove unwanted elements (ads, scripts, etc.)
    removeSelectors: ['.advertisement', '.sidebar', 'script', 'style']
  };

  try {
    const result = await browser.scrape(
      'https://example-blog.com/articles/web-scraping-101',
      options
    );
    
    console.log('Extracted data:', result);
    
    // Process the scraped data
    // The result structure depends on the options provided
  } finally {
    await browser.close();
  }
}
```

#### Scraping Multiple Pages

```typescript
import { BrowserAutomator } from 'browseragent';

async function scrapeMultiplePages() {
  const browser = new BrowserAutomator();

  const urls = [
    'https://example.com/page/1',
    'https://example.com/page/2',
    'https://example.com/page/3',
    'https://example.com/page/4',
    'https://example.com/page/5'
  ];

  const results = [];

  try {
    for (const url of urls) {
      console.log(`Scraping: ${url}`);
      const content = await browser.scrape(url);
      results.push({ url, content });
    }

    console.log(`Successfully scraped ${results.length} pages`);
    
    // Process all results
    for (const result of results) {
      console.log(`URL: ${result.url}`);
      console.log(`Content length: ${result.content.length} characters`);
    }
  } finally {
    await browser.close();
  }
}
```

### Screenshot Capture

BrowserAgent offers versatile screenshot capabilities for capturing web pages.

#### Basic Screenshot

```typescript
import { BrowserAutomator } from 'browseragent';

async function basicScreenshot() {
  const browser = new BrowserAutomator();

  try {
    // Capture a screenshot and get the file path
    const screenshotPath = await browser.screenshot('https://example.com');
    console.log('Screenshot saved to:', screenshotPath);
    // Output: screenshot-1713542400000.png (timestamped filename)
  } finally {
    await browser.close();
  }
}
```

#### Custom Screenshot Options

```typescript
import { BrowserAutomator, ScreenshotOptions } from 'browseragent';

async function customScreenshot() {
  const browser = new BrowserAutomator();

  const options: ScreenshotOptions = {
    // Screenshot type: 'png', 'jpeg', or 'webp'
    type: 'png',
    
    // Quality for JPEG/WebP (1-100)
    quality: 90,
    
    // Capture full page or just viewport
    fullPage: true,
    
    // Custom filename (optional)
    filename: 'my-custom-screenshot.png',
    
    // Capture dark mode version
    colorScheme: 'dark',
    
    // Wait for page to fully load
    waitUntil: 'networkidle',
    
    // Viewport dimensions
    viewport: {
      width: 1920,
      height: 1080
    }
  };

  try {
    const screenshotPath = await browser.screenshot(
      'https://example.com',
      options
    );
    
    console.log('Custom screenshot saved:', screenshotPath);
  } finally {
    await browser.close();
  }
}
```

#### Element-Specific Screenshots

```typescript
import { BrowserAutomator } from 'browseragent';

async function elementScreenshot() {
  const browser = new BrowserAutomator();

  try {
    // Navigate to the page
    await browser.goto('https://example.com/dashboard');

    // Capture screenshot of a specific element
    const elementScreenshot = await browser.screenshotElement(
      '.chart-container',
      { filename: 'dashboard-chart.png' }
    );
    
    console.log('Element screenshot:', elementScreenshot);
  } finally {
    await browser.close();
  }
}
```

### Form Handling

BrowserAgent makes form automation straightforward with comprehensive form handling support.

#### Filling Out Forms

```typescript
import { BrowserAutomator } from 'browseragent';

async function fillForm() {
  const browser = new BrowserAutomator();

  try {
    // Navigate to a page with a form
    await browser.goto('https://example.com/contact');

    // Fill text inputs
    await browser.fill('input[name="name"]', 'John Doe');
    await browser.fill('input[name="email"]', 'john.doe@example.com');
    await browser.fill('textarea[name="message"]', 'Hello, this is a test message!');

    // Select from dropdown
    await browser.select('select[name="country"]', 'United States');

    // Check checkboxes
    await browser.check('input[name="newsletter"]');
    await browser.check('input[name="terms"]');

    // Select radio button
    await browser.check('input[name="contact-method"][value="email"]');

    // Submit the form
    await browser.click('button[type="submit"]');

    // Wait for navigation or response
    await browser.waitForNavigation();

    console.log('Form submitted successfully!');
  } finally {
    await browser.close();
  }
}
```

#### Multi-Step Form Workflows

```typescript
import { BrowserAutomator } from 'browseragent';

async function multiStepForm() {
  const browser = new BrowserAutomator();

  try {
    // Step 1: Initial page
    await browser.goto('https://example.com/checkout');

    // Step 2: Personal information
    await browser.fill('#first-name', 'Jane');
    await browser.fill('#last-name', 'Smith');
    await browser.fill('#email', 'jane.smith@example.com');
    await browser.click('.btn-next');

    // Wait for step 2 to load
    await browser.waitForSelector('.step-2');
    await browser.waitForTimeout(500); // Additional wait for animations

    // Step 3: Shipping address
    await browser.fill('#address-line-1', '123 Main Street');
    await browser.fill('#city', 'San Francisco');
    await browser.select('#state', 'CA');
    await browser.fill('#zip-code', '94102');
    await browser.click('.btn-next');

    // Wait for step 3 to load
    await browser.waitForSelector('.step-3');

    // Step 4: Payment (conceptual - don't run with real payment info!)
    await browser.fill('#card-number', '4242424242424242');
    await browser.fill('#expiry', '12/26');
    await browser.fill('#cvv', '123');
    await browser.click('#place-order');

    console.log('Multi-step form completed!');
  } catch (error) {
    console.error('Form workflow failed:', error);
  } finally {
    await browser.close();
  }
}
```

### Advanced Scraping

For more complex scraping scenarios, BrowserAgent provides advanced capabilities.

#### Handling JavaScript-Rendered Content

```typescript
import { BrowserAutomator } from 'browseragent';

async function javascriptContent() {
  const browser = new BrowserAutomator();

  try {
    // Navigate to a SPA (Single Page Application)
    await browser.goto('https://example-spa.com/dashboard');

    // Wait for dynamic content to load
    await browser.waitForSelector('.data-table tr', { timeout: 10000 });

    // Scroll to load more content (lazy loading)
    await browser.scrollToBottom();
    await browser.waitForTimeout(1000);
    await browser.scrollToBottom();
    await browser.waitForTimeout(1000);

    // Extract the loaded content
    const rows = await browser.extractAll('.data-table tr', {
      columns: ['name', 'value', 'status']
    });

    console.log('Extracted rows:', rows);
  } finally {
    await browser.close();
  }
}
```

#### Authentication and Sessions

```typescript
import { BrowserAutomator, AuthOptions } from 'browseragent';

async function authenticatedScraping() {
  const browser = new BrowserAutomator();

  const authOptions: AuthOptions = {
    // Login URL
    loginUrl: 'https://example.com/login',
    
    // Credentials
    username: 'user@example.com',
    password: 'secure-password',
    
    // Selector for username field
    usernameSelector: 'input[name="username"]',
    
    // Selector for password field
    passwordSelector: 'input[name="password"]',
    
    // Selector for submit button
    submitSelector: 'button[type="submit"]',
    
    // URL to wait for after successful login
    postLoginUrl: 'https://example.com/dashboard',
    
    // Additional form fields if needed
    additionalFields: {
      'remember_me': 'true'
    }
  };

  try {
    // Authenticate
    await browser.authenticate(authOptions);

    // Now access authenticated pages
    const dashboardContent = await browser.scrape('https://example.com/dashboard');
    console.log('Dashboard content:', dashboardContent);

    // Access another authenticated page
    const profileContent = await browser.scrape('https://example.com/profile');
    console.log('Profile content:', profileContent);
  } finally {
    await browser.close();
  }
}
```

---

## API Reference

### BrowserAutomator Class

The main class for browser automation operations.

```typescript
import { BrowserAutomator } from 'browseragent';

const browser = new BrowserAutomator(options?: BrowserOptions);
```

#### Constructor Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `headless` | `boolean` | `true` | Run browser in headless mode |
| `slowMo` | `number` | `0` | Slow down operations by ms |
| `timeout` | `number` | `30000` | Default timeout in milliseconds |
| `viewport` | `Viewport` | `{width: 1920, height: 1080}` | Default viewport size |
| `userAgent` | `string` | `undefined` | Custom user agent string |
| `proxy` | `ProxyOptions` | `undefined` | Proxy configuration |

### Methods

#### `scrape(url: string, options?: ScrapeOptions): Promise<string>`

Extracts text content from a web page.

**Parameters:**
- `url` (string): The URL to scrape
- `options` (ScrapeOptions, optional): Scraping configuration

**Returns:** Promise resolving to scraped content string

**Example:**
```typescript
const content = await browser.scrape('https://example.com');
const contentWithOptions = await browser.scrape('https://example.com', {
  waitForSelector: '.main-content',
  removeSelectors: ['.ads', '.sidebar']
});
```

#### `screenshot(url: string, options?: ScreenshotOptions): Promise<string>`

Captures a screenshot of a web page.

**Parameters:**
- `url` (string): The URL to screenshot
- `options` (ScreenshotOptions, optional): Screenshot configuration

**Returns:** Promise resolving to screenshot file path

**Example:**
```typescript
const path = await browser.screenshot('https://example.com');
const fullPagePath = await browser.screenshot('https://example.com', {
  fullPage: true,
  type: 'png'
});
```

#### `goto(url: string, options?: NavigationOptions): Promise<void>`

Navigates to a specified URL.

**Parameters:**
- `url` (string): The URL to navigate to
- `options` (NavigationOptions, optional): Navigation configuration

**Example:**
```typescript
await browser.goto('https://example.com/page');
await browser.goto('https://example.com/page', {
  waitUntil: 'networkidle',
  timeout: 60000
});
```

#### `click(selector: string): Promise<void>`

Clicks an element identified by a CSS selector.

**Parameters:**
- `selector` (string): CSS selector for the element to click

**Example:**
```typescript
await browser.click('button.submit-btn');
await browser.click('.nav-link[data-action="login"]');
```

#### `fill(selector: string, value: string): Promise<void>`

Fills an input or textarea element with text.

**Parameters:**
- `selector` (string): CSS selector for the input element
- `value` (string): Text value to fill

**Example:**
```typescript
await browser.fill('input[name="email"]', 'user@example.com');
await browser.fill('textarea[name="comment"]', 'Long text content...');
```

#### `select(selector: string, value: string): Promise<void>`

Selects an option from a dropdown (select element).

**Parameters:**
- `selector` (string): CSS selector for the select element
- `value` (string): Value of the option to select

**Example:**
```typescript
await browser.select('select[name="country"]', 'US');
await browser.select('#state', 'California');
```

#### `check(selector: string): Promise<void>`

Checks a checkbox or radio button.

**Parameters:**
- `selector` (string): CSS selector for the checkbox/radio

**Example:**
```typescript
await browser.check('input[name="agree-terms"]');
await browser.check('input[name="shipping-method"][value="express"]');
```

#### `waitForSelector(selector: string, options?: WaitOptions): Promise<void>`

Waits for an element to appear in the DOM.

**Parameters:**
- `selector` (string): CSS selector to wait for
- `options` (WaitOptions, optional): Wait configuration

**Example:**
```typescript
await browser.waitForSelector('.loaded-content');
await browser.waitForSelector('.modal', { timeout: 5000 });
```

#### `waitForNavigation(options?: NavigationOptions): Promise<void>`

Waits for navigation to complete.

**Parameters:**
- `options` (NavigationOptions, optional): Navigation configuration

**Example:**
```typescript
await browser.click('a.next-page');
await browser.waitForNavigation();
```

#### `waitForTimeout(ms: number): Promise<void>`

Waits for a specified duration.

**Parameters:**
- `ms` (number): Milliseconds to wait

**Example:**
```typescript
await browser.waitForTimeout(2000); // Wait 2 seconds
```

#### `scrollToBottom(): Promise<void>`

Scrolls to the bottom of the page.

**Example:**
```typescript
await browser.scrollToBottom();
```

#### `extractAll(selector: string, config?: ExtractConfig): Promise<any[]>`

Extracts data from multiple elements matching a selector.

**Parameters:**
- `selector` (string): CSS selector for elements to extract
- `config` (ExtractConfig, optional): Extraction configuration

**Example:**
```typescript
const items = await browser.extractAll('.product-item', {
  name: '.product-title',
  price: '.product-price',
  url: 'a.product-link@href'
});
```

#### `close(): Promise<void>`

Closes the browser and cleans up resources. Should always be called when done.

**Example:**
```typescript
try {
  // ... perform automation tasks
} finally {
  await browser.close();
}
```

---

## Configuration

### Environment Variables

BrowserAgent respects the following environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `BROWSER_HEADLESS` | Run in headless mode | `true` |
| `BROWSER_TIMEOUT` | Default timeout (ms) | `30000` |
| `BROWSER_VIEWPORT_WIDTH` | Default viewport width | `1920` |
| `BROWSER_VIEWPORT_HEIGHT` | Default viewport height | `1080` |
| `BROWSER_SLOWMO` | Slow motion delay (ms) | `0` |

### Configuration File

You can create a `.browseragentrc` file in your project root:

```json
{
  "headless": true,
  "timeout": 30000,
  "viewport": {
    "width": 1920,
    "height": 1080
  },
  "userAgent": "Custom User Agent String",
  "proxy": {
    "server": "http://proxy.example.com:8080",
    "username": "user",
    "password": "pass"
  },
  "downloads": {
    "directory": "./downloads"
  }
}
```

---

## Best Practices

### Resource Management

Always ensure proper cleanup of browser resources:

```typescript
// ❌ Bad - resource leak
async function badExample() {
  const browser = new BrowserAutomator();
  await browser.scrape('https://example.com');
  // Browser never closed!
}

// ✅ Good - proper cleanup
async function goodExample() {
  const browser = new BrowserAutomator();
  try {
    await browser.scrape('https://example.com');
  } finally {
    await browser.close();
  }
}

// ✅ Best - using async iterator pattern
async function bestExample() {
  const browser = new BrowserAutomator();
  await using (browser) {
    await browser.scrape('https://example.com');
  }
}
```

### Error Handling

Implement robust error handling for production use:

```typescript
import { BrowserAutomator, BrowserError } from 'browseragent';

async function robustAutomation() {
  const browser = new BrowserAutomator({
    timeout: 30000,
    retry: {
      attempts: 3,
      delay: 1000
    }
  });

  try {
    await browser.goto('https://example.com');
  } catch (error) {
    if (error instanceof BrowserError) {
      switch (error.code) {
        case 'TIMEOUT':
          console.error('Page load timed out');
          break;
        case 'NETWORK_ERROR':
          console.error('Network connectivity issue');
          break;
        case 'SELECTOR_NOT_FOUND':
          console.error('Element not found on page');
          break;
        default:
          console.error('Browser error:', error.message);
      }
    }
    throw error;
  } finally {
    await browser.close();
  }
}
```

### Performance Optimization

Optimize your automation scripts for better performance:

```typescript
// Use parallel execution when possible
async function parallelScraping() {
  const browser = new BrowserAutomator();
  
  const urls = [
    'https://example.com/page1',
    'https://example.com/page2',
    'https://example.com/page3',
  ];

  try {
    // Initialize browser once
    await browser.goto('about:blank');

    // Scrape pages in parallel
    const results = await Promise.all(
      urls.map(url => browser.scrape(url))
    );

    console.log(`Scraped ${results.length} pages`);
  } finally {
    await browser.close();
  }
}

// Reuse browser context for related pages
async function contextReuse() {
  const browser = new BrowserAutomator();

  try {
    // Login once
    await browser.goto('https://example.com/login');
    await browser.fill('#username', 'user');
    await browser.fill('#password', 'pass');
    await browser.click('#login');

    // Reuse session for multiple pages
    for (const item of items) {
      await browser.goto(`https://example.com/item/${item.id}`);
      const content = await browser.scrape('.item-details');
      // Process content...
    }
  } finally {
    await browser.close();
  }
}
```

---

## Troubleshooting

### Common Issues

#### Browser Doesn't Launch

**Problem:** Browser fails to start with error "Executable doesn't exist"

**Solution:** Install Playwright browsers:
```bash
npx playwright install
```

#### Pages Load Slowly

**Problem:** Page scraping takes too long

**Solution:** Optimize with faster wait strategies:
```typescript
await browser.goto(url, { waitUntil: 'domcontentloaded' });
```

#### Elements Not Found

**Problem:** `waitForSelector` times out or elements don't exist

**Solutions:**
- Verify the CSS selector is correct
- Check if the element is inside an iframe
- Ensure the page has fully loaded
- Try waiting for network idle: `waitUntil: 'networkidle'`

#### Memory Issues

**Problem:** Memory usage grows over time

**Solutions:**
- Always call `browser.close()` in finally block
- Use headless mode for server deployments
- Limit concurrent browser instances
- Clear page cache periodically

### Debugging

Enable debug mode for detailed logging:

```typescript
import { setDebugMode } from 'browseragent';

setDebugMode(true);

const browser = new BrowserAutomator();
await browser.goto('https://example.com');
```

---

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

### Development Setup

1. Clone the repository:
```bash
git clone https://github.com/your-username/browseragent.git
cd browseragent
```

2. Install dependencies:
```bash
npm install
```

3. Run tests:
```bash
npm test
```

4. Build:
```bash
npm run build
```

### Code Style

We use ESLint and Prettier for code formatting:
```bash
npm run lint
npm run format
```

---

## License

MIT License - see [LICENSE](LICENSE) file for details.

Copyright (c) 2024 BrowserAgent Contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

<div align="center">
  <p>Made with ❤️ by the BrowserAgent team</p>
  <p>
    <a href="https://github.com/browseragent">GitHub</a> •
    <a href="https://www.npmjs.com/package/browseragent">npm</a> •
    <a href="https://github.com/browseragent/browseragent/issues">Issues</a>
  </p>
</div>
