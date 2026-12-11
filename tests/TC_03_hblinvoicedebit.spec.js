import test from '../fixtures/fixture.js'
import data from '../data/erp.json'
import { mblLocators as M } from '../pageobject/mbl_page.js'

test.describe('@ERP: HBL Invoice and Debit Note', () => {

    test.beforeEach('Login', async ({ loginpage }) => {
        await loginpage.login()
    })

    test('@ERP_HBL_Invoice_Debit: Create MBL with Buy/Cost, create HBL with Sell/Revenue, attach, create invoice and debit note',
        async ({ mbl, mblinvoice, hbl, hblinvoice }) => {

            await test.step('Create MBL Draft and add Buy/Cost charges', async () => {
                await mbl.createMblDraft()
                await mbl.openDraftMbl()
                await mblinvoice.addCharges(M.addCostChargeBtn, data.costCharges)
                await mblinvoice.confirmMbl()
                hblinvoice.mblNo = mbl.mblNo
            })

            await test.step('Create HBL, add Sell/Revenue charges and confirm', async () => {
                await hbl.createHbl()
                await hblinvoice.addRevenueChargesAndConfirm()
            })

            await test.step('Attach HBL to MBL', async () => {
                await hblinvoice.attachHblToMbl()
            })

            await test.step('Open HBL Invoice tab and create Invoice', async () => {
                await hblinvoice.openInvoiceTab()
                await hblinvoice.createInvoice()
            })

            await test.step('Create Debit Note', async () => {
                await hblinvoice.createDebitNote()
            })
        }
    )
})
