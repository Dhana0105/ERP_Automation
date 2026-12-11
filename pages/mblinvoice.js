import { expect } from '@playwright/test'
import BasePage from './base.js'
import data from '../data/erp.json'
import { commonLocators as C } from '../pageobject/common_page.js'
import { mblLocators as M } from '../pageobject/mbl_page.js'
import { mblInvoiceLocators as I } from '../pageobject/mblinvoice_page.js'

class MblInvoice extends BasePage {
  constructor(page) {
    super(page)
    this.mblNo = ''
  }
async mblcombobox() {
    await this.selectOption(M.consoleType, data.mbl.consoleType)
    await this.selectOption(M.consoleMode, data.mbl.direction)
    await this.selectOption(M.consolOperator, data.mbl.masterType)
    await this.selectOption(M.carrier, data.mbl.carrier)
    await this.selectOption(C.polCombobox, data.mbl.poloption)
    await expect(this.page.getByRole('listbox')).toBeHidden()
    await this.selectOption(C.podCombobox, data.mbl.podoption)
    await this.selectOption(M.containerType, data.mbl.containerType)
  }
//-------MBL: Create -----------
async createMbl() {
    await this.waitAndClick(M.mblLink)
    await this.waitAndClick(M.createMblBtn)
    await this.mblcombobox()
    await this.waitAndFill(M.vesselInput, data.mbl.vessel)
    await this.waitAndFill(M.voyageInput, data.mbl.voyage)
    await this.pickDate(data.mbl.etd)
    await this.pickDate(data.mbl.eta)
    await this.selectOption(I.salesPersonDropdown, data.mbl.salesperson)
    await this.selectOption(I.packageTypeDropdown, data.mbl.packageType)
    await this.waitAndFill(I.noOfPkgsInput, data.mbl.noOfPkgs)
    await this.waitAndFill(I.grossWeightInput, data.mbl.grossWeight)
    await this.waitAndFill(I.grossVolumeInput, data.mbl.grossVolume)
   
    await this.waitAndClick(C.saveDraftBtn)
    const prefix = data.mbl.numberPrefix
    const toast = this.page.locator(M.draftSavedToastAny(prefix)).first()
    const toastText = await toast.textContent()
    const mblRegex = new RegExp(`${prefix}\\d+`)
    const mblMatch = toastText.match(mblRegex)
    if (!mblMatch) throw new Error(`MBL number not found in toast: "${toastText}"`)
    this.mblNo = mblMatch[0]
    await this.waitAndClick(M.cancelDraftBtn)
}

// ---------- Charges helper ----------
async addCharges(addBtnLocator, charges) {
  await super.addCharges(addBtnLocator, charges, I.activeTabRows, data.gst)
}

async confirmMbl() {
  await this.page.getByRole('button', { name: 'Update Draft' }).click()
  await this.waitAndClick(C.confirmBtn)
  await this.waitAndClick(M.confirmMblBtn)
  await expect(this.page.locator(I.invoiceTab)).toBeVisible({ timeout: 15000 })
}

async openDraftMbl() {
  await this.waitAndClick(M.draftShipmentTab)
  await expect(this.page.locator(M.firstDraftMblno)).toContainText(this.mblNo)
  await this.waitAndClick(M.firstMblDraft)
  await this.page.waitForURL(/\/consol\//)
  await this.waitAndClick(C.editBtn)
  await this.addCharges(M.addCostChargeBtn, data.costCharges)
  await this.waitAndClick(I.sellTab)
  await this.addCharges(I.addRevenueChargeBtn, data.revenueCharges)
  await this.confirmMbl()
}
  
 async openMbl() {
    expect(this.mblNo, 'mblNo must be captured in createMbl').toBeTruthy()
    await this.waitAndClick(M.mblLink)
    await this.page.waitForURL(/\/consol/)
    const card = this.page.getByRole('button').filter({ hasText: this.mblNo }).filter({ hasText: 'Direct Master' }).first()
    await expect(card).toBeVisible({ timeout: 15000 } )
    await card.click()
    await this.page.waitForURL(/\/consol\//)
    await this.waitAndClick(I.invoiceTab)
  }
       // ---------- Invoice ----------
    async createInvoice() {
        await this.waitAndClick(I.createInvoiceBtn)
        await this.waitAndClick(I.closeBtn)
        await expect(this.page.locator(I.invoiceList).first()).toBeVisible()
        await this.waitAndClick(I.createInvoiceBtn)
        await this.waitAndClick(I.saveInvoiceBtn)
    }
     // ---------- Debit Note ----------
    async createDebitNote() {
        const d = data.debitNote
        await this.waitAndClick(I.createDebitNoteBtn)
        await this.waitAndClick(I.debitNotePartyAny)
        await this.waitAndClick(I.saveDebitNoteBtn)
        await expect(this.page.locator(I.invoiceList).first()).toBeVisible()
    }
}

export default MblInvoice



