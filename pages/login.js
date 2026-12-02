import BasePage from './base.js'
import { loginLocators } from '../pageobject/login_page.js'
import {baseURL,email,password} from '../config.js'
const D = loginLocators

class Login extends BasePage {
    constructor(page) {
        super(page)
    }   

    async login() {
        await this.open(baseURL)
        await this.waitAndFill(D.loginEmail, email)
        await this.waitAndFill(D.loginPassword, password)
        await this.waitAndClick(D.signInBtn)
        await this.waitForPageLoad()
    }

}
export default Login

