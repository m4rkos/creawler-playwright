import { writeJson } from "@/src/utils/file";
import { chromium } from "@playwright/test";

export async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://news.ycombinator.com/');

  const items = await page.$$eval('.athing', rows =>
    rows.map(row => {
      const title = row.querySelector('.titleline a')?.textContent?.trim() || '';
      const link = row.querySelector('.titleline a')?.getAttribute('href') || '';
      return { title, link };
    })
  );

  writeJson('data/hackernews.json', items); // vem de utils/file.ts
  await browser.close();
}
