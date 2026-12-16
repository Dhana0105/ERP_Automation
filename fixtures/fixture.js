import { test as base } from '@playwright/test'
import Login from '../pages/login.js'
import Mbl from '../pages/mbl.js'
import Hbl from '../pages/hbl.js'
import MblInvoice from '../pages/mblinvoice.js'
import HblInvoice from '../pages/hblinvoice.js'
<<<<<<< HEAD
import Purchase from '../pages/purchase.js'
=======
import Schedule from '../pages/schedule.js'
import Rate from '../pages/rate.js'
import AllmasterCustomer from "../pages/allmasterCustomer.js"
>>>>>>> f555b22bd82a127ebd2b9f69be4182519d7f68bb

const test = base.extend({
  mbl: async ({ page }, use) => {
    await use(new Mbl(page))
  },
  hbl: async ({ page }, use) => {
    await use(new Hbl(page))
  },
  mblinvoice: async ({ page }, use) => {
    await use(new MblInvoice(page))
  },
  hblinvoice: async ({ page }, use) => {
    await use(new HblInvoice(page))
  },
<<<<<<< HEAD

  purchasePage: async ({ page }, use) => {
    await use(new Purchase(page))
=======
  schedule: async ({ page }, use) => {
    await use(new Schedule(page))
  },
  rate: async ({ page }, use) => {
    await use(new Rate(page))
  },
  customer: async ({ page }, use) => {
    await use(new AllmasterCustomer(page))
  },
  login: async ({ page }, use) => {
    await use(new Login(page))
>>>>>>> f555b22bd82a127ebd2b9f69be4182519d7f68bb
  }

})
export default test