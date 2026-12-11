import { expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
import BasePage from './base.js'
import { commonLocators as C } from '../pageobject/common_page.js'
import { hblLocator as H } from '../pageobject/hbl_page.js'
import { hblInvoiceLocators as HI } from '../pageobject/hblinvoice_page.js'
import { purchaseLocators as P } from '../pageobject/purchase_page.js'

export const purchaseData = JSON.parse(
  readFileSync(new URL('../data/purchase.json', import.meta.url), 'utf8')
)
const D = purchaseData

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100

class Purchase extends BasePage {
  constructor(page) {
    super(page)
    this.d = D
    this.invoiceNumber = `${D.invoice.numberPrefix}${Date.now()}`
    this.mblNo = ''
    this.hblNo = ''
  }

  // =====================================================================
  // helpers
  // =====================================================================
  fmt(n) {
    const { symbol, locale } = D.format
    const value = round2(n)
    const text = `${symbol}${Math.abs(value).toLocaleString(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`
    return value < 0 ? `-${text}` : text
  }

  async pickOption(trigger, optionName) {
    await trigger.click()
    await this.page.getByRole('option', { name: optionName, exact: true }).click()
  }

  // =====================================================================
  // expected-value calculators (driven by purchase.json)
  // =====================================================================
  calcMblEstimate() {
    return round2(
      D.mblCosts.reduce((s, c) => s + Number(c.amount) * Number(c.exchangeRate) * Number(c.qty || 1), 0)
    )
  }

  calcHblSell() {
    return round2(
      D.hblRevenueCharges.reduce((s, c) => s + Number(c.amount) * Number(c.qty) * Number(c.exchangeRate), 0)
    )
  }

  calcInvoice() {
    let subtotal = 0
    const gstByRate = new Map()
    for (const line of D.invoice.costLines) {
      const total = Number(line.qty) * Number(line.amount)
      subtotal += total
      if (line.gstRate) {
        gstByRate.set(line.gstRate, (gstByRate.get(line.gstRate) || 0) + (total * line.gstRate) / 100)
      }
    }
    const gst = round2([...gstByRate.values()].reduce((a, b) => a + b, 0))
    const total = round2(subtotal + gst)
    const { apply, ratePercent } = D.invoice.tds
    // TDS is calculated on the total including GST
    const tds = apply ? round2((total * ratePercent) / 100) : 0
    return { subtotal: round2(subtotal), gstByRate, gst, total, tds, payable: round2(total - tds) }
  }

  /** Commercial totals before and after the vendor invoice is posted. */
  calcCommercial() {
    const inv = this.calcInvoice()
    const buyEstimate = this.calcMblEstimate()
    const sell = this.calcHblSell()
    const invoiced = new Set(D.invoice.costLines.map((l) => l.heading))
    const uninvoiced = D.mblCosts
      .filter((c) => !invoiced.has(c.heading))
      .reduce((s, c) => s + Number(c.amount) * Number(c.exchangeRate) * Number(c.qty || 1), 0)
    const afterExcl = round2(inv.subtotal + uninvoiced)
    const afterIncl = round2(inv.total + uninvoiced)
    return {
      before: { buy: buyEstimate, sell, profit: round2(sell - buyEstimate) },
      after: {
        buyExcl: afterExcl,
        buyIncl: afterIncl,
        sell,
        profitExcl: round2(sell - afterExcl),
        profitIncl: round2(sell - afterIncl),
      },
    }
  }

  // =====================================================================
  // login
  // =====================================================================
  async login() {
    await this.open(process.env.ERP_URL ?? D.baseUrl)
    await this.waitAndFill(P.emailInput, process.env.ERP_EMAIL ?? D.login.email)
    await this.waitAndFill(P.passwordInput, process.env.ERP_PASSWORD ?? D.login.password)
    await this.waitAndClick(P.signInBtn)
  }

  // =====================================================================
  // prerequisite: HBL draft -> add revenue -> confirm
  // =====================================================================
  async confirmHblWithRevenue(hblinvoice) {
    await this.page.locator(C.saveDraftBtn).click()
    const notification = this.page.locator(H.hblNotification).first()
    await notification.waitFor()
    const toastText = await notification.textContent()
    const match = toastText?.match(HI.hblNumberRegex)
    if (!match) throw new Error(`HBL number not found in toast: "${toastText}"`)
    this.hblNo = match[0]
    hblinvoice.hblNo = this.hblNo

    await this.page.locator(H.draftShipmentsTab).click()
    const draftRow = this.page.locator(HI.draftHblRow(this.hblNo)).first()
    await expect(draftRow).toBeVisible()
    await draftRow.click()
    await this.page.waitForURL(HI.shipmentUrlRegex)
    await this.page.locator(C.editBtn).click()
    await this.page.locator(HI.sellTab).click()
    await hblinvoice.addCharges(
      HI.addRevenueChargeBtn,
      D.hblRevenueCharges,
      HI.activeTabRows,
      D.gst.notApplicable
    )
    await this.verifyHblRevenueQuantities()

    await this.page.locator(H.hblupdateDraftBtn).click()
    await this.page.locator(C.editBtn).click()
    await this.page.locator(C.confirmBtn).click()
    await this.page.locator(H.confirmHblBtn).click()
    await expect(this.page.locator(HI.invoiceTab)).toBeVisible({ timeout: D.timeouts.hblConfirm })
  }

  async verifyHblRevenueQuantities() {
    for (const [index, charge] of D.hblRevenueCharges.entries()) {
      const quantity = this.page
        .locator(HI.activeTabRows)
        .nth(index)
        .locator('td')
        .nth(P.hblRevenueQtyColumn)
        .locator('input')
      const expected = charge.unit === 'CBM' ? Number(charge.qty).toFixed(3) : String(charge.qty)
      await expect.soft(quantity).toHaveValue(expected)
    }
  }

  async verifyGrandTotal(excl, incl = excl) {
    await expect.soft(this.page.locator(P.group)).toContainText(P.text.grandTotal(this.fmt(excl), this.fmt(incl)))
  }

  // =====================================================================
  // purchase invoice creation
  // =====================================================================
  async openCreateInvoice() {
    await this.waitAndClick(P.purchasesLink)
    await this.waitAndClick(P.createInvoiceBtn)
  }

  async selectVendor() {
    await this.waitAndClick(P.vendorCombobox)
    const vendor = this.page.locator(P.option).filter({ hasText: D.invoice.vendor }).first()
    await expect(vendor).toBeVisible()
    await vendor.click()
  }

  async selectSource(mblNo) {
    this.mblNo = mblNo
    await this.waitAndClick(P.sourceCombobox)
    await this.waitAndFill(P.sourceSearchInput, mblNo)
    await this.waitAndClick(H.suggestionsListbox)
  }

  async verifySourceDetails() {
    const form = this.page.locator(P.invoiceForm)
    for (const text of D.invoice.sourceDetailsContain) {
      await expect.soft(form).toContainText(text.replace('{mblNo}', this.mblNo))
    }
    await expect(form).toContainText(D.invoice.currency)
  }

  async fillInvoiceNumber() {
    await this.waitAndClick(P.invoiceNumberInput)
    await this.waitAndFill(P.invoiceNumberInput, this.invoiceNumber)
  }

  async addCostLine(index, line) {
    const col = P.costLineColumns
    const rows = this.page.locator(P.costLineRows)
    if (index > 0) await this.waitAndClick(P.addCostLineBtn)
    await expect(rows).toHaveCount(index + 1)
    const row = rows.nth(index)
    const cell = (i) => row.locator('td').nth(i)

    await this.pickOption(cell(col.addUnder).getByRole('combobox'), line.addUnder)

    await cell(col.heading).getByRole('combobox').click()
    await this.waitAndFill(C.costHeadingSearch, line.search ?? line.heading)
    const headingOption = this.page.getByRole('option', { name: line.heading }).first()
    await expect(headingOption).toBeVisible()
    await headingOption.click()

    await this.pickOption(cell(col.unit).getByRole('combobox'), line.unit)

    const qty = cell(col.qty).getByRole('spinbutton')
    await qty.fill(String(line.qty))
    await expect.soft(qty).toHaveValue(String(line.qty))

    await cell(col.amount).getByRole('spinbutton').fill(String(line.amount))
    await this.pickOption(cell(col.taxMode).getByRole('combobox'), line.taxMode)
  }

  async addAllCostLines() {
    for (const [i, line] of D.invoice.costLines.entries()) {
      await this.addCostLine(i, line)
    }
  }

  async verifyInvoiceTotals({ tdsApplied = false } = {}) {
    const t = this.calcInvoice()
    const form = this.page.locator(P.invoiceForm)
    await expect(this.page.locator(P.invoiceTotalsPanel)).toBeVisible()
    await expect.soft(form).toContainText(P.text.subtotal(this.fmt(t.subtotal)))
    for (const [rate, gstAmt] of t.gstByRate) {
      const half = this.fmt(gstAmt / 2)
      await expect.soft(form).toContainText(P.text.cgst(rate / 2, half))
      await expect.soft(form).toContainText(P.text.sgst(rate / 2, half))
    }
    if (tdsApplied) {
      await expect.soft(form).toContainText(P.text.tds(D.invoice.tds.ratePercent, `-${this.fmt(t.tds)}`))
      await expect.soft(form).toContainText(P.text.total(this.fmt(t.payable)))
    } else {
      await expect.soft(form).toContainText(P.text.total(this.fmt(t.total)))
    }
  }

  async applyTds() {
    if (!D.invoice.tds.apply) return
    await this.waitAndClick(P.tdsCheckbox)
    await this.verifyInvoiceTotals({ tdsApplied: true })
  }

  async attachInvoiceFile() {
    await this.waitAndClick(P.attachmentBtn)
    await this.uploadFile(P.fileInput, D.invoice.attachmentFile)
    await expect(this.page.locator(P.invoiceForm)).toContainText(D.invoice.attachmentFile)
  }

  async submitInvoice() {
    await this.waitAndClick(P.createInvoiceBtn)
  }

  // =====================================================================
  // post-invoice verification
  // =====================================================================
  async openMbl(mblNo) {
    await this.waitAndClick(P.mblLink)
    await this.waitAndClick(P.mblSearchInput)
    await this.waitAndFill(P.mblSearchInput, mblNo)
    await this.page.locator(P.option).filter({ hasText: mblNo }).first().click()
    await expect(this.page.locator(P.buyTabPanel(D.mblCosts.length))).toBeVisible()
  }

  async verifyCommercialTotals({ buyExcl, buyIncl, sellExcl, sellIncl, profitExcl, profitIncl }, assertion = expect.soft) {
    const form = this.page.locator(P.form)
    await assertion(form).toContainText(P.text.totalBuy(this.fmt(buyExcl), this.fmt(buyIncl)))
    await assertion(form).toContainText(P.text.totalSell(this.fmt(sellExcl), this.fmt(sellIncl)))
    await assertion(form).toContainText(P.text.profit(this.fmt(profitExcl), this.fmt(profitIncl)))
  }

  /** Totals using only MBL estimates (before the vendor invoice exists). */
  async verifyEstimateTotals() {
    const { before } = this.calcCommercial()
    await this.verifyCommercialTotals({
      buyExcl: before.buy, buyIncl: before.buy,
      sellExcl: before.sell, sellIncl: before.sell,
      profitExcl: before.profit, profitIncl: before.profit,
    })
  }

  /** Totals after the vendor invoice replaced the matching estimates with actuals. */
  async verifyActualTotals() {
    const { after } = this.calcCommercial()
    await this.verifyCommercialTotals({
      buyExcl: after.buyExcl, buyIncl: after.buyIncl,
      sellExcl: after.sell, sellIncl: after.sell,
      profitExcl: after.profitExcl, profitIncl: after.profitIncl,
    })
  }

  async verifyBuyReconciliation() {
    const panel = this.page.locator(P.buyTabPanel(D.mblCosts.length))
    await expect(panel).toContainText(this.invoiceNumber)
    await expect(panel).toContainText(D.invoice.vendor)
    for (const line of D.invoice.costLines) {
      await expect.soft(panel).toContainText(line.heading)
      await expect.soft(panel).toContainText(this.fmt(Number(line.qty) * Number(line.amount)))
    }
  }

  async verifyHblBuyFromMbl() {
    await this.waitAndClick(P.hblButton(this.hblNo))
    const group = this.page.locator(P.buyTabPanel(D.mblCosts.length)).locator(P.group)
    await expect(group).toContainText(P.text.fromMbl)
    for (const cost of D.mblCosts) {
      await expect.soft(group).toContainText(cost.heading)
    }
    await this.verifyEstimateTotals()
  }

  // =====================================================================
  // purchase list
  // =====================================================================
  async openInvoiceFromList() {
    await this.waitAndClick(P.purchasesLink)
    await this.waitAndClick(P.invoiceSearchInput)
    await this.waitAndFill(P.invoiceSearchInput, this.invoiceNumber.toLowerCase())
    await this.waitAndClick(P.invoiceRow(this.invoiceNumber, D.invoice.vendor))
  }

  async editAndSaveInvoice() {
    await this.waitAndClick(C.editBtn)
    await this.waitAndClick(P.saveChangesBtn)
  }
}

export default Purchase