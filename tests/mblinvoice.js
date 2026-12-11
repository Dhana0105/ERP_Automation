import { test, expect } from '@playwright/test';
import test from '../fixtures/fixture.js'

test.describe('@ERP: MBL and HBL Management', () => {

    //Login before each test
    test.beforeEach('Login', async ({ loginpage }) => {
        await loginpage.login()
    })
     test('@ERP_Flow: Create MBL, confirm, create HBL, confirm and attach to MBL',
        async ({ mbl, hbl }) => {

            await test.step('Create MBL Draft', async () => {
                await mbl.createMblDraft()
            })

            await test.step('Open Draft MBL', async () => {
                await mbl.openDraftMbl()
            })
        })
    })


test('test', async ({ page }) => {

  await page.getByRole('gridcell', { name: '14' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.getByRole('option', { name: 'USD' }).click();
  await page.getByRole('spinbutton').nth(4).click();
  await page.getByRole('spinbutton').nth(4).fill('1500');
  await page.getByRole('tabpanel', { name: 'Buy / Cost (1)' }).click();
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('750');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.getByRole('option', { name: 'INR' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(6) > .relative > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(6) > .relative > .flex').press('ArrowRight');
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(6) > .relative > .flex').fill('82.35');
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('1200');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('150');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('100');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('dc');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('50');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('25');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('tab', { name: 'Sell / Revenue' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('origi');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('cell', { name: '₹ 1' }).getByRole('spinbutton').click();
  await page.getByRole('cell', { name: '₹ 1' }).getByRole('spinbutton').press('ArrowRight');
  await page.getByRole('cell', { name: '₹ 1' }).getByRole('spinbutton').fill('82.35');
  await page.getByRole('spinbutton').nth(4).click();
  await page.getByRole('spinbutton').nth(4).fill('15');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('ori');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Shipment' }).nth(1).click();
  await page.getByRole('tabpanel', { name: 'Sell / Revenue (2)' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('tr:nth-child(2) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(2) > td:nth-child(7) > .flex').fill('113');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('ddc');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('tr:nth-child(3) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(3) > td:nth-child(7) > .flex').fill('28.1');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('option', { name: 'PP' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('cc');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.locator('tr:nth-child(4) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(4) > td:nth-child(7) > .flex').fill('78');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('des');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Shipment' }).nth(2).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('tr:nth-child(5) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(5) > td:nth-child(7) > .flex').fill('82');
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.locator('tr:nth-child(6) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(6) > td:nth-child(7) > .flex').fill('50');
  await page.getByRole('option', { name: 'PP' }).click();
  await page.getByRole('option', { name: 'PP' }).click();
  await page.locator('tr:nth-child(6) > td:nth-child(18) > .inline-flex').click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.locator('tr:nth-child(6) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(6) > td:nth-child(7) > .flex').fill('50');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('option', { name: 'PP' }).click();
  await page.getByRole('button', { name: 'Create MBL' }).click();
  await expect(page.getByText('Consol NSACS1226056 created')).toBeVisible();
  await page.getByRole('button', { name: 'NSACS1226056 Direct Master' }).click();
  await page.getByRole('tab', { name: 'Invoice' }).click();
  await page.getByRole('button', { name: 'Create Invoice' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('.flex.flex-col.gap-2')).toBeVisible();
  await page.getByRole('button', { name: 'Create Invoice' }).click();
  await page.getByRole('button', { name: 'Save Invoice' }).click();
  await page.getByRole('button', { name: 'Create Debit Note' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Booking Party (EDI)' }).click();
  await page.getByRole('dialog', { name: 'Debit Note Preview' }).click();
  await page.getByRole('combobox').filter({ hasText: 'DOKONALY CARGO MANAGEMENT' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('button', { name: 'Save Debit Note' }).click();
  await expect(page.locator('.flex.flex-col.gap-2').first()).toBeVisible();
});
    


import { test, expect } from '@playwright/test';

test.use({
  viewport: {
    height: 585,
    width: 1265
  }
});

test('test', async ({ page }) => {
  await page.goto('http://erp.ams.ai/login');
  await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('admin@system.com');
  await page.getByRole('textbox', { name: '••••••••••' }).click();
  await page.getByRole('textbox', { name: '••••••••••' }).fill('Admin@123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await page.getByRole('link', { name: 'MBL' }).click();
  await page.getByRole('button', { name: 'Create MBL' }).click();
  await page.getByRole('option', { name: 'LCL Consol' }).click();
  await page.getByRole('option', { name: 'Import' }).click();
  await page.getByRole('option', { name: 'AllMasters' }).click();
  await page.getByRole('listbox').click();
  await page.getByRole('listbox').click();
  await page.getByRole('option', { name: 'EXW' }).click();
  await page.getByRole('option', { name: 'Port to Port' }).click();
  await page.getByRole('option', { name: 'Prepaid (PP)' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Search booking party...' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Search receiving party...' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Pallets' }).click();
  await page.locator('input[name="directMasterNoOfPkgs"]').click();
  await page.locator('input[name="directMasterNoOfPkgs"]').fill('10');
  await page.locator('input[name="directMasterGrossWeight"]').click();
  await page.locator('input[name="directMasterGrossWeight"]').fill('10');
  await page.locator('input[name="directMasterGrossVolume"]').click();
  await page.locator('input[name="directMasterGrossVolume"]').fill('10');
  await page.getByRole('combobox').filter({ hasText: 'Search POL...' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Search POD...' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('textbox', { name: 'Enter vessel name' }).click();
  await page.getByRole('textbox', { name: 'Enter vessel name' }).fill('Mblinves');
  await page.getByRole('textbox', { name: 'Voyage no.' }).click();
  await page.getByRole('textbox', { name: 'Voyage no.' }).fill('Mblinvoy');
  await page.getByRole('button', { name: 'Pick a date' }).first().click();
  await page.getByRole('button', { name: 'Go to next month' }).click();
  await page.getByRole('gridcell', { name: '13' }).click();
  await page.getByRole('button', { name: 'Pick a date' }).first().click();
  await page.getByRole('button', { name: 'Go to next month' }).click();
  await page.getByRole('button', { name: 'Go to next month' }).click();
  await page.getByRole('gridcell', { name: '14' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.getByRole('option', { name: 'USD' }).click();
  await page.getByRole('spinbutton').nth(4).click();
  await page.getByRole('spinbutton').nth(4).fill('1500');
  await page.getByRole('tabpanel', { name: 'Buy / Cost (1)' }).click();
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('750');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.getByRole('option', { name: 'INR' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(6) > .relative > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(6) > .relative > .flex').press('ArrowRight');
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(6) > .relative > .flex').fill('82.35');
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('1200');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('150');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('100');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('dc');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('50');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').click();
  await page.locator('.transition-colors.bg-primary\\/10 > td:nth-child(7) > .flex').fill('25');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('tab', { name: 'Sell / Revenue' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('origi');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('cell', { name: '₹ 1' }).getByRole('spinbutton').click();
  await page.getByRole('cell', { name: '₹ 1' }).getByRole('spinbutton').press('ArrowRight');
  await page.getByRole('cell', { name: '₹ 1' }).getByRole('spinbutton').fill('82.35');
  await page.getByRole('spinbutton').nth(4).click();
  await page.getByRole('spinbutton').nth(4).fill('15');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('ori');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Shipment' }).nth(1).click();
  await page.getByRole('tabpanel', { name: 'Sell / Revenue (2)' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('tr:nth-child(2) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(2) > td:nth-child(7) > .flex').fill('113');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('ddc');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('tr:nth-child(3) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(3) > td:nth-child(7) > .flex').fill('28.1');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('option', { name: 'PP' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('cc');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.locator('tr:nth-child(4) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(4) > td:nth-child(7) > .flex').fill('78');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByPlaceholder('Search cost heading...').fill('des');
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Shipment' }).nth(2).click();
  await page.getByRole('option', { name: 'Shipment' }).click();
  await page.locator('tr:nth-child(5) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(5) > td:nth-child(7) > .flex').fill('82');
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.locator('tr:nth-child(6) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(6) > td:nth-child(7) > .flex').fill('50');
  await page.getByRole('option', { name: 'PP' }).click();
  await page.getByRole('option', { name: 'PP' }).click();
  await page.locator('tr:nth-child(6) > td:nth-child(18) > .inline-flex').click();
  await page.getByRole('button', { name: 'Add Revenue Charge' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Cost Heading' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.locator('tr:nth-child(6) > td:nth-child(7) > .flex').click();
  await page.locator('tr:nth-child(6) > td:nth-child(7) > .flex').fill('50');
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('option', { name: 'GST not Applicable' }).click();
  await page.getByRole('option', { name: 'PP' }).click();
  await page.getByRole('button', { name: 'Create MBL' }).click();
  await expect(page.getByText('Consol NSACS1226056 created')).toBeVisible();
  await page.getByRole('button', { name: 'NSACS1226056 Direct Master' }).click();
  await page.getByRole('tab', { name: 'Invoice' }).click();
  await page.getByRole('button', { name: 'Create Invoice' }).click();
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('.flex.flex-col.gap-2')).toBeVisible();
  await page.getByRole('button', { name: 'Create Invoice' }).click();
  await page.getByRole('button', { name: 'Save Invoice' }).click();
  await page.getByRole('button', { name: 'Create Debit Note' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Booking Party (EDI)' }).click();
  await page.getByRole('dialog', { name: 'Debit Note Preview' }).click();
  await page.getByRole('combobox').filter({ hasText: 'DOKONALY CARGO MANAGEMENT' }).click();
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await page.getByRole('button', { name: 'Save Debit Note' }).click();
  await expect(page.locator('.flex.flex-col.gap-2').first()).toBeVisible();
});