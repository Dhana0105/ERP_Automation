import { test as base } from '@playwright/test'
import Login from '../pages/login.js'
import Mbl from '../pages/mbl.js'
import Hbl from '../pages/hbl.js'
import MblInvoice from '../pages/mblinvoice.js'
import HblInvoice from '../pages/hblinvoice.js'
import Purchase from '../pages/purchase.js'

const test = base.extend({

  loginpage: async ({ page }, use) => {
    await use(new Login(page))
  },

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

  purchasePage: async ({ page }, use) => {
    await use(new Purchase(page))
  }
})

export default test