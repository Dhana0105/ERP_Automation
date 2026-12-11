import { test, expect } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import Mbl from '../pages/mbl.js';
import MblInvoice from '../pages/mblinvoice.js';
import Hbl from '../pages/hbl.js';
import HblInvoice from '../pages/hblinvoice.js';
import { mblLocators as M } from '../pageobject/mbl_page.js';
import { commonLocators as C } from '../pageobject/common_page.js';
import { hblLocator as H } from '../pageobject/hbl_page.js';
import { hblInvoiceLocators as HI } from '../pageobject/hblinvoice_page.js';

const PURCHASE_INVOICE_NUMBER = `Invoice:${Date.now()}`;

const PURCHASE_MBL_COSTS = [
  { heading: 'Origin Handling', search: 'origin Handling', unit: 'Container', currency: 'INR', exchangeRate: '1', amount: '45000' },
  { heading: 'Origin DOC Fee', search: 'origin', unit: 'Shipment', currency: 'INR', exchangeRate: '1', amount: '1246' },
  { heading: 'Ocean Freight', search: 'ocea', unit: 'Container', currency: 'USD', exchangeRate: '1', amount: '5100' },
  { heading: 'DDC', search: 'ddc', unit: 'Container', currency: 'USD', exchangeRate: '1', amount: '1265' },
  { heading: 'Destination Handling', search: 'destin', unit: 'Container', currency: 'USD', exchangeRate: '1', amount: '1400' },
  { heading: 'DCFS Doc Charge', search: 'dcf', unit: 'Shipment', currency: 'USD', exchangeRate: '1', amount: '20' },
];

const PURCHASE_HBL_REVENUE_CHARGES = [
  { heading: 'Origin Handling', unit: 'CBM', qty: '10', currency: 'USD', exchangeRate: '92.81', amount: '260', 'pp/cc': 'PP' },
  { heading: 'Origin DOC Fee', unit: 'Shipment',qty:'1', currency: 'USD', exchangeRate: '92.81', amount: '15', 'pp/cc': 'PP' },
  { heading: 'DDC', unit: 'CBM',qty:'10', currency: 'USD', exchangeRate: '92.81', amount: '28.1', 'pp/cc': 'PP' },
  { heading: 'Booking Fee', unit: 'Shipment',qty:'1', currency: 'USD', exchangeRate: '92.81', amount: '25', 'pp/cc': 'CC' },
  { heading: 'Destination Handling', unit: 'CBM',qty:'10', currency: 'USD', exchangeRate: '92.81', amount: '364', 'pp/cc': 'CC' },
  { heading: 'Ocean Freight', unit: 'Shipment',qty:'1', currency: 'USD', exchangeRate: '92.81', amount: '113', 'pp/cc': 'CC' },
  { heading: 'AMS', unit: 'BL',qty:'1', currency: 'USD', exchangeRate: '92.81', amount: '25', 'pp/cc': 'CC' },
];

const PURCHASE_INVOICE_COST_LINES = [
  { addUnder: 'Origin Handling', search: 'origin Handling', heading: 'Origin Handling', unit: 'CBM', qty: '10', amount: 160, taxMode: 'GST not Applicable' },
  { addUnder: 'Origin DOC Fee', search: 'origin DOC Fee', heading: 'Origin DOC Fee', unit: 'Shipment', qty: '1', amount: 80, taxMode: 'GST not Applicable' },
  { addUnder: 'Ocean Freight', search: 'ocean Freight', heading: 'Ocean Freight', unit: 'CBM', qty: '10', amount: 120, taxMode: 'GST not Applicable' },
  { addUnder: 'Destination Handling', search: 'destination Handling', heading: 'Destination Handling', unit: 'CBM', qty: '10', amount: 180, taxMode: 'GST not Applicable' },
  { addUnder: 'DDC', search: 'ddc', heading: 'DDC', unit: 'Shipment', qty: '1', amount: 60, taxMode: 'GST not Applicable' },
  { addUnder: 'Direct', search: 'trucking Cost', heading: 'Trucking Cost', unit: 'Shipment', qty: '1', amount: 130, taxMode: 'CGST + SGST 5%' },
  { addUnder: 'Direct', search: 'ows', heading: 'OWS', unit: 'CBM', qty: '10', amount: 20, taxMode: 'GST not Applicable' },
];

