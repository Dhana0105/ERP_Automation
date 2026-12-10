import {test as base} from '@playwright/test'
import Erp from '../pages/erp.js'
import Schedule from '../pages/schedule.js'
import Rate from '../pages/rate.js'
import Login from '../pages/login.js'
import AllmasterCustomer from "../pages/allmasterCustomer.js"

const test = base.extend({
  erp: async({page},use)=>{
    await use(new Erp(page))
  },
  schedule:async({page},use)=>{
    await use(new Schedule(page))
  },
  rate:async({page},use)=>{
    await use(new Rate(page))
  },
  customer:async({page},use)=>{
    await use(new AllmasterCustomer(page))
  },
  login:async({page},use)=>{
    await use(new Login(page))
  }

})
export default test
