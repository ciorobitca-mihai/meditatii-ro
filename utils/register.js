const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');

puppeteer.use(StealthPlugin());

async function register(apiMail, alias) {
    const browser = await puppeteer.launch({
        headless: true,
    });

    const page = await browser.newPage();

    await page.goto("https://meditatii.ro/", {
        waitUntil: 'load',
    });

    await page.waitForSelector('#loginButton');
    await page.click('#loginButton');

    await page.evaluate(() => {
        return new Promise((resolve) => {
            var signupLink = document.querySelectorAll("a")[1];
            if (signupLink) {
                signupLink.click();
            } else {
                console.log('Login link not found');
            }
            resolve();
        });
    });

    await page.waitForSelector('#email');
    await page.type('#email', alias + apiMail);
    await page.type('#password', 'Test123!');
    await page.waitForSelector('button[type="submit"]');

    await page.evaluate(() => {
        return new Promise((resolve) => {
            var signupButton = document.querySelectorAll("button[type='submit']")[0];
            if (signupButton) {
                signupButton.click();
                resolve();
            } else {
                console.log('Submit button not found');
                resolve();
            }
        });
    });

    await page.waitForNavigation({
        url: 'https://meditatii.ro/onboarding'
    });

    await page.screenshot({ path: `registrations/${alias.split('@')[0]}_register.png`, fullPage: true });
    await browser.close();
}

module.exports = register;