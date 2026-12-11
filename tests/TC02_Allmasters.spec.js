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
