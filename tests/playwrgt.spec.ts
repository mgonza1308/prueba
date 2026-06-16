import {test, expect} from '@playwright/test';

test.describe('Localizadores', () => {

    test.beforeEach(async ({page}) => {
        await page.goto('https://playwright.dev/');
    });

    test('Localizador por role', async ({page}) => {
        const boton = page.getByRole('link', { name: 'Get started' });
        await expect(boton).toBeVisible();
    });
         

    test('heading principal', async ({page}) => {
        const titulo = page.getByRole('heading', { level: 1 });
        await expect(titulo).toContainText('Playwright');
    });

    test('Buscar la documentacion',async ({page}) => {
        const searchBtn = page.getByRole('button', { name: 'Search' });
        await searchBtn.click();   
        
        await page.getByPlaceholder('Search docs').fill('locators');
        const respuesta= page.getByRole('link', { name: 'Locators' }).filter({ hasText: 'Filtering' });
        await expect(respuesta).toBeVisible();
    });




    
})