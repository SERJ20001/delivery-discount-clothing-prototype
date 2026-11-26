import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const url = process.env.PROTOTYPE_URL || pathToFileURL(resolve('exports/delivery-discount-rubles.html')).href;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const output = process.env.QA_OUTPUT || 'review';
await mkdir(output, { recursive: true });
const errors = [];
const checks = [];
try {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, reducedMotion: 'reduce' });
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  await page.goto(url.split('#')[0] + '#delivery');
  await page.locator('#loading').waitFor({ state: 'hidden' });
  assert.equal(await page.locator('.metric strong').first().innerText(), 'До 2,5 раз');
  assert.equal(await page.locator('#eligible-count').innerText(), '54');
  assert.equal(await page.locator('[data-tab="discounted"] span').innerText(), 'Уже со скидкой');
  await page.screenshot({ path: `${output}/updated-header.png` });
  checks.push('Шапка и счётчики 54 + 1');
  await page.locator('#future-toggle').click();
  assert.equal(await page.locator('#info-title').innerText(), 'Включите автоматическую скидку на доставку');
  assert.equal(await page.locator('#future-details .info-points p').count(), 3);
  await page.screenshot({ path: `${output}/updated-future.png` });
  for (const [width, height] of [[375, 350], [601, 812], [1280, 812]]) {
    await page.setViewportSize({ width, height });
    const layout = await page.locator('.info-body').evaluate(body => {
      body.scrollTop = body.scrollHeight;
      const last = body.querySelector('.future-terms').getBoundingClientRect();
      const footer = document.querySelector('.info-actions').getBoundingClientRect();
      const button = document.querySelector('#info-action').getBoundingClientRect();
      return { last: last.bottom, footer: footer.top, button: button.bottom, height: window.innerHeight };
    });
    assert(layout.last <= layout.footer + 1);
    assert(layout.button <= layout.height);
    checks.push(`Шторка ${width} × ${height}: весь текст и кнопка доступны`);
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.locator('#close-info').click();
  await page.locator('#select-all').click();
  await page.locator('#recommendation-info').click();
  assert.equal(await page.locator('#info-title').innerText(), 'Как рекомендуем скидки');
  assert.equal(await page.locator('#recommendation-details p').count(), 3);
  await page.screenshot({ path: `${output}/updated-recommendation.png` });
  await page.locator('#info-action').click();
  const amounts = await page.locator('#catalog [data-edit]').allTextContents();
  await page.locator('#edit-bulk').click();
  assert.equal(await page.locator('#cancel-edit').innerText(), 'Не сохранять');
  assert.equal(await page.locator('#done').innerText(), 'Сохранить');
  const cancel = await page.locator('#cancel-edit').boundingBox();
  const save = await page.locator('#done').boundingBox();
  assert(Math.abs(cancel.y - save.y) < 1 && cancel.x < save.x);
  await page.locator('#amount').fill('9999');
  assert.match(await page.locator('#bulk-notice').innerText(), /Своя скидка выше максимальной/);
  await page.screenshot({ path: `${output}/updated-editor.png` });
  await page.locator('#cancel-edit').click();
  assert.deepEqual(await page.locator('#catalog [data-edit]').allTextContents(), amounts);
  checks.push('Массовая отмена сохраняет прежние суммы, кнопки стоят рядом');
  await page.locator('[data-edit="clothes-windbreaker-03"]').click();
  await page.locator('#clear-amount').click();
  assert.equal(await page.locator('#amount').inputValue(), '');
  assert(await page.locator('#done').isDisabled());
  await page.locator('#amount').fill('370');
  await page.locator('#done').click();
  assert.equal(await page.locator('#discounted-count').innerText(), '2');
  await page.locator('[data-tab="discounted"]').click();
  assert.equal(await page.locator('[data-edit="clothes-windbreaker-03"]').innerText(), '370 ₽');
  checks.push('Очистка и сохранение индивидуальной скидки');
  assert.deepEqual(errors, []);
  await writeFile(`${output}/copy-review.json`, JSON.stringify({ url, checks, errors }, null, 2));
  console.log(`PASS: ${checks.join('; ')}`);
} finally {
  await browser.close();
}
