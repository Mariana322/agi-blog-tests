const { test, expect } = require('@playwright/test');

test('Pesquisar artigo com resultado', async ({ page }) => {

  // acessar site
  await page.goto('https://blogdoagi.com.br/');

  // clicar na lupa
  await page.locator('.astra-search-icon').first().click();

  // esperar o campo aparecer
  await page.waitForSelector('input.search-field');

  // preencher pesquisa
  await page.locator('input.search-field').fill('pix');

  // pressionar enter
  await page.keyboard.press('Enter');

  // validar resultado
  await expect(page.locator('body')).toContainText(/pix/i);

});

test('Pesquisar artigo inexistente', async ({ page }) => {

  // acessar site
  await page.goto('https://blogdoagi.com.br/');

  // clicar na lupa
  await page.locator('.astra-search-icon').first().click();

  // esperar campo aparecer
  await page.waitForSelector('input.search-field');

  // preencher pesquisa
  await page.locator('input.search-field').fill('abcxyzteste');

  // pressionar enter
  await page.keyboard.press('Enter');

  // validar mensagem
  await expect(page.locator('body')).toContainText(
    /Lamentamos, mas nada foi encontrado/i
  );

});