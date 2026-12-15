import { expect } from '@playwright/test'
import BasePage from './base.js'
import data from '../data/erp.json'
import { commonLocators as C } from '../pageobject/common_page.js'
import { hblLocator as H } from '../pageobject/hbl_page.js'

const soft = expect.soft


class HBL extends BasePage {
    constructor(page) {
        super(page)
        this.hblNo = ''
        this.mblNo = ''
    }
    async hblcombobox() {
        await this.selectOption(H.shipmentMode, data.hbl.mode)
        await this.selectOption(H.incoterm, data.hbl.incoterm)
        await this.selectOption(H.movementType, data.hbl.service)
        await this.selectOption(H.freight, data.hbl.freightTerms)
        await this.selectOption(H.salesPerson, data.hbl.salesperson)
        await this.selectOption(C.polCombobox, data.mbl.poloption)
        await this.selectOption(C.podCombobox, data.mbl.podoption)
        await this.selectOption(H.packageType, data.hbl.packageType)
    }
    async hblfillfield() {
        await this.waitAndFill(H.commodityInput, data.hbl.commodity)
        await this.waitAndFill(H.hsCodeInput, data.hbl.hsCode)
        await this.waitAndFill(H.lengthInput, data.hbl.length)
        await this.waitAndFill(H.breadthInput, data.hbl.breadth)
        await this.waitAndFill(H.heightInput, data.hbl.height)
        await this.waitAndFill(H.weightPerPkgInput, data.hbl.weightPerPkg)
        await this.waitAndFill(H.noOfPkgsInput, data.hbl.noOfPkgs)
    }
    // ---------- HBL: create ----------
    async createHbl() {
        await this.waitAndClick(H.hblLink)
        await this.waitAndClick(H.newHblBtn)
        await this.waitAndClick(H.lclTypeBtn)
        await this.hblcombobox()
        await this.waitAndClick(H.blTypeRadio)
        await this.waitAndClick(H.bookingPartyCombobox)
        await this.waitAndClick(H.suggestionsListbox)
        await this.waitAndClick(H.receivingPartyCombobox)
        await this.waitAndClick(H.suggestionsListbox)
        await this.hblfillfield()
        await this.isElementVisible(H.cargoDetailsText, H.cargoErrorMsg)
    }
    // ---------- HBL: revenue charges
    async addRevenueChargesAndConfirm() {
        const r = data.revenue
        await this.waitAndClick(H.sellRevenueTab)
        await this.waitAndClick(H.addRevenueChargeBtn) // add only one revenue row
        await this.pickCostHeading()
        await this.waitAndClick(H.rateCellSpinbutton)
        await this.keyPress(H.rateCellSpinbutton, 'ArrowRight')
        await this.waitAndFill(H.rateCellSpinbutton, r.exchangeRate)
        await this.waitAndFill(H.spinbuttonFourth, r.first)
        await this.selectOption(C.gstdropdown, data.gst)
        await this.waitAndClick(C.saveDraftBtn)
        const notification = this.page.locator(H.hblNotification).first()
        await notification.waitFor()
        const text = await notification.textContent()
        const match = text.match(/NSA\d+/)
        if (!match) throw new Error(`HBL number not found: "${text}"`)
        this.hblNo = match[0]
        await this.waitAndHardClick(H.draftShipmentsTab)
        await expect(this.page.locator(H.firstHblDrafthblno)).toContainText(this.hblNo)
        await this.waitAndClick(H.firstHblDraft)
        await this.waitAndClick(C.editBtn)
        await this.waitAndFill(H.hsCodeInput, data.hblhscode)
        await this.waitAndClick(H.hblupdateDraftBtn)
        await this.waitAndClick(C.editBtn)
        await this.waitAndClick(C.confirmBtn)
        await this.waitAndClick(H.confirmHblBtn)
    }
    // ---------- HBL: attach first confirmed HBL to the MBL ----------
    async attachHblToMbl() {
        await this.waitAndClick(H.hblLink)
        await this.page.reload()
        await this.waitAndClick(H.firstHblConfirmed(this.hblNo))
        await this.waitAndClick(C.editBtn)
        await this.waitAndClick(H.attachToMasterBtn)
        await this.waitAndFill(H.mblSearchInput, this.mblNo)
        await this.waitAndClick(H.numberText(this.mblNo))
        await this.waitAndClick(H.updateShipmentBtn)
    }
    async verifyHblList() {
        const { page } = this
        await page.getByRole('link', { name: 'HBL' }).click()
        await soft(page.getByRole('cell', { name: 'CBM 2 pkgs · 240.000 KG' }).first(), 'HBL list: cargo').toBeVisible()
        await soft(page.locator('tbody'), 'HBL list: volume').toContainText('1.000 CBM')
        await soft(page.locator(H.customerName), 'HBL list: customer name').toBeVisible()
        await soft(page.locator(H.listProfit), 'HBL list: profit').toBeVisible()
        await this.waitAndClick(H.listProfit)
    }

    async verifyHblDetails() {
        const texts = [
            'Total Buy (Cost)', 'Total Sell (Revenue)', 'Profit / Margin', 'Packages2',
            'Total Gross Wt240.000 KG', 'Total Volume1.000 CBM',
            'Chargeable Volume1.000 CBM', 'B/L TypeOur BL'
        ]
        for (const text of texts) {
            await soft(this.page.getByText(text), `HBL text "${text}"`).toBeVisible()
        }
        for (const name of [/Buy \/ Cost\s*\(8\)/, /Sell \/ Revenue\s*\(10\)/]) {
            await soft(this.page.getByRole('tab', { name }), `HBL tab ${name}`).toBeVisible()
        }
        await this.verifyElements(H, data, 'hblBuy')
        const shipmentRef = H.shipmentRef(this.readValue('scheduleId'))
        await soft(this.page.locator(shipmentRef), 'HBL: shipment reference').toBeVisible()
        await H.sellTab(this.page).click()
        await this.verifyElements(H, data, 'hblSell')
        await this.waitAndClick(shipmentRef)
    }
}

export default HBL


