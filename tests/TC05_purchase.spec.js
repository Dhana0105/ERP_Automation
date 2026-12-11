// import { test, expect } from '../fixtures/Fixture.js';
// import { writeFile } from 'node:fs/promises';

// const PURCHASE_INVOICE_NUMBER = `Invoice:${Date.now()}`;
// const MBL_NUMBER = process.env.MBL_NUMBER || '';

// // test.use({
// //   viewport: { height: 585, width: 1265 }
// // });

// test.afterEach(async ({}, testInfo) => {
//   if (testInfo.errors.length === 0) return;
//   const reportPath = testInfo.outputPath('assertion-failures.txt');
//   const failures = testInfo.errors
//     .map((error, index) => `${index + 1}. ${error.message}`)
//     .join('\n\n');
//   await writeFile(reportPath, failures, 'utf8');
//   await testInfo.attach('assertion-failures.txt', {
//     path: reportPath,
//     contentType: 'text/plain'
//   });
// });

// test('TC_05 - Create purchase invoice against MBL and verify on MBL/HBL', async ({
//   page,
//   purchasePage,
//   purchaseTestData
// }) => {
//   test.skip(!MBL_NUMBER, 'Set MBL_NUMBER env var to run this test.');

//   /* ---------- Login ---------- */
//   await page.goto('http://erp.ams.ai/login');
//   await page.getByRole('textbox', { name: 'Email address' }).click();
//   await page.getByRole('textbox', { name: 'Email address' }).fill('admin@system.com');
//   await page.getByRole('textbox', { name: '••••••••••' }).click();
//   await page.getByRole('textbox', { name: '••••••••••' }).fill('Admin@123');
//   await page.getByRole('button', { name: 'Sign In' }).click();

//   /* ---------- Create purchase invoice ---------- */
//   await purchasePage.navigateToPurchases();
//   await purchasePage.openCreatePurchaseInvoice();
//   await purchasePage.selectVendor(purchaseTestData.purchaseInvoice.vendorRegex);
//   await purchasePage.selectSource(MBL_NUMBER);

//   await purchasePage.verifyReferenceBlock(
//     purchaseTestData.expected.referenceBlock,
//     MBL_NUMBER
//   );
//   await purchasePage.verifyCurrency(purchaseTestData.expected.currencyText);

//   await purchasePage.fillInvoiceNumber(PURCHASE_INVOICE_NUMBER);
//   await purchasePage.addCostLines(purchaseTestData.costLines);

//   await purchasePage.verifyTotalsBeforeTds(purchaseTestData.expected.totalsBeforeTds);
//   await purchasePage.toggleTds();
//   await purchasePage.verifyTotalsAfterTds(purchaseTestData.expected.totalsAfterTds);

//   await purchasePage.uploadInvoiceAttachment(
//     purchaseTestData.purchaseInvoice.attachmentFile
//   );
//   await purchasePage.verifyAttachmentBlock(
//     purchaseTestData.expected.attachmentBlock,
//     purchaseTestData.purchaseInvoice.attachmentFile
//   );

//   await purchasePage.submitInvoice();

//   /* ---------- Verify MBL reflects purchase actuals ---------- */
//   await purchasePage.openMblFromSearch(MBL_NUMBER);
//   await purchasePage.verifyMblVendorActualBlock(
//     purchaseTestData.expected.mblVendorActualBlock
//   );
//   await purchasePage.verifyMblCommercial(
//     purchaseTestData.expected.mblCommercialAfterPurchase
//   );

//   /* ---------- Verify HBL remains unaffected ---------- */
//   await page.getByRole('link', { name: 'HBL' }).click();
//   await purchasePage.verifyMblCommercial(
//     purchaseTestData.expected.hblUnaffectedCostBlock
//   );

//   /* ---------- Open invoice from list & re-save ---------- */
//   await purchasePage.searchInvoice(PURCHASE_INVOICE_NUMBER);
//   await purchasePage.openInvoiceRow(
//     PURCHASE_INVOICE_NUMBER,
//     purchaseTestData.purchaseInvoice.vendor
//   );
//   await purchasePage.editAndSaveInvoice();
// });