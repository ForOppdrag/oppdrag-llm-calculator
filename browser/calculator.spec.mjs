import {test, expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {calculate} from '../src/calculator.mjs';

test.beforeEach(async ({page}) => {
  await page.goto('http://127.0.0.1:8000/');
  await expect(page.locator('#export')).toBeEnabled();
});

test('default estimate, breakdown, translation and reset', async ({page}) => {
  const total = page.locator('#total');
  const initial = await total.textContent();
  await expect(total).toContainText('GiB');
  await expect(page.locator('#breakdown dt')).toHaveCount(8);
  await expect(page.locator('#bar span')).toHaveCount(5);
  await page.locator('[name="parameters"]').fill('16');
  await expect(total).not.toHaveText(initial);
  await page.locator('#lang').click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');
  await expect(page.locator('h1')).toHaveText('Size your LLM infrastructure.');
  await page.locator('#reset').click();
  await expect(page.locator('[name="parameters"]')).toHaveValue('8');
  await page.locator('#lang').click();
  await expect(page.locator('html')).toHaveAttribute('lang','fr');
  await expect(total).toHaveText(initial);
});

test('invalid inputs disable export and valid inputs recover', async ({page}) => {
  const input = page.locator('[name="context"]');
  await input.fill('0');
  await expect(page.locator('#error')).not.toBeEmpty();
  await expect(page.locator('#export')).toBeDisabled();
  await expect(page.locator('#total')).toHaveText('—');
  await input.fill('4096');
  await expect(page.locator('#error')).toBeEmpty();
  await expect(page.locator('#export')).toBeEnabled();
  await page.locator('[name="queryHeads"]').fill('31');
  await expect(page.locator('#export')).toBeDisabled();
  await page.locator('#reset').click();
  await expect(page.locator('#export')).toBeEnabled();
});

test('all fields affect validated input and JSON export matches calculation', async ({page}) => {
  const values = {parameters:12,bits:8,layers:40,kvHeads:4,headDim:128,context:4096,batch:2,cacheBytes:1,queryHeads:32,unquantizedPct:5,unquantizedBits:16,groupSize:64,scaleBytes:2,zeroBytes:1,blockSize:32,window:1024,windowLayers:20,cacheExtraPct:10,activationGiB:1,runtimeGiB:2,gpuGiB:24,overhead:20};
  await expect(page.locator('#form [name]')).toHaveCount(Object.keys(values).length);
  for(const [name,value] of Object.entries(values)){
    const field=page.locator('[name="'+name+'"]');
    if(['bits','cacheBytes','unquantizedBits'].includes(name)) await field.selectOption(String(value));
    else await field.fill(String(value));
  }
  await expect(page.locator('#export')).toBeEnabled();
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export').click()]);
  expect(download.suggestedFilename()).toBe('oppdrag-llm-estimate.json');
  const output=JSON.parse(await readFile(await download.path(),'utf8'));
  expect(output.inputs).toEqual(values);
  expect(output.results).toEqual(calculate(values));
  expect(output.version).toMatch(/^\d+\.\d+\.\d+$/);
});

test('calculation runs locally without external network requests', async ({page})=>{
  const external=[];
  page.on('request',req=>{if(!req.url().startsWith('http://127.0.0.1:8000/')) external.push(req.url());});
  await page.reload();
  await expect(page.locator('#export')).toBeEnabled();
  await page.locator('[name="batch"]').fill('2');
  await expect(page.locator('#error')).toBeEmpty();
  expect(external).toEqual([]);
});
