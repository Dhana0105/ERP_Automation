import BasePage from './base.js'
import { scheduleLocator as schedule } from '../pageobject/schedule_page.js'
import data from '../data/allmasters.json'

class Schedule extends BasePage {
    constructor(page) {
        super(page)
    }
    async datePicker(dates) {
        for (const day of dates) {
            await this.waitAndClick(schedule.datePicker)
            await this.waitAndClick(schedule.monthPicker)
            await this.waitAndClick(schedule.dateValue(day))
        }
    }
    async timePicker() {
        await this.waitAndClick(schedule.chooseTime)
        await this.waitAndClick(schedule.chooseTimeSelect)
        await this.waitAndClick(schedule.chooseTimeOk)
    }
    async addSchedule() {
        await this.waitAndClick(schedule.scheduleLink)
        await this.waitAndClick(schedule.addScheduleBtn)
        await this.selectValueFromDropdown(schedule.pol, data.pol)
        await this.selectValueFromDropdown(schedule.pod, data.pod)
        await this.selectValueFromDropdown(schedule.container, data.contType)
        await this.waitAndFill(schedule.vessel, data.vessel)
        await this.waitAndFill(schedule.voyage, data.voyage)
        await this.waitAndFill(schedule.service, data.service)
        await this.datePicker(data.date)
        await this.selectValueFromDropdown(schedule.originCfs, data.nhCfs)
        await this.selectValueFromDropdown(schedule.originBranch, data.nhCfsBranch)
        await this.timePicker()
        await this.selectValueFromDropdown(schedule.destinationCfs, data.usCfs)
        await this.selectValueFromDropdown(schedule.destinationBranch, data.usCfsBranch)
        await this.timePicker()
        await this.waitAndClick(schedule.saveBtn)
        await this.waitAndClick(schedule.yesBtn)
    }



}
export default Schedule