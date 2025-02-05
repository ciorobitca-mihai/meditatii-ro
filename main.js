const jsdom = require("jsdom");
const { JSDOM } = jsdom;
const register = require('./utils/register');
const fetchData = require('./utils/fetchData');
const verify = require('./utils/verify');
const dotenv = require('dotenv');

dotenv.config();

const apiUrl = process.env.API_URL;
const apiMail = process.env.API_MAIL;

async function run(alias) {
    await register(apiMail, alias);
    console.log(`${alias} registered`);
    let id = null;
    while (id === null) {
        id = await fetchData(apiUrl, alias);
        if (id === null) {
            console.log('id is null, retrying after 3 sec');
            await new Promise(resolve => setTimeout(resolve, 3000));
        } else {
            console.log(`id is ${id}`);
        }
    }
    const html = await fetchData(apiUrl, alias, id);
    const dom = new JSDOM(html);
    const link = dom.window.document.querySelectorAll("a")[1].textContent;
    console.log(`link is ${link}`);
    await verify(alias, link);
    console.log(`${alias} verified`);
}

async function main() {
    for (let i = 1; i <= 100; i++) {
        await run(`meditatii_ro_${i}`);
    }
}

async function test() {
    if (!process.env.API_URL || !process.env.API_MAIL) {
        console.log('API_URL or API_MAIL not set');
        return;
    }
    await run('meditatii_ro_test_1');
}

// main()

test()