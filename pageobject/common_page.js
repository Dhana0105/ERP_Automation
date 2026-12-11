export const commonLocators = {
  editBtn: 'role=button[name="Edit"]',
  option: (name) => `role=option[name="${name}"]`,
  polCombobox: "//button[contains(.,'Search POL...')]",
  podCombobox: "//button[contains(.,'Search POD...')]",
  pickDateFirstBtn: 'role=button[name="Pick a date"] >> nth=0',
  nextMonthBtn: 'role=button[name="Go to next month"]',
  dateCell: (day) => `role=gridcell[name="${day}"]`,
  costHeadingCombobox: '//span[text()="Cost Heading"]',
  oceanFreight: '//span[text()="Ocean Freight"]',
  confirmBtn: 'role=button[name="Confirm"]',
  saveDraftBtn: 'role=button[name="Save Draft"]',
  gstdropdown: '//span[text()="Select Tax Mode"]',
  costHeadingEmpty: "//button[contains(.,'Cost Heading')]",   // only rows with no heading chosen yet
  costHeadingSearch: 'input[placeholder="Search cost heading..."]',
  costHeadingOption: (name) => `(//*[normalize-space(text())="${name}"])[last()]`,

}