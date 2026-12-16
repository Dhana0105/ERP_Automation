import BasePage from './base.js'
import { rateLocator as rate } from '../pageobject/rate_page.js'
import data from '../data/allmasters.json'

class Rate extends BasePage {
    constructor(page) {
        super(page)
    }
    async selectId() {
        await this.waitAndClick(rate.scheduleIdBtn)
        await this.waitForPageLoad()
        await this.keyboardPress('ArrowDown')
        await this.keyboardPress('Enter')
    }
    async addRate() {
        await this.waitAndClick(rate.rateLink)
        await this.waitAndClick(rate.addRateBtn)
        await this.selectId()
        await this.waitAndFill(rate.ocfs, data.ocfs)
        await this.waitAndFill(rate.odoc, data.odoc)
        await this.waitAndFill(rate.ogb, data.ogb)
        await this.waitAndFill(rate.ocfsc, data.ocfsc)
        await this.waitAndFill(rate.odocc, data.odocc)
        await this.waitAndFill(rate.f, data.f)
        await this.waitAndFill(rate.fgb, data.fgb)
        await this.waitAndFill(rate.fc, data.fc)
        await this.waitAndFill(rate.ddc, data.ddc)
        await this.waitAndFill(rate.dcfs, data.dcfs)
        await this.waitAndFill(rate.ddo, data.ddo)
        await this.waitAndFill(rate.dgb, data.dgb)
        await this.waitAndFill(rate.dcfsc, data.dcfsc)
        await this.waitAndFill(rate.ddoc, data.ddoc)
        await this.waitAndFill(rate.dcfsdocc, data.dcfsdocc)
        await this.waitAndFill(rate.seller, data.seller)
        await this.waitAndFill(rate.ams, data.ams)
        await this.waitAndFill(rate.amsc, data.amsc)
        await this.waitAndClick(rate.calculateBtn)
        await this.waitAndClick(rate.confirmBtn)
        await this.waitAndClick(rate.yesBtn)
    }
    async adminApproval() {
        await this.waitAndClick(rate.rateLink)
        await this.saveValue(rate.adminScheduleId, 'scheduleId')
        await this.waitAndClick(rate.adminFullListApprove)
        await this.waitAndClick(rate.adminPreviewBtn)
        await this.waitAndClick(rate.adminApprovalBtn)  
        await this.waitAndClick(rate.yesBtn)
    }

}
export default Rate