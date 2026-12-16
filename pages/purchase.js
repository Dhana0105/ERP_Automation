import { expect } from '@playwright/test';
import { resolve } from 'node:path';
import BasePage from './base.js';
import data from '../data/purchase.json';
import { purchaseLocators as P } from '../pageobject/purchase_page.js';
import { commonLocators as C } from '../pageobject/common_page.js';
import { mblLocators as M } from '../pageobject/mbl_page.js';
import { hblLocator as H } from '../pageobject/hbl_page.js';
import { hblInvoiceLocators as HI } from '../pageobject/hblinvoice_page.js';

class Purchase extends BasePage {
  constructor(page) {
    super(page)
    this.mblNumber = ''
    this.hblNumber = ''
    this.invoiceNumber = ''
  }

  async addMblCostLine(index, charge) {
    const rows = this.page.locator(P.mblCostRows);
    await this.page.locator(P.addMblCostChargeBtn).click();
    await expect(rows).toHaveCount(index + 1);
    const row = rows.nth(index)

    await row.locator(P.tableCell(0)).locator(P.combobox).click();
    await this.page.locator(P.costHeadingSearch).fill(charge.search);
    await this.page.locator(P.firstOption).filter({ hasText: charge.heading }).first().click()
    await row.locator(P.tableCell(2)).locator(P.combobox).click();
    await this.page.locator(P.option(charge.unit)).click()
    await row.locator(P.tableCell(4)).locator(P.combobox).click();
    await this.page.locator(P.option(charge.currency)).click()
    await row.locator(P.tableCell(5)).locator(P.spinbutton).fill(charge.exchangeRate)
    await row.locator(P.tableCell(6)).locator(P.spinbutton).fill(charge.amount)
    await row.locator(P.tableCell(8)).locator(P.combobox).click();
    await this.page.locator(P.option(data.gst)).click()
  }

  async createMblWithCosts() {
    await this.page.locator(P.mblLink).click();
    await this.page.locator(P.createMblBtn).click()
    await this.page.waitForURL(data.routes.mblCreate);
    await this.selectOption(M.consoleType, data.mbl.shipmentType)
    await this.selectOption(M.consoleMode, data.mbl.direction)
    await this.selectOption(M.consolOperator, data.mbl.masterType)
    await this.selectOption(M.carrier, data.mbl.carrier)
    await this.selectOption(C.polCombobox, data.mbl.pol)
    await this.selectOption(C.podCombobox, data.mbl.pod)
    await this.page.locator(P.vesselNameInput).fill(data.mbl.vessel)
    await this.page.locator(P.voyageInput).fill(data.mbl.voyage)
    await this.page.locator(P.pickDateBtn).first().click()
    for (let month = 0; month < data.mbl.etd.nextMonth; month++) {
      await this.page.locator(P.nextMonthBtn).click();
    }
    await this.page.locator(P.gridCell(data.mbl.etd.day)).click()
    await this.page.locator(P.pickDateBtn).first().click()
    for (let month = 0; month < data.mbl.eta.nextMonth; month++) {
      await this.page.locator(P.nextMonthBtn).click()
    }
    await this.page.locator(P.gridCell(data.mbl.eta.day)).click()
    await this.selectOption(M.containerType, data.mbl.containerType)

    for (const [index, charge] of data.mblCosts.entries()) {
      await this.addMblCostLine(index, charge)
    }
    await expect.soft(this.page.locator(P.totalsGroup)).toContainText(data.expected.mblGrandTotal)
    await expect.soft(this.page.locator(P.form)).toContainText(data.expected.mblTotals)
    await this.page.locator(P.createMblBtn).click()

    const createdNotice = this.page.getByText(
      new RegExp(`Consol ${data.mbl.numberPrefix}\\d+ created`)).last();
    await expect(createdNotice).toBeVisible()
    const noticeText = await createdNotice.textContent()
    const number = noticeText?.match(new RegExp(`${data.mbl.numberPrefix}\\d+`))?.[0]
    if (!number) throw new Error(`Created MBL number was not found in notification: "${noticeText}"`);
    this.mblNumber = number
    return number
  }

