import test from '../fixtures/fixture.js'

test.describe('@ERP: MBL and HBL Management', () => {

    //Login before each test
    test.beforeEach('Login', async ({ loginpage }) => {
        await loginpage.login()
    })

    // Normal HBL and MBL Flow
    test('@ERP_Flow: Create MBL, confirm, create HBL, confirm and attach to MBL',
        async ({ mbl, hbl }) => {

            await test.step('Create MBL Draft', async () => {
                await mbl.createMblDraft()
            })

            await test.step('Open Draft MBL', async () => {
                await mbl.openDraftMbl()
            })

            await test.step('Add Initial Cost Charges', async () => {
                await mbl.addInitialCostCharges()
            })

            await test.step('Get latest confirmed MBL number', async () => {
                await mbl.viewConfirmedMbl()
                hbl.mblNo = mbl.mblNo
            })

            await test.step('Create HBL', async () => {
                await hbl.createHbl()
            })

            await test.step('Add Revenue Charges and Confirm HBL', async () => {
                await hbl.addRevenueChargesAndConfirm()
            })

            await test.step('Attach HBL to MBL', async () => {
                await hbl.attachHblToMbl()
            })

        }
    )

})