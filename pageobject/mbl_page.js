export const mblLocators = {
  // ---------- navigation ----------
  mblLink: "(//nav[contains(@class,'flex-1 space-y-1')]//a)[3]",
  pageContainer: '.p-6',

  // ---------- rows ----------
  firstMblConfirmed: '(//div[contains(@class,"relative overflow-hidden")])[1]',
  firstMblDraft: '(//div[contains(@class,"relative overflow-hidden")])[1]',
  // ---------- MBL form ----------
  consoleType: "//span[(text())='Select type']",
  consoleMode: "//span[(text())='Select mode']",
  consolOperator: "//span[(text())='AllMasters']",
  containerType: "//span[(text())='20GP']",
  createMblBtn: 'role=button[name="Create MBL"]',
  carrier: "//span[text()='Select carrier']",
  vesselInput: 'role=textbox[name="Enter vessel name"]',
  voyageInput: 'role=textbox[name="Voyage no."]',
  unit:'//span[text()="Shipment"]',
  currency:"//button[contains(.,'USD')]",
  exchangeRate:'(//input[contains(@class,"flex w-full")])[1]',
  cancelDraftBtn: '//button[normalize-space(text())="Cancel"]',
  updateDraftBtn: '(//button[contains(@class,"inline-flex items-center")])[3]',
  draftSavedToast: (no) => `text=Draft ${no} saved to`,
  addCostChargeBtn: '//button[text()=" Charge"]',
  spinbuttonSecond: 'role=spinbutton >> nth=1',

  //------------------ confirm -------------------

  confirmMblBtn: '//button[normalize-space(text())="Confirm MBL"]',
  confirmMblvalue: '(//span[contains(@class,"font-semibold text-foreground")])[1]',
  // ---------- MBL details
  mblHeading: (no) => `role=heading[name="${no}"]`,
  mblDetailsText: (no) => `text=${no}View MBL details · Confirmed Delete Clone EditDetailsInvoiceHistory`,
  mblErrorMsg: 'Element is not visible in MBL',
  mblNoErrorMsg: 'MBL number is not visible',
  draftSavedToastAny: (prefix) => `text=/Draft ${prefix}\\d+ saved/`,
  draftShipmentTab: "//button[contains(.,'Draft Shipments')]",
  firstDraftMblno: "(//span[contains(@class,'font-semibold text-foreground')])[1]",
  spinbutton: (index) => `role=spinbutton >> nth=${index}`,

    // ---------- cost rows (row-scoped) ----------
  costRow: '//table[contains(@class,"w-full text-xs")]',
  rowAmount:'//*[@id="purchase-invoice-form"]/div[2]/div/div[1]/table/tbody/tr/td[8]/input',                       
  //rowUnit: './/span[text()="Shipment"]',              
  rowCurrency: ".//button[contains(.,'USD')]",        
  rowExchangeRate: './/input[contains(@class,"flex w-full")]',
  rowUnit: '(//button[contains(@class,"flex w-full")])[1]',

  // ---------- builders for the manual XPath locators (used by verifyElements) ----------
  span: (v) => `//span[normalize-space(text())='${v}']`,
  td: (v) => `//td[text()='${v}']`,
  p: (v) => `//p[text()='${v}']`,
  input: (v) => `//input[@value="${v}"]`,
  sellTab: (page) => page.locator("(//button[contains(.,'Sell / Revenue')])[1]"),
}