const fs = require('fs');

const p = 'tests/web/app.test.cjs';
let content = fs.readFileSync(p, 'utf8');

// 1. Increase pause
content = content.replace('await browser.pause(500);', 'await browser.pause(2000);');

// 2. Add waitForDisplayed to TC000
content = content.replace(
    "const title = await $('h2=Sign in to your account');\n        await expect(title).toBeDisplayed();",
    "const title = await $('h2=Sign in to your account');\n        await title.waitForDisplayed({ timeout: 5000 });\n        await expect(title).toBeDisplayed();"
);

// 3. Add waitForDisplayed before clicks
content = content.replace(/const (\w+) = await \$\(.*\);\r?\n\s+await \1\.click\(\);/g, (match, varName) => {
    return match.replace(`await ${varName}.click();`, `await ${varName}.waitForDisplayed({ timeout: 5000 });\n        await ${varName}.click();\n        await browser.pause(500);`);
});

fs.writeFileSync(p, content);

const wp = 'tests/web/wdio.conf.cjs';
let conf = fs.readFileSync(wp, 'utf8');
conf = conf.replace('setTimeout(resolve, 3000)', 'setTimeout(resolve, 6000)');
fs.writeFileSync(wp, conf);
console.log("Patched!");
