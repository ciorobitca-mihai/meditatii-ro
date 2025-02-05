
const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

async function verify(alias, link) {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto(link);
    await page.screenshot({path: `verifications/${alias}_verify.png`, fullPage: true});
    await browser.close();
}

module.exports = verify;