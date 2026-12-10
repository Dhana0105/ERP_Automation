import test from "../fixtures/fixture.js"

test.describe('@RDT: Schedule and Rate Management', () => {
  test.beforeEach(async ({ login }) => {
      await test.step('Logged in as Rdt', async () => {
        await login.openApp()
        await login.rdtCredentials()
      })
  })
  test('@Add_Schedule_and_Rate: Create a new schedule and rate', async ({ schedule, rate }) => {
    await test.step('', async () => {
      await schedule.addSchedule();
      await rate.addRate();
    })
  });
})
test.describe('@ADMIN: Rate Management', () => {
  test.beforeEach(async ({ login }) => {
      await test.step('Logged in as Admin', async () => {
        await login.openApp()
        await login.adminCredentials()
      })
  })
  test('@Admin_Approval: Admin Approval for Rate', async ({rate}) => {
    await test.step('' , async () => {
      await rate.adminApproval();
    })
  });
})
test.describe.only('@Customer: Customer Portal', ()=>{
   test.beforeEach(async ({ login }) => {
      await test.step('Logged in as Customer', async () => {
        await login.openApp()
        await login.userCredentials()
      })
  })
  test('@Customer_bookings: Customer created the three bookings', async ({customer}) => {
    await test.step('' , async () => {
      await customer.firstBooking()
      await customer.secondBooking()
      await customer.thirdBooking()
    })
  });
})

/*
  await page.getByRole('link', { name: 'HBL' }).click();
  await expect(page.getByText('san corp').first()).toBeVisible();
  await expect(page.getByText('INNSA → USNYC').first()).toBeVisible();
  await expect(page.getByText('pkgs · 240.000 KG').first()).toBeVisible();
  await expect(page.getByText('CBM').first()).toBeVisible();
  await expect(page.getByRole('cell', { name: '-₹155,531' })).toBeVisible();
  await expect(page.getByText('Confirmed').nth(1)).toBeVisible();
  await page.getByRole('cell', { name: 'san corp' }).first().click();
  await page.locator('body').press('ControlOrMeta+Shift+R');
  await page.getByRole('cell', { name: 'san corp' }).first().click();
  await page.getByRole('link', { name: 'HBL' }).click();
  await page.getByRole('cell', { name: 'san corp' }).first().click();
  await page.getByRole('tab', { name: 'Sell / Revenue (10)' }).click();
  await page.getByRole('tab', { name: 'Buy / Cost (8)' }).click();
  await page.getByRole('tab', { name: 'Sell / Revenue (10)' }).click();
  await page.getByRole('tab', { name: 'Buy / Cost (8)' }).click();
  await page.getByRole('tab', { name: 'Sell / Revenue (10)' }).click();
*/ 