async function verifyHblRevenueQuantities(page) {
  for (const [index, charge] of PURCHASE_HBL_REVENUE_CHARGES.entries()) {
    const quantity = page.locator(HI.activeTabRows).nth(index).locator('td').nth(3).locator('input');
    const expectedQuantity = charge.unit === 'CBM'
      ? Number(charge.qty).toFixed(3)
      : String(charge.qty);
    await expect.soft(quantity).toHaveValue(expectedQuantity);
  }
}

async function addPurchaseInvoiceCostLine(page, index, charge) {
  const rows = page.locator('#purchase-invoice-form table tbody tr');
  if (index > 0) {
    await page.getByRole('button', { name: 'Add Cost Line' }).click();
  }
  await expect(rows).toHaveCount(index + 1);
  const row = rows.nth(index);

  await row.locator('td').nth(0).getByRole('combobox').click();
  await page.getByRole('option', { name: charge.addUnder, exact: true }).click();

  await row.locator('td').nth(1).getByRole('combobox').click();
  await page.getByPlaceholder('Search cost heading...').fill(charge.search);
  const headingOption = page.getByRole('option', { name: charge.heading }).first();
  await expect(headingOption).toBeVisible();
  await headingOption.click();

  await row.locator('td').nth(3).getByRole('combobox').click();
  await page.getByRole('option', { name: charge.unit, exact: true }).click();
  const quantity = row.locator('td').nth(4).getByRole('spinbutton');
  await quantity.fill(charge.qty);
  await expect.soft(quantity).toHaveValue(charge.qty);

  await row.locator('td').nth(7).getByRole('spinbutton').fill(String(charge.amount));
  await row.locator('td').nth(9).getByRole('combobox').click();
  await page.getByRole('option', { name: charge.taxMode, exact: true }).click();
}

async function addMblCostCharge(page, index, charge) {
  const rows = page.locator('table').first().locator('tbody tr');

  await page.getByRole('button', { name: 'Add Cost Charge' }).click();
  await expect(rows).toHaveCount(index + 1);
  const row = rows.nth(index);

  await row.locator('td').nth(0).getByRole('combobox').click();
  await page.getByPlaceholder('Search cost heading...').fill(charge.search);
  await page.getByRole('option').filter({ hasText: charge.heading }).first().click();

  await row.locator('td').nth(2).getByRole('combobox').click();
  await page.getByRole('option', { name: charge.unit, exact: true }).click();
  await row.locator('td').nth(4).getByRole('combobox').click();
  await page.getByRole('option', { name: charge.currency, exact: true }).click();
  await row.locator('td').nth(5).getByRole('spinbutton').fill(charge.exchangeRate);
  await row.locator('td').nth(6).getByRole('spinbutton').fill(charge.amount);
  await row.locator('td').nth(8).getByRole('combobox').click();
  await page.getByRole('option', { name: 'GST not Applicable', exact: true }).click();
}

async function addHblRevenueChargesAndConfirm(page, hblInvoice) {
  await page.locator(C.saveDraftBtn).click();
  const notification = page.locator(H.hblNotification).first();
  await notification.waitFor();
  const toastText = await notification.textContent();
  const match = toastText?.match(HI.hblNumberRegex);
  if (!match) throw new Error(`HBL number not found in toast: "${toastText}"`);
  hblInvoice.hblNo = match[0];

  await page.locator(H.draftShipmentsTab).click();
  const draftRow = page.locator(HI.draftHblRow(hblInvoice.hblNo)).first();
  await expect(draftRow).toBeVisible();
  await draftRow.click();
  await page.waitForURL(HI.shipmentUrlRegex);
  await page.locator(C.editBtn).click();
  await page.locator(HI.sellTab).click();
  await hblInvoice.addCharges(
    HI.addRevenueChargeBtn,
    PURCHASE_HBL_REVENUE_CHARGES,
    HI.activeTabRows,
    'GST not Applicable'
  );
  await verifyHblRevenueQuantities(page);

  await page.getByRole('button', { name: 'Update Draft' }).click();
  await page.locator(C.editBtn).click();
  await page.locator(C.confirmBtn).click();
  await page.getByRole('button', { name: 'Confirm HBL' }).click();
  await expect(page.locator(HI.invoiceTab)).toBeVisible({ timeout: 15000 });
}

