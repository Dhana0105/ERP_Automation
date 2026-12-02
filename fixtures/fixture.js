import { test as base } from '@playwright/test'
import Login from '../pages/login.js'
import Mbl from '../pages/mbl.js'
import Hbl from '../pages/hbl.js'

const test = base.extend({

  loginpage: async ({ page }, use) => {
    await use(new Login(page))
  },

  mbl: async ({ page }, use) => {
    await use(new Mbl(page))
  },

  hbl: async ({ page }, use) => {
    await use(new Hbl(page))
  }

})

export default test