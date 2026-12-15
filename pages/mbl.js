import { expect } from '@playwright/test'
import BasePage from './base.js'
import data from '../data/erp.json'
import { commonLocators as C } from '../pageobject/common_page.js'
import { mblLocators as M } from '../pageobject/mbl_page.js'

class MBL extends BasePage {
    constructor(page) {
        super(page)
        this.mblNo = ''
    }
    async mblcombobox() {
        await this.selectOption(M.consoleType, data.mbl.shipmentType)
        await this.selectOption(M.consoleMode, data.mbl.direction)
        await this.selectOption(M.consolOperator, data.mbl.masterType)
        await this.selectOption(M.carrier, data.mbl.carrier)
        await this.selectOption(C.polCombobox, data.mbl.poloption)
        await this.selectOption(C.podCombobox, data.mbl.podoption)
        await this.selectOption(M.containerType, data.mbl.containerType)
    }
    // ---------- MBL: create ----------    
    async createMblDraft() {
        await this.waitAndClick(M.mblLink)
        await this.waitAndClick(M.createMblBtn)
        await this.mblcombobox()
        await this.waitAndFill(M.vesselInput, data.mbl.vessel)
        await this.waitAndFill(M.voyageInput, data.mbl.voyage)
        await this.pickDate(data.mbl.etd)
        await this.pickDate(data.mbl.eta)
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
    // ---------- MBL: open first draft ----------
    async openDraftMbl() {
        await this.waitAndClick(M.draftShipmentTab)
        await expect(this.page.locator(M.firstDraftMblno)).toContainText(this.mblNo)
        await this.waitAndClick(M.firstMblDraft)
        await this.page.waitForURL(/\/consol\//)
        await this.waitAndClick(C.editBtn)
        await this.isElementVisible(M.pageContainer, M.mblErrorMsg)
    }
    // ---------- MBL: initial cost charges ----------
    // async addInitialCostCharges() {
    //     const c = data.initialCosts
    //     await this.waitAndClick(M.addCostChargeBtn)
    //     await this.pickCostHeading()
    //     await this.waitAndFill(M.spinbuttonSecond, c.first)
    //     await this.selectOption(M.unit,data.mbl.unit)
    //     await this.selectOption(M.currency, data.mbl.currency)
    //     await this.waitAndFill(M.exchangeRate, data.mbl.exchangeRate)
    //     await this.selectOption(C.gstdropdown, data.gst)
    //     await this.waitAndClick(M.updateDraftBtn)
    //     await this.waitAndClick(C.confirmBtn)
    //     await this.waitAndClick(M.confirmMblBtn)
    // }
        // ---------- MBL: initial cost charges ----------
     async addInitialCostCharges() {
        const costs = data.initialCosts
        for (let i = 0; i < costs.length; i++) {
            const c = costs[i]
            await this.waitAndClick(M.addCostChargeBtn)
            const row = this.page.locator(M.costRow).nth(i)
            await this.pickCostHeading(c.heading)
            await this.rowSelectOption(row, M.rowUnit, c.unit)
            await this.rowSelectOption(row, M.rowCurrency, c.currency)
            await this.rowFill(row, M.rowExchangeRate, c.exchangeRate)
            await this.rowFill(row, M.rowAmount, c.amount)
            await this.rowSelectOption(row, M.rowTax, data.gst)
            // await this.selectOption(M.rowUnit, data.mbl.unit)
            // await this.selectOption(M.rowCurrency, data.mbl.currency)
            // await this.waitAndFill(M.rowExchangeRate, data.mbl.exchangeRate)
            // await this.waitAndFill(M.rowAmount, c.amount)
            // await this.selectOption(M.rowTax, data.gst)
        
        }
        await this.waitAndClick(M.updateDraftBtn)
        await this.waitAndClick(C.confirmBtn)
        await this.waitAndClick(M.confirmMblBtn)
    } 
    async viewConfirmedMbl() {
        await this.waitAndClick(M.mblLink)
        const firstMblCard = this.page.locator(M.firstMblConfirmed)
        const mblNumber = firstMblCard.locator(M.confirmMblvalue)
        this.mblNo = (await mblNumber.innerText()).trim()
        await this.waitAndClick(M.firstMblConfirmed)
        if (this.mblNo) {
            await this.isElementVisible(M.mblHeading(this.mblNo), M.mblNoErrorMsg)
            await this.waitAndClick(M.mblDetailsText(this.mblNo))
        }
    }
     async verifyMblDetails() {
        // booking number captured from the last customer booking
        const bookingId = this.readValue('bookingId')
        await expect.soft(this.page.locator(M.td(bookingId)), `MBL: booking number "${bookingId}"`).toBeVisible()

        await this.verifyElements(M, data, 'mblSummary')
        await this.verifyElements(M, data, 'mblBuy')
        await M.sellTab(this.page).click()
        await this.verifyElements(M, data, 'mblSell')
    }
}

export default MBL