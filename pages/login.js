import BasePage from "./base.js"
import { loginAllmasters as login } from "../pageobject/login_page.js"
import * as data from "../data/allmasters.json"
import { masterBaseURL } from "../config.js"
import { loginLocators as D } from '../pageobject/login_page.js'
import {erpBaseURL,email,password} from '../config.js'


class Login extends BasePage {
    constructor(page) {
        super(page)
    }
    async openApp(){
        await this.open(masterBaseURL)
        return this.waitForPageLoad()
    }
    async login() {
        await this.open(erpBaseURL)
        await this.waitAndFill(D.loginEmail, email)
        await this.waitAndFill(D.loginPassword, password)
        await this.waitAndClick(D.signInBtn)
        await this.waitForPageLoad()
    }
    async rdtCredentials(){
        await this.selectValueFromDropdown(login.selectType, data.loginType)
        await this.waitAndFill(login.emailId, data.rdtEmail)
        await this.waitAndFill(login.password, data.password)
        await this.waitAndClick(login.signInBtn)
        await this.userAlreadyLoggedIn(login.loginPopUp, login.yesBtn)
    }
    async adminCredentials(){
        await this.selectValueFromDropdown(login.selectType, data.loginType)
        await this.waitAndFill(login.emailId, data.adminEmail)
        await this.waitAndFill(login.password, data.password)
        await this.waitAndClick(login.signInBtn)
        await this.userAlreadyLoggedIn(login.loginPopUp, login.yesBtn)
    }
    async userCredentials(){
        await this.waitAndFill(login.emailId, data.userEmail)
        await this.waitAndFill(login.password, data.password)
        await this.waitAndClick(login.signInBtn)
        await this.userAlreadyLoggedIn(login.loginPopUp, login.yesBtn)
    }
    async internalLogout(){
        await this.waitAndClick(login.signOutBtn)
    }
    
}
export default Login
