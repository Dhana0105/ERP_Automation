import { expect } from '@playwright/test'
import BasePage from './base.js'
import data from '../data/erp.json'
import { commonLocators as C } from '../pageobject/common_page.js'
import { hblLocator as H } from '../pageobject/hbl_page.js'
import { hblInvoiceLocators as HI } from '../pageobject/hblinvoice_page.js'

class HblInvoice extends BasePage {
  constructor(page) {
    super(page)
    this.hblNo = ''
    this.mblNo = ''
  }

  // ---------- HBL: save draft, add Sell/Revenue charges & confirm ----------
  async addRevenueChargesAndConfirm() {
    await this.waitAndClick(C.saveDraftBtn)
    const notification = this.page.locator(H.hblNotification).first()
    await notification.waitFor()
    const toastText = await notification.textContent()
    const match = toastText.match(HI.hblNumberRegex)
    if (!match) throw new Error(`HBL number not found in toast: "${toastText}"`)
    this.hblNo = match[0]

    await this.waitAndHardClick(H.draftShipmentsTab)
    const draftRow = this.page.locator(HI.draftHblRow(this.hblNo)).first()
    await expect(draftRow).toBeVisible()
    await draftRow.click()
    await this.page.waitForURL(HI.shipmentUrlRegex)

    await this.waitAndClick(C.editBtn)
    await this.waitAndClick(HI.sellTab)
    await this.addCharges(HI.addRevenueChargeBtn, data.revenueCharges, HI.activeTabRows, data.gst)

    await this.waitAndClick(H.hblupdateDraftBtn)
    await this.waitAndClick(C.editBtn)
    await this.waitAndClick(C.confirmBtn)
    await this.waitAndClick(H.confirmHblBtn)
    await expect(this.page.locator(HI.invoiceTab)).toBeVisible({ timeout: 15000 })
  }

  // ---------- HBL: attach confirmed HBL to MBL ----------
  async attachHblToMbl() {
    expect(this.mblNo, 'mblNo must be set before attaching HBL to MBL').toBeTruthy()
    expect(this.hblNo, 'hblNo must be set before attaching HBL to MBL').toBeTruthy()

    await this.waitAndClick(H.hblLink)
    await this.page.reload()
    await this.waitAndClick(HI.confirmedHblRow(this.hblNo))
    await this.page.waitForURL(HI.shipmentUrlRegex)
    await this.waitAndClick(C.editBtn)
    await this.waitAndClick(H.attachToMasterBtn)
    await this.waitAndFill(H.mblSearchInput, this.mblNo)
    await this.waitAndClick(H.numberText(this.mblNo))
    await this.waitAndClick(H.updateShipmentBtn)
  }

  // ---------- HBL: open Invoice tab ----------
  async openInvoiceTab() {
    await this.waitAndClick(HI.invoiceTab)
    await expect(this.page.locator(HI.createInvoiceBtn)).toBeVisible()
  }

  // ---------- HBL: Create Invoice (follow recorded flow) ----------
  async createInvoice() {
    await this.waitAndClick(HI.createInvoiceBtn)
    await expect(this.page.locator(HI.invoiceList).first()).toBeVisible()

    const openDraftBtn = this.page.locator(HI.openInvoiceDraftBtn).first()
    if (await openDraftBtn.isVisible().catch(() => false)) {
      await openDraftBtn.click()
    }
    await this.waitAndClick(HI.saveInvoiceBtn)
  }

  // ---------- HBL: Create Debit Note ----------
  async createDebitNote() {
    await this.waitAndClick(HI.createDebitNoteBtn)
    await this.waitAndClick(HI.saveDebitNoteBtn)
    await expect(this.page.locator(HI.invoiceList).first()).toBeVisible()

    const openDraftBtn = this.page.locator(HI.openDebitNoteDraftBtn).first()
    if (await openDraftBtn.isVisible().catch(() => false)) {
      await openDraftBtn.click()
      await this.waitAndClick(HI.closeBtn)
    }
  }
}

export default HblInvoice
