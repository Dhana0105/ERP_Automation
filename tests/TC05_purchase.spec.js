import test from '../fixtures/fixture.js'
import { saveFailures } from "../utils/failure.Report.js"

test.describe('@ERP: MBL and HBL Management', () => {
    test.beforeEach('Login', async ({ login }) => {
        await login.login()
    })
    test.afterEach(async ({ }, testInfo) => {
        saveFailures(testInfo)
    })
    test('@ERP_Flow: Create purchase invoice against MBL and HBL',
        async ({ purchase }) => {
            const mblNumber = await test.step('Create MBL with buy-cost estimates', async () => {
                return purchase.createMblWithCosts()
            })
            const hblNumber = await test.step('Create HBL and attach it to the MBL', async () => {
                return purchase.createHblAndAttachToMbl(mblNumber)
            })
            const invoiceNumber = `Invoice:${Date.now()}`

            await test.step('Create purchase invoice against the MBL', async () => {
                await purchase.createPurchaseInvoice(mblNumber, invoiceNumber)
            })
            await test.step('Verify MBL vendor actuals and unchanged HBL totals', async () => {
                await purchase.verifyMblPurchaseAndHbl(mblNumber, hblNumber)
            })
            await test.step('Reopen and save the purchase invoice', async () => {
                await purchase.editAndSaveInvoice(invoiceNumber)
            })
        }
    )
})