  async addHblRevenueCharges() {
    for (const [index, charge] of data.hblRevenueCharges.entries()) {
      await this.page.locator(P.addRevenueChargeBtn).click()
      const row = this.page.locator(HI.activeTabRows).nth(index)
      await row.locator(P.tableCell(0)).locator(P.combobox).click()
      await this.page.locator(C.costHeadingSearch).fill(charge.heading)
      await this.page.locator(C.costHeadingOption(charge.heading)).click()
      await row.locator(P.tableCell(2)).locator(P.combobox).click()
      await this.page.locator(P.option(charge.unit)).click()
      await row.locator(P.tableCell(4)).locator(P.combobox).click()
      await this.page.locator(P.option(charge.currency)).click()
      await row.locator(P.tableCell(5)).locator(P.spinbutton).fill(charge.exchangeRate)
      await row.locator(P.tableCell(6)).locator(P.spinbutton).fill(charge.amount)
      await row.locator(P.tableCell(8)).locator(P.combobox).click()
      await this.page.locator(P.option(data.gst)).click()
      await row.locator(P.tableCell(16)).locator(P.combobox).click()
      await this.page.locator(P.option(charge['pp/cc'])).click()
      const expectedQty = charge.unit === 'CBM' ? Number(charge.qty).toFixed(3) : charge.qty
      await expect.soft(row.locator(P.tableCell(3)).locator(P.tableInput)).toHaveValue(expectedQty)
    }
  }

  async createHblAndAttachToMbl(mblNumber) {
    this.mblNumber = mblNumber
    await this.page.locator(P.hblLink).click()
    await this.page.waitForURL(data.routes.hblList)
    await this.page.locator(P.hblNewButton).click()
    const lclButton = this.page.locator(H.lclTypeBtn)
    await expect(lclButton).toBeVisible()
    await lclButton.click()
    await this.selectOption(H.shipmentMode, data.hbl.mode)
    await this.selectOption(H.incoterm, data.hbl.incoterm)
    await this.selectOption(H.movementType, data.hbl.movement)
    await this.selectOption(H.freight, data.hbl.freightTerm)
    await this.page.locator(P.radio(data.hbl.blType)).click()
    await this.page.locator(P.bookingPartyCombobox).click()
    await this.page.locator(P.firstOption).first().click()
    await this.page.locator(P.receivingPartyCombobox).click()
    await this.page.locator(P.firstOption).first().click()
    await this.selectOption(H.salesPerson, data.hbl.salesperson)
    await this.selectOption(C.polCombobox, data.mbl.pol)
    await this.selectOption(C.podCombobox, data.mbl.pod)
    await this.selectOption(H.packageType, data.hbl.packageType)
    await this.page.locator(P.commodityInput).fill(data.hbl.commodity)
    await this.page.locator(P.hsCodeInput).fill(data.hbl.hsCode)
    await this.page.locator(P.lengthInput).fill(data.hbl.length)
    await this.page.locator(P.breadthInput).fill(data.hbl.breadth)
    await this.page.locator(P.heightInput).fill(data.hbl.height)
    await this.page.locator(P.weightPerPackageInput).fill(data.hbl.weightPerPackage)
    await this.page.locator(P.packagesInput).fill(data.hbl.packages)
    await expect.soft(this.page.locator(P.form)).toContainText(data.expected.hblCbms)
    await this.page.locator(HI.sellTab).click()
    await this.addHblRevenueCharges()
    await expect.soft(this.page.locator(P.totalsGroup)).toContainText(data.expected.hblRevenueTotal)
    await expect.soft(this.page.locator(P.form)).toContainText(data.expected.hblShipment)
    await this.page.locator(P.saveShipmentBtn).click()
    const notice = this.page.locator(H.hblNotification).first()
    await expect(notice).toBeVisible()
    const noticeText = await notice.textContent()
    const hblNumber = noticeText?.match(HI.hblNumberRegex)?.[0]
    if (!hblNumber) throw new Error(`Created HBL number was not found in notification: "${noticeText}"`);
    this.hblNumber = hblNumber
    await this.page.locator(P.mblLink).click()
    const mblCard = this.page.getByRole('button', { name: mblNumber, exact: false })
    await expect(mblCard).toBeVisible()
    await mblCard.click()
    await this.page.locator(P.mblHeading(mblNumber)).click();
    await this.page.locator(P.editBtn).click()
    await this.page.locator(P.updateMblBtn).click();
    await this.page.locator(P.firstListItem).click();

    await this.page.locator(H.hblLink).click();
    await this.page.reload();
    const confirmedHbl = this.page.locator(HI.confirmedHblRow(hblNumber));
    await expect(confirmedHbl).toBeVisible();
    await confirmedHbl.click();
    await this.page.waitForURL(HI.shipmentUrlRegex);
    await this.page.locator(P.editBtn).click();
    await this.page.locator(H.attachToMasterBtn).click();
    await this.page.locator(H.mblSearchInput).fill(mblNumber);
    const mblOption = this.page.locator(H.numberText(mblNumber));
    await expect(mblOption).toBeVisible();
    await mblOption.click();
    await this.page.locator(H.updateShipmentBtn).click();
    await expect.soft(this.page.locator(P.form)).toContainText(data.expected.linkedTotals);
    return hblNumber;
  }

