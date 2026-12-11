export const scheduleLocator = {
 scheduleLink : '//a[text()="Schedule"]',
 addScheduleBtn : '//button[text()="Add Schedule"]',
 pol : '//select[@name="pol"]',
 pod : '//select[@name="pod"]',
 container : '//select[@name="container"]',
 vessel : '//input[@name="vessel"]',
 voyage : '//input[@name="voyage"]',
 service : '//input[@name="serviceName"]',
 datePicker : '(//button[@aria-label="Choose date"])[3]', // add loader
 monthPicker : '//button[@title="Next month"]', // add loader
 dateValue: (day) => `//button[normalize-space(text())="${day}"]`,
 originCfs : '//select[@name="originCfsName"]',
 originBranch: '//select[@name="originCfsBranch"]',
 destinationCfs: '//select[@name="destinationCfsName"]',
 destinationBranch: '//select[@name="destinationCfsBranch"]',
 chooseTime:'(//input[@aria-label="Choose time"])[1]',
 chooseTimeSelect: '//div[@class="MuiClock-squareMask css-1umqo6f"]',
 chooseTimeOk: '//button[text()="OK"]',
 saveBtn: '//button[text()="Save Schedule"]',
 yesBtn: '//button[text()="Yes"]', 


 
}