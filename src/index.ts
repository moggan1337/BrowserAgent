export class BrowserAutomator {
  async scrape(url: string) { return `Content from ${url}`; }
  async screenshot(url: string) { return `screenshot-${Date.now()}.png`; }
}
export default BrowserAutomator;