  async navigateToMbl(mblNumber) {
    const [sourcePage] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.page.locator(P.openSourceBtn).click()
    ]);
    await sourcePage.waitForLoadState('domcontentloaded');
    this.page = sourcePage;
    await expect(this.page.locator(P.mblHeading(mblNumber))).toBeVisible();
    await expect(this.page.locator(P.mblBuyCostTab(data.mbl.buyCostCount))).toBeVisible();
  }

  async addPurchaseCostLine(index, charge) {
    const rows = this.page.locator(P.costLineRows);
    if (index > 0) await this.page.locator(P.addCostLineBtn).click();
    await expect(rows).toHaveCount(index + 1);
    const row = rows.nth(index)

    await row.locator(P.tableCell(0)).locator(P.combobox).click();
    await this.page.locator(P.option(charge.addUnder)).click();
    await row.locator(P.tableCell(1)).locator(P.combobox).click();
    await this.page.locator(P.costHeadingSearch).fill(charge.search);
    const heading = this.page.locator(P.firstOption).filter({ hasText: charge.heading }).first();
    await expect(heading).toBeVisible();
    await heading.click();
    await row.locator(P.tableCell(3)).locator(P.combobox).click();
    await this.page.locator(P.option(charge.unit)).click();
    const quantity = row.locator(P.tableCell(4)).locator(P.spinbutton);
    await quantity.fill(charge.qty);
    await expect.soft(quantity).toHaveValue(charge.qty);
    await row.locator(P.tableCell(7)).locator(P.spinbutton).fill(String(charge.amount));
    await row.locator(P.tableCell(9)).locator(P.combobox).click();
    await this.page.locator(P.option(charge.taxMode)).click();
  }

  async createPurchaseInvoice(mblNumber, invoiceNumber) {
    this.invoiceNumber = invoiceNumber;
    await this.page.locator(P.purchasesLink).click();
    await this.page.locator(P.createPurchaseInvoiceBtn).click();
    await this.page.locator(P.vendorCombobox).click();
    const vendor = this.page.locator(P.firstOption).filter({
      hasText: new RegExp(data.purchaseInvoice.vendorRegex, 'i')
    }).first();
    await expect(vendor).toBeVisible();
    await vendor.click();
    await this.page.locator(P.sourceCombobox).click();
    await this.page.locator(P.sourceSearchInput).fill(mblNumber);
    await this.page.locator(P.suggestionsListbox).click();
    await expect.soft(this.page.locator(P.purchaseInvoiceForm)).toContainText(
      data.expected.referenceBlock.replace('{{MBL}}', mblNumber)
    )
    await expect.soft(this.page.locator(P.purchaseInvoiceForm)).toContainText(data.expected.currencyText);
    await this.page.locator(P.invoiceNumberInput).fill(invoiceNumber);

    for (const [index, charge] of data.costLines.entries()) {
      await this.addPurchaseCostLine(index, charge);
    }
    await expect(this.page.locator(P.totalsContainer)).toBeVisible();
    await expect.soft(this.page.locator(P.purchaseInvoiceForm)).toContainText(data.expected.totalsBeforeTds);
    await this.page.locator(P.tdsCheckbox).click();
    await expect.soft(this.page.locator(P.purchaseInvoiceForm)).toContainText(data.expected.totalsAfterTds);

    // await this.page.locator(P.invoiceAttachmentBtn).click();
    // const attachmentPath = resolve(
    //   process.cwd(),
    //   data.purchaseInvoice.attachmentDirectory,
    //   data.purchaseInvoice.attachmentFile
    // )
    // await this.page.locator(P.fileInput).setInputFiles(attachmentPath);
    // await expect.soft(this.page.locator(P.purchaseInvoiceForm)).toContainText(
    //   data.expected.attachmentBlock.replace('{{FILE}}', data.purchaseInvoice.attachmentFile)
    // )
    await this.page.locator(P.fileInput).setInputFiles(resolve(
    process.cwd(),
    data.purchaseInvoice.attachmentDirectory,
    data.purchaseInvoice.attachmentFile
  )
);

await expect.soft(this.page.locator(P.purchaseInvoiceForm)).toContainText(
  data.expected.attachmentBlock.replace(
    '{{FILE}}',
    data.purchaseInvoice.attachmentFile
  )
)
    await this.page.locator(P.createPurchaseInvoiceBtn).click();
  }

  async verifyMblPurchaseAndHbl(mblNumber, hblNumber) {
    await this.navigateToMbl(mblNumber);
    const costTab = this.page.locator(P.mblBuyCostTab(data.mbl.buyCostCount));
    await expect.soft(costTab).toContainText(
      data.expected.mblVendorActualBlock
        .replace(/\{\{INVOICE\}\}/g, this.invoiceNumber)
        .replaceAll(data.purchaseInvoice.vendorRegex, data.purchaseInvoice.vendor)
    )
    await expect.soft(this.page.locator(P.form)).toContainText(data.expected.mblCommercialAfterPurchase);
    await expect.soft(this.page.locator(P.form)).toContainText(data.expected.mblGrandTotalAfterPurchase);
    await expect.soft(this.page.locator(P.form)).toContainText(data.expected.linkedHblCommercial.replace('{{HBL}}', hblNumber));
    await this.page.locator(P.hblButton(hblNumber)).click();
    const hblCostTab = this.page.locator(P.mblBuyCostTab(data.mbl.buyCostCount));
    await expect.soft(hblCostTab.locator(P.totalsGroup)).toContainText(data.expected.hblBuyEstimateBlock);
    await expect.soft(this.page.locator(P.form)).toContainText(data.expected.hblUnaffectedCostBlock);
  }

  // async editAndSaveInvoice(invoiceNumber) {
  //   await this.page.locator(P.purchasesLink).click();
  //   const search = this.page.locator(P.searchInvoiceInput);
  //   await search.fill(invoiceNumber.toLowerCase());
  //   await this.page.locator(P.row(`${invoiceNumber} ${data.purchaseInvoice.vendor}`)).click();
  //   await this.page.locator(P.editBtn).click();
  //   await this.page.locator(P.saveChangesBtn).click();
  // }

  async editAndSaveInvoice(invoiceNumber) {
    await this.page.getByRole('link', { name: 'Purchases' }).click();
    const search = this.page.getByRole('textbox', { name: 'Search by invoice number' });
    await search.fill(invoiceNumber.toLowerCase());
    await this.page.getByRole('row', {name: `${invoiceNumber} ${data.purchaseInvoice.vendor}`
    }).click();
    await this.page.getByRole('button', { name: 'Edit' }).click();
    await this.page.getByRole('button', { name: 'Save Changes' }).click();
  }

}

export default Purchase;