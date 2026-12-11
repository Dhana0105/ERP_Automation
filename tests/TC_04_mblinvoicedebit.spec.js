import test from '../fixtures/fixture.js'

test.describe('@ERP: MBL Invoice and Debit Note', () => {

    test.beforeEach('Login', async ({ loginpage }) => {
        await loginpage.login()
    })

    test('@ERP_MBL_Invoice_Debit: Create MBL with multiple costs/revenues, create invoice and debit note',
        async ({ mblinvoice }) => {

            await test.step('Create MBL with cost and revenue charges', async () => {
                await mblinvoice.createMbl()
            })

            await test.step('Open Draft MBL and add cost and revenue charges', async () => {
                await mblinvoice.openDraftMbl()
            })

            await test.step('Open MBL and go to Invoice tab', async () => {
                await mblinvoice.openMbl()
            })

            await test.step('Create Invoice', async () => {
                await mblinvoice.createInvoice()
            })

            await test.step('Create Debit Note', async () => {
                await mblinvoice.createDebitNote()
            })
        }
    )
})