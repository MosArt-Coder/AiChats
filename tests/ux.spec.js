import { test, expect } from '@playwright/test';

test('UX Navigazione Principale', async ({ page }) => {
    // Debug: Log console messages
    page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));
    page.on('pageerror', err => console.log(`BROWSER ERROR: ${err}`));

    // 1. Carica l'app
    await page.goto('/');

    // Dump HTML to see what is rendered
    // const content = await page.content();
    // console.log('PAGE CONTENT:', content);

    // 2. Verifica che la vista di default sia "Inbox" (Triage)
    await expect(page).toHaveTitle(/AiChats/);

    // Attendi explicitamente che il componente App sia montato (cerchiamo un elemento root)
    await page.waitForSelector('div.flex.h-screen', { timeout: 5000 });

    // Verifichiamo la Sidebar
    const inboxBtn = page.getByTitle('Inbox / Triage');
    await expect(inboxBtn).toBeVisible();

    // Verifica stato attivo
    await expect(inboxBtn).toHaveClass(/bg-slate-800/);
    await expect(inboxBtn).toHaveClass(/text-blue-400/);

    // 3. Navigazione verso Workbench
    const workbenchBtn = page.getByTitle('Workbench');
    await expect(workbenchBtn).toBeVisible();

    // Clicca
    await workbenchBtn.click();

    // Verifica cambio di stato del bottone
    await expect(workbenchBtn).toHaveClass(/bg-slate-800/);
    await expect(workbenchBtn).toHaveClass(/text-blue-400/);

    // Verifica che Inbox non sia più attivo
    await expect(inboxBtn).not.toHaveClass(/text-blue-400/);
});