test.use({
  viewport: {
    height: 585,
    width: 1265
  }
});

test.afterEach(async ({}, testInfo) => {
  if (testInfo.errors.length === 0) return;

  const reportPath = testInfo.outputPath('assertion-failures.txt');
  const failures = testInfo.errors
    .map((error, index) => `${index + 1}. ${error.message}`)
    .join('\n\n');
  await writeFile(reportPath, failures, 'utf8');
  await testInfo.attach('assertion-failures.txt', {
    path: reportPath,
    contentType: 'text/plain',
  });
});

test('test', async ({ page }) => {
  await page.goto('http://erp.ams.ai/login');
  await page.getByRole('textbox', { name: 'Email address' }).click();
  await page.getByRole('textbox', { name: 'Email address' }).fill('admin@system.com');
  await page.getByRole('textbox', { name: '••••••••••' }).click();
  await page.getByRole('textbox', { name: '••••••••••' }).fill('Admin@123');
  await page.getByRole('button', { name: 'Sign In' }).click();
  if (process.env.CHECK_MBL_HBL_ONLY === '1') {
    const mbl = new Mbl(page);
    const mblInvoice = new MblInvoice(page);
    const hbl = new Hbl(page);
    const hblInvoice = new HblInvoice(page);

    await mbl.createMblDraft();
    await mbl.openDraftMbl();
    await mblInvoice.addCharges(M.addCostChargeBtn, PURCHASE_MBL_COSTS);
    await expect.soft(page.getByRole('group')).toContainText('Grand totalExcl GST: ₹54,031.00Incl GST: ₹54,031.00');
    await mblInvoice.confirmMbl();

    hblInvoice.mblNo = mbl.mblNo;
    await hbl.createHbl();
    await page.getByRole('radio', { name: 'Our BL' }).click();
    await addHblRevenueChargesAndConfirm(page, hblInvoice);
    await hblInvoice.attachHblToMbl();
    await expect.soft(page.locator('form')).toContainText(mbl.mblNo);
    return;
  }

  await page.getByRole('link', { name: 'MBL' }).click();
  await page.getByRole('button', { name: 'Create MBL' }).click();
  await page.waitForURL('**/consol/new');
  await page.getByRole('combobox').nth(0).click();
  await page.getByRole('option', { name: 'LCL Consol', exact: true }).click();
  await page.getByRole('combobox').nth(1).click();
  await page.getByRole('option', { name: 'Export', exact: true }).click();
  await page.getByRole('combobox').nth(2).click();
  await page.getByRole('option', { name: 'AllMasters', exact: true }).click();
  await page.getByRole('combobox').filter({ hasText: 'Select carrier' }).click();
  await page.getByRole('option', { name: 'Evergreen', exact: true }).click();
  await page.getByRole('combobox').filter({ hasText: 'Search POL...' }).click();
  await page.getByRole('option', { name: 'INNSA - Nhava Sheva', exact: true }).click();
  await page.getByRole('combobox').filter({ hasText: 'Search POD...' }).click();
  await page.getByRole('option', { name: 'USNYC - New York', exact: true }).click();
  await page.getByRole('textbox', { name: 'Enter vessel name' }).click();
  await page.getByRole('textbox', { name: 'Enter vessel name' }).fill('purchase vessel');
  await page.getByRole('textbox', { name: 'Voyage no.' }).click();
  await page.getByRole('textbox', { name: 'Voyage no.' }).fill('purchase voyage');
  await page.getByRole('button', { name: 'Pick a date' }).first().click();
  await page.getByRole('button', { name: 'Go to next month' }).click();
  await page.getByRole('gridcell', { name: '14' }).click();
  await page.getByRole('button', { name: 'Pick a date' }).first().click();
  await page.getByRole('button', { name: 'Go to next month' }).click();
  await page.getByRole('button', { name: 'Go to next month' }).click();
  await page.getByRole('gridcell', { name: '14' }).click();
  await page.getByRole('combobox').nth(9).click();
  await page.getByRole('option', { name: '40GP', exact: true }).click();
  for (const [index, charge] of PURCHASE_MBL_COSTS.entries()) {
    await addMblCostCharge(page, index, charge);
  }
  await expect.soft(page.getByRole('group')).toContainText('Excl GST: ₹54,031.00');
  await expect.soft(page.getByRole('group')).toContainText('Incl GST: ₹54,031.00');
  await expect.soft(page.locator('form')).toContainText('Total Buy (Cost)Excl: ₹54,031.00Incl: ₹54,031.00');
  await expect.soft(page.locator('form')).toContainText('Total Sell (Revenue)Excl: ₹0.00Incl: ₹0.00');
  await expect.soft(page.locator('form')).toContainText('Profit / MarginExcl: -₹54,031.00Incl: -₹54,031.00');
  await page.getByRole('button', { name: 'Create MBL' }).click();
  const mblCreatedNotice = page.getByText(/Consol NSACS\d+ created/).last();
  await expect(mblCreatedNotice).toBeVisible();
  const mblNumber = (await mblCreatedNotice.textContent())?.match(/NSACS\d+/)?.[0];
  if (!mblNumber) throw new Error('Created MBL number was not found in the success notification.');
  if (process.env.STOP_AFTER_HBL_LINK === '1') {
    const hbl = new Hbl(page);
    const hblInvoice = new HblInvoice(page);
    hblInvoice.mblNo = mblNumber;

    await hbl.createHbl();
    await page.getByRole('radio', { name: 'Our BL' }).click();
    await addHblRevenueChargesAndConfirm(page, hblInvoice);
    await hblInvoice.attachHblToMbl();
    await expect.soft(page.locator('form')).toContainText(mblNumber);
    return;
  }

  await page.getByRole('link', { name: 'HBL' }).click();
  await page.waitForURL('**/shipments');
  await expect(page.getByRole('button', { name: 'New HBL' })).toBeVisible();
  await page.getByRole('button', { name: 'New HBL' }).click();
  await page.getByRole('button', { name: 'LCL – Less than Container' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Sea Export' }).click();
  await page.getByRole('option', { name: 'Sea Export', exact: true }).click();
  await page.getByRole('combobox').filter({ hasText: 'Select incoterm' }).click();
  await page.getByRole('option', { name: 'FOB', exact: true }).click();
  await page.getByRole('combobox').filter({ hasText: 'Select movement' }).click();
  await page.getByRole('option', { name: 'Port to Port', exact: true }).click();
  await page.getByRole('combobox').filter({ hasText: 'Select freight term' }).click();
  await page.getByRole('option', { name: 'Prepaid (PP)', exact: true }).click();
  await page.getByRole('radio', { name: 'Our BL' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Search booking party...' }).click();
  await page.getByRole('option').first().click();
  await page.getByRole('combobox').filter({ hasText: 'Search receiving party...' }).click();
  await page.getByRole('option').first().click();
  await page.getByRole('combobox').filter({ hasText: 'Select sales person' }).click();
  await page.getByRole('option', { name: 'Bharani kumaR', exact: true }).click();
  await page.getByRole('combobox').filter({ hasText: 'Search POL...' }).click();
  await page.getByRole('option', { name: 'INNSA - Nhava Sheva', exact: true }).first().click();
  await page.getByRole('combobox').filter({ hasText: 'Search POD...' }).click();
  await page.getByRole('option', { name: 'USNYC - New York', exact: true }).first().click();
  await page.getByRole('combobox').filter({ hasText: 'Cartons' }).click();
  await page.getByRole('option', { name: 'Cartons', exact: true }).click();
  await page.getByRole('textbox', { name: 'Commodity *' }).click();
  await page.getByRole('textbox', { name: 'Commodity *' }).fill('Garments');
  await page.getByRole('textbox', { name: 'HS Code *' }).click();
  await page.getByRole('textbox', { name: 'HS Code *' }).fill('61091000');
  await page.locator('input[name="lclCargo.0.length"]').click();
  await page.locator('input[name="lclCargo.0.length"]').fill('100');
  await page.locator('input[name="lclCargo.0.length"]').press('Tab');
  await page.locator('input[name="lclCargo.0.breadth"]').fill('100');
  await page.locator('input[name="lclCargo.0.breadth"]').press('Tab');
  await page.locator('input[name="lclCargo.0.height"]').fill('100');
  await page.locator('input[name="lclCargo.0.height"]').press('Tab');
  await page.getByRole('spinbutton', { name: 'Wt/Pkg (KG) *' }).fill('10');
  await page.getByRole('spinbutton', { name: 'Wt/Pkg (KG) *' }).press('Tab');
  await page.getByRole('textbox', { name: 'No. of Pkgs *' }).fill('10');
  await page.getByRole('textbox', { name: 'No. of Pkgs *' }).press('Tab');
  await expect.soft(page.locator('form')).toContainText('Total CBM:10.000Total Gross Wt:100.000 KGChargeable Vol:10.000 CBM');
  await page.locator(HI.sellTab).click();
  await expect(page.getByRole('button', { name: 'Add Revenue Charge' })).toBeVisible();
  const hblInvoice = new HblInvoice(page);
  await hblInvoice.addCharges(
    HI.addRevenueChargeBtn,
    PURCHASE_HBL_REVENUE_CHARGES,
    HI.activeTabRows,
    'GST not Applicable'
  );
  await verifyHblRevenueQuantities(page);
  await expect.soft(page.getByRole('group')).toContainText('Excl GST: ₹621,734.19');
  await expect.soft(page.getByRole('group')).toContainText('Incl GST: ₹621,734.19');
  await expect.soft(page.locator('form')).toContainText('LCLFOBPrepaidRouteINNSA - Nhava ShevaUSNYC - New YorkCargoPackages10Total Gross Wt100.000 KGTotal Volume10.000 CBMChargeable Volume10.000 CBMDocumentsB/L TypeOur BL');
  await page.getByRole('button', { name: 'Save Shipment' }).click();
  const hblCreatedNotice = page.locator(H.hblNotification).first();
  await expect(hblCreatedNotice).toBeVisible();
  const hblNumber = (await hblCreatedNotice.textContent())?.match(HI.hblNumberRegex)?.[0];
  if (!hblNumber) throw new Error('Created HBL number was not found in the success notification.');
  // await page.getByRole('listbox').click();
  // await page.getByRole('button', { name: 'Save Shipment' }).click();
  await page.getByRole('link', { name: 'MBL' }).click();
  await page.getByRole('button', { name: `${mblNumber} LCL Consol` }).click();
  await page.getByRole('heading', { name: mblNumber }).click();
  await page.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Update MBL' }).click();
  await page.getByRole('listitem').click();
  await page.getByRole('link', { name: 'MBL' }).click();
  await page.getByRole('button', { name: `${mblNumber} LCL Consol` }).click();
  await page.getByRole('heading', { name: mblNumber }).click();
  await page.locator('body').press('ControlOrMeta+c');
  await page.locator('body').press('ControlOrMeta+c');
  await page.getByRole('link', { name: 'HBL' }).click();
  await page.getByText(hblNumber, { exact: true }).click();
  await page.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Attach to Master BL' }).click();
  await page.getByPlaceholder('Search MBL no., type, route...').fill(mblNumber);
  await page.locator(H.numberText(mblNumber)).click();
  await page.getByRole('button', { name: 'Update Shipment' }).click();
  await expect.soft(page.locator('form')).toContainText('Total Buy (Cost)Excl: ₹54,031.00Incl: ₹54,031.00');
  await expect.soft(page.locator('form')).toContainText('Total Sell (Revenue)Excl: ₹621,734.19Incl: ₹621,734.19');
  await expect.soft(page.locator('form')).toContainText('Profit / MarginExcl: ₹567,703.19Incl: ₹567,703.19');
  if (process.env.STOP_AFTER_HBL_LINK === '1') return;

  await page.getByRole('link', { name: 'MBL' }).click();
  await page.getByRole('textbox', { name: 'Search shipment, consol, MBL' }).click();
  await page.getByRole('textbox', { name: 'Search shipment, consol, MBL' }).fill(mblNumber);
  await page.getByRole('option', { name: new RegExp(mblNumber) }).click();
  await expect(page.getByRole('tabpanel', { name: 'Buy / Cost (6)' })).toBeVisible();
  await expect.soft(page.locator('form')).toContainText('Total Buy (Cost)Excl: ₹54,031.00Incl: ₹54,031.00');
  await expect.soft(page.locator('form')).toContainText('Total Sell (Revenue)Excl: ₹621,734.19Incl: ₹621,734.19');
  await expect.soft(page.locator('form')).toContainText('Profit / MarginExcl: ₹567,703.19Incl: ₹567,703.19');
  await expect.soft(page.locator('form')).toContainText(`Linked HBL commercial (read-only)Shipment NoPOLPODBooking partyBuySellProfit${hblNumber}INNSAUSNYCabc logistics₹54,031.00₹621,734.19₹567,703.19`);
  await expect.soft(page.locator('form')).toContainText('ConfirmedExportSea ExportEvergreenRouteINNSA - Nhava ShevaUSNYC - New Yorkpurchase vessel/ purchase voyageETD: 2027-01-14ETA: 2027-02-14Shipments1Packages10Weight100.000 KGVolume10.000 CBMContainer LoadCBM15%Weight0%CommercialTotal Buy (Cost)Excl: ₹54,031.00Incl: ₹54,031.00Total Sell (Revenue)Excl: ₹621,734.19Incl: ₹621,734.19Profit / MarginExcl: ₹567,703.19Incl: ₹567,703.19');
  await page.getByText(`${mblNumber}View MBL details · Confirmed Delete Clone EditDetailsInvoiceHistory`).click();
  await page.getByText(`${mblNumber}View MBL details · Confirmed Delete Clone EditDetailsInvoiceHistory`).click();
  await page.getByRole('heading', { name: mblNumber }).click();
  await page.getByRole('heading', { name: mblNumber }).click();
  await page.getByRole('heading', { name: mblNumber }).dblclick();
  await page.locator('body').press('ControlOrMeta+c');
  await page.getByRole('link', { name: 'Purchases' }).click();
  await page.getByRole('button', { name: 'Create Purchase Invoice' }).click();
  await page.getByRole('combobox').filter({ hasText: 'Select vendor' }).click();
  const vendorOption = page.getByRole('option', { name: /abc us limited/i });
  await expect(vendorOption).toBeVisible();
  await vendorOption.click();
  await page.getByRole('combobox').filter({ hasText: 'Select source' }).click();
  await page.getByPlaceholder('Search sources…').fill(mblNumber);
  await page.getByRole('listbox', { name: 'Suggestions' }).click();
  await expect(page.locator('#purchase-invoice-form')).toContainText(`ReferencesOrder Number${mblNumber}Master Number—RoutePOR—POLINNSA - Nhava ShevaPODUSNYC - New YorkFinal destination—CargoContainer Number—Gross Volume10 CBMGross Weight100 KGPackages10Carrier & shippingShipping LineEvergreenVessel / Voyagepurchase vessel / purchase voyageSB No & Date—`);
  await expect(page.locator('#purchase-invoice-form')).toContainText('INR');
  await page.getByRole('textbox', { name: 'Invoice number *' }).click();
  await page.getByRole('textbox', { name: 'Invoice number *' }).fill(PURCHASE_INVOICE_NUMBER);
  await addPurchaseInvoiceCostLine(page, 0, PURCHASE_INVOICE_COST_LINES[0]);
  await addPurchaseInvoiceCostLine(page, 1, PURCHASE_INVOICE_COST_LINES[1]);
  await addPurchaseInvoiceCostLine(page, 2, PURCHASE_INVOICE_COST_LINES[2]);
  await addPurchaseInvoiceCostLine(page, 3, PURCHASE_INVOICE_COST_LINES[3]);
  await addPurchaseInvoiceCostLine(page, 4, PURCHASE_INVOICE_COST_LINES[4]);
  await addPurchaseInvoiceCostLine(page, 5, PURCHASE_INVOICE_COST_LINES[5]);
  await addPurchaseInvoiceCostLine(page, 6, PURCHASE_INVOICE_COST_LINES[6]);
  await expect(page.locator('.flex.flex-col.items-end.gap-2.text-right')).toBeVisible();
  await expect(page.locator('#purchase-invoice-form')).toContainText('TDSPayment of Contractors for Others[2%]Payment of Contractors for Others[2%]Subtotal: ₹5,070.00CGST (2.50%): ₹3.25SGST (2.50%): ₹3.25Total: ₹5,076.50');
  await page.getByRole('checkbox', { name: 'TDS' }).click();
  await expect(page.locator('#purchase-invoice-form')).toContainText('TDSPayment of Contractors for Others[2%]Payment of Contractors for Others[2%]Subtotal: ₹5,070.00CGST (2.50%): ₹3.25SGST (2.50%): ₹3.25TDS (2%): -₹101.53Total: ₹4,974.97');
  await page.getByRole('button', { name: 'Invoice Attachment' }).click();
  await page.locator('input[type="file"]').setInputFiles('ie.pdf');
  await expect(page.locator('#purchase-invoice-form')).toContainText('Invoice detailsSelect the vendor and source for this purchase invoice.1 attachmentExtract Invoice using AIie.pdfRemoveInvoice attachment is required before saving.');
  await page.getByRole('button', { name: 'Create Purchase Invoice' }).click();
  await page.getByRole('link', { name: 'MBL' }).click();
  await page.getByRole('textbox', { name: 'Search shipment, consol, MBL' }).click();
  await page.getByRole('textbox', { name: 'Search shipment, consol, MBL' }).fill(mblNumber);
  await page.getByRole('option', { name: new RegExp(mblNumber) }).click();
  await expect(page.getByRole('tabpanel', { name: 'Buy / Cost (6)' })).toBeVisible();
  await expect(page.getByRole('tabpanel', { name: 'Buy / Cost (6)' })).toContainText(`Buy estimate vs vendor actualHover any buy row to highlight the matching estimate/actual line.Cost headingInvoice #Invoice VendorEstimateActualVarianceEffective incl. GSTOrigin Handling${PURCHASE_INVOICE_NUMBER}abc us limited₹45,000.00₹1,600.00-₹43,400.00₹1,600.00Origin DOC Fee${PURCHASE_INVOICE_NUMBER}abc us limited₹1,246.00₹80.00-₹1,166.00₹80.00Ocean Freight${PURCHASE_INVOICE_NUMBER}abc us limited₹5,100.00₹1,200.00-₹3,900.00₹1,200.00DDC${PURCHASE_INVOICE_NUMBER}abc us limited₹1,265.00₹60.00-₹1,205.00₹60.00Destination Handling${PURCHASE_INVOICE_NUMBER}abc us limited₹1,400.00₹1,800.00₹400.00₹1,800.00DCFS Doc Charge——₹20.00——₹20.00Trucking Cost From place to place (actual only)${PURCHASE_INVOICE_NUMBER}abc us limited—₹130.00₹130.00₹136.50OWS (actual only)${PURCHASE_INVOICE_NUMBER}abc us limited—₹200.00₹200.00₹200.00Variance total (excl. GST)-₹48,941.00₹5,096.50Variance incl. GST-₹48,934.50`);
  await expect(page.getByRole('tabpanel', { name: 'Buy / Cost (6)' }).getByRole('group')).toContainText('EstimateBuy charges shown below are estimates until vendor actuals are reconciled.Cost HeadingDescriptionUnitQtyCurrencyEx. RateAmountTotal (Excl GST)Tax ModeCGST %CGST AmtSGST %SGST AmtIGST %IGST AmtTotal (Incl GST)Origin HandlingLocked (Vendor actual)ContainerCBMContainerBLShipmentCustomKGCWTLBS800lbs20GP20 REEFER40GP40HC40HC REEFER45GP45HCINRUSDEURGBPINRAEDCNYJPY₹GST not ApplicableGST not ApplicableCGST + SGST 5%CGST + SGST 18%IGST 5%IGST 18%Origin DOC FeeLocked (Vendor actual)ShipmentCBMContainerBLShipmentCustomKGCWTLBS800lbs20GP20 REEFER40GP40HC40HC REEFER45GP45HCINRUSDEURGBPINRAEDCNYJPY₹GST not ApplicableGST not ApplicableCGST + SGST 5%CGST + SGST 18%IGST 5%IGST 18%Ocean FreightLocked (Vendor actual)ContainerCBMContainerBLShipmentCustomKGCWTLBS800lbs20GP20 REEFER40GP40HC40HC REEFER45GP45HCUSDUSDEURGBPINRAEDCNYJPY₹GST not ApplicableGST not ApplicableCGST + SGST 5%CGST + SGST 18%IGST 5%IGST 18%DDCLocked (Vendor actual)ContainerCBMContainerBLShipmentCustomKGCWTLBS800lbs20GP20 REEFER40GP40HC40HC REEFER45GP45HCUSDUSDEURGBPINRAEDCNYJPY₹GST not ApplicableGST not ApplicableCGST + SGST 5%CGST + SGST 18%IGST 5%IGST 18%Destination HandlingLocked (Vendor actual)ContainerCBMContainerBLShipmentCustomKGCWTLBS800lbs20GP20 REEFER40GP40HC40HC REEFER45GP45HCUSDUSDEURGBPINRAEDCNYJPY₹GST not ApplicableGST not ApplicableCGST + SGST 5%CGST + SGST 18%IGST 5%IGST 18%DCFS Doc ChargeShipmentCBMContainerBLShipmentCustomKGCWTLBS800lbs20GP20 REEFER40GP40HC40HC REEFER45GP45HCUSDUSDEURGBPINRAEDCNYJPY₹GST not ApplicableGST not ApplicableCGST + SGST 5%CGST + SGST 18%IGST 5%IGST 18%Grand totalExcl GST: ₹54,031.00Incl GST: ₹54,031.00');
  await expect(page.locator('form')).toContainText('ConfirmedExportSea ExportEvergreenRouteINNSA - Nhava ShevaUSNYC - New Yorkpurchase vessel/ purchase voyageETD: 2027-01-14ETA: 2027-02-14Shipments1Packages10Weight100.000 KGVolume10.000 CBMContainer LoadCBM15%Weight0%CommercialTotal Buy (Cost)Excl: ₹5,090.00Incl: ₹5,096.50Total Sell (Revenue)Excl: ₹621,734.19Incl: ₹621,734.19Profit / MarginExcl: ₹616,644.19Incl: ₹616,637.69');
  await expect(page.locator('form')).toContainText('Total Buy (Cost)Excl: ₹5,090.00Incl: ₹5,096.50');
  await expect(page.locator('form')).toContainText('Total Sell (Revenue)Excl: ₹621,734.19Incl: ₹621,734.19');
  await expect(page.locator('form')).toContainText('Profit / MarginExcl: ₹616,644.19Incl: ₹616,637.69');
  await page.getByRole('button', { name: hblNumber }).click();
  await expect(page.getByRole('tabpanel', { name: 'Buy / Cost (6)' }).getByRole('group')).toContainText('EstimateBuy charges shown below are estimates until vendor actuals are reconciled.Cost HeadingDescriptionUnitQtyCurrencyEx. RateAmountTotal (Excl GST)Tax ModeCGST %CGST AmtSGST %SGST AmtIGST %IGST AmtTotal (Incl GST)Origin HandlingFrom MBLOrigin HandlingContainer1INR1₹45,000.00₹45,000.00NONE0₹0.000₹0.000₹0.00₹45,000.00Origin DOC FeeFrom MBLOrigin DOC FeeShipment1INR1₹1,246.00₹1,246.00NONE0₹0.000₹0.000₹0.00₹1,246.00Ocean FreightFrom MBLOcean FreightContainer1USD1$5,100.00₹5,100.00NONE0₹0.000₹0.000₹0.00₹5,100.00DDCFrom MBLDDCContainer1USD1$1,265.00₹1,265.00NONE0₹0.000₹0.000₹0.00₹1,265.00Destination HandlingFrom MBLDestination HandlingContainer1USD1$1,400.00₹1,400.00NONE0₹0.000₹0.000₹0.00₹1,400.00DCFS Doc ChargeFrom MBLDCFS Doc ChargeShipment1USD1$20.00₹20.00NONE0₹0.000₹0.000₹0.00₹20.00Grand totalExcl GST: ₹54,031.00Incl GST: ₹54,031.00');
  await expect(page.locator('form')).toContainText('Total Buy (Cost)Excl: ₹54,031.00Incl: ₹54,031.00');
  await expect(page.locator('form')).toContainText('Total Sell (Revenue)Excl: ₹621,734.19Incl: ₹621,734.19');
  await expect(page.locator('form')).toContainText('Profit / MarginExcl: ₹567,703.19Incl: ₹567,703.19');
  await page.getByRole('link', { name: 'Purchases' }).click();
  await page.getByRole('textbox', { name: 'Search by invoice number' }).click();
  await page.getByRole('textbox', { name: 'Search by invoice number' }).fill(PURCHASE_INVOICE_NUMBER.toLowerCase());
  await page.getByRole('row', { name: `${PURCHASE_INVOICE_NUMBER} abc us limited` }).click();
  await page.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Save Changes' }).click();
});