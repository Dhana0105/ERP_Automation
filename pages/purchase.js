import { expect } from '@playwright/test';
import BasePage from './base.js';
import { purchaseLocators as P } from '../pageobject/purchase_page.js';
import { commonLocators as C } from '../pageobject/common_page.js';

class Purchase extends BasePage {
  constructor(page) {
    super(page);
    this.invoiceNumber = null;
  }

//-----------Navigation---------------
  async navigateToPurchases() {
    await this.waitAndClick(P.purchasesLink);
    await expect(this.page.getByRole('button', { name: 'Create Purchase Invoice' })).toBeVisible();
  }

  async openCreatePurchaseInvoice() {
    await this.waitAndClick(P.createPurchaseInvoiceBtn);
    await expect(this.page.locator(P.purchaseInvoiceForm)).toBeVisible();
  }
//-----------Vendor / Source---------------
  async selectVendor(vendorName) {
    await this.page.locator(P.vendorCombobox).click();
    const option = this.page.getByRole('option', { name: new RegExp(vendorName, 'i') });
    await expect(option).toBeVisible();
    await option.click();
  }

  async selectSource(mblNumber) {
    await this.page.locator(P.sourceCombobox).click();
    await this.page.locator(P.sourceSearchInput).fill(mblNumber);
    await this.page.getByRole('listbox', { name: 'Suggestions' }).click();
  }

  async verifyReferenceBlock(expectedText, mblNumber) {
    const text = expectedText.replace('{{MBL}}', mblNumber);
    await expect(this.page.locator(P.purchaseInvoiceForm)).toContainText(text);
  }

  async verifyCurrency(currency) {
    await expect(this.page.locator(P.purchaseInvoiceForm)).toContainText(currency);
  }
//-----------Invoice number---------------
  async fillInvoiceNumber(invoiceNumber) {
    this.invoiceNumber = invoiceNumber;
    const input = this.page.getByRole('textbox', { name: 'Invoice number *' });
    await input.click();
    await input.fill(invoiceNumber);
  }
//-----------Cost line table---------------
  async addCostLine(index, charge) {
    const rows = this.page.locator(P.costLineRows);

    if (index > 0) {
      await this.page.getByRole('button', { name: 'Add Cost Line' }).click();
    }
    await expect(rows).toHaveCount(index + 1);
    const row = rows.nth(index);

    // Column 0 — "Add Under"
    await row.locator('td').nth(0).getByRole('combobox').click();
    await this.page.getByRole('option', { name: charge.addUnder, exact: true }).click();

    // Column 1 — Cost Heading (searchable)
    await row.locator('td').nth(1).getByRole('combobox').click();
    await this.page.locator(P.costHeadingSearch).fill(charge.search);
    const headingOption = this.page.getByRole('option', { name: charge.heading }).first();
    await expect(headingOption).toBeVisible();
    await headingOption.click();

    // Column 3 — Unit
    await row.locator('td').nth(3).getByRole('combobox').click();
    await this.page.getByRole('option', { name: charge.unit, exact: true }).click();

    // Column 4 — Quantity
    const quantity = row.locator('td').nth(4).getByRole('spinbutton');
    await quantity.fill(charge.qty);
    await expect.soft(quantity).toHaveValue(charge.qty);

    // Column 7 — Amount
    await row.locator('td').nth(7).getByRole('spinbutton').fill(String(charge.amount));

    // Column 9 — Tax mode
    await row.locator('td').nth(9).getByRole('combobox').click();
    await this.page.getByRole('option', { name: charge.taxMode, exact: true }).click();
  }

  async addCostLines(costLines) {
    for (let i = 0; i < costLines.length; i++) {
      await this.addCostLine(i, costLines[i]);
    }
  }
  async verifyTotalsBeforeTds(expectedText) {
    await expect(this.page.locator(P.totalsContainer)).toBeVisible();
    await expect(this.page.locator(P.purchaseInvoiceForm)).toContainText(expectedText);
  }

  async toggleTds() {
    await this.page.getByRole('checkbox', { name: 'TDS' }).click();
  }

  async verifyTotalsAfterTds(expectedText) {
    await expect(this.page.locator(P.purchaseInvoiceForm)).toContainText(expectedText);
  }
//-----------Attachment---------------
  async uploadInvoiceAttachment(filePath) {
    await this.page.getByRole('button', { name: 'Invoice Attachment' }).click();
    await this.page.locator(P.fileInput).setInputFiles(filePath);
  }

  async verifyAttachmentBlock(expectedText, fileName) {
    const text = expectedText.replace('{{FILE}}', fileName);
    await expect(this.page.locator(P.purchaseInvoiceForm)).toContainText(text);
  }


  async submitInvoice() {
    await this.page.getByRole('button', { name: 'Create Purchase Invoice' }).click();
  }


  async searchInvoice(invoiceNumber) {
    await this.navigateToPurchases();
    const search = this.page.getByRole('textbox', { name: 'Search by invoice number' });
    await search.click();
    await search.fill(invoiceNumber.toLowerCase());
  }

  async openInvoiceRow(invoiceNo, vendorName) {
    await this.page.getByRole('row', { name: `${invoiceNo} ${vendorName}` }).click();
  }

  async editAndSaveInvoice() {
    await this.page.getByRole('button', { name: 'Edit' }).click();
    await this.page.getByRole('button', { name: 'Save Changes' }).click();
  }


  async openMblFromSearch(mblNumber) {
    await this.waitAndClick(P.mblLink);
    await this.page.getByRole('textbox', { name: 'Search shipment, consol, MBL' }).click();
    await this.page.getByRole('textbox', { name: 'Search shipment, consol, MBL' }).fill(mblNumber);
    await this.page.getByRole('option', { name: new RegExp(mblNumber) }).click();
    await expect(this.page.getByRole('tabpanel', { name: 'Buy / Cost (6)' })).toBeVisible();
  }

  async verifyMblCommercial(expectedText) {
    await expect(this.page.locator(P.mblForm)).toContainText(expectedText);
  }

  async verifyMblVendorActualBlock(expectedText) {
    const text = expectedText.replace(/\{\{INVOICE\}\}/g, this.invoiceNumber);
    await expect(this.page.getByRole('tabpanel', { name: 'Buy / Cost (6)' })).toContainText(text);
  }
}

export default Purchase;