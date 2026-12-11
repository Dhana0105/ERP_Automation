
export const mblInvoiceLocators = {
  // ---------- MBL form (new fields) ----------
  incotermDropdown: "(//button[@role='combobox'])[4]",
  serviceDropdown: "(//button[@role='combobox'])[5]",
  freightTermsDropdown: "(//button[@role='combobox'])[6]",
  bookingPartyCombobox: "//button[contains(.,'Search booking party...')]",
  receivingPartyCombobox: "//button[contains(.,'Search receiving party...')]",
  suggestionOptions: 'role=listbox[name="Suggestions"] >> role=option',
  packageTypeDropdown: "//button[contains(.,'Select package type')]",
  noOfPkgsInput: 'input[name="directMasterNoOfPkgs"]',
  grossWeightInput: 'input[name="directMasterGrossWeight"]',
  grossVolumeInput: 'input[name="directMasterGrossVolume"]',
  salesPersonDropdown: "//button[contains(.,'Select sales person')]",

  // ---------- charge tabs ----------
  buyTab: 'role=tab[name=/Buy \\/ Cost/]',
  sellTab: 'role=tab[name=/Sell \\/ Revenue/]',
  addRevenueChargeBtn: 'role=button[name="Add Revenue Charge"]',
  activeTabRows: "//div[@role='tabpanel' and @data-state='active']//tbody/tr",

  // ---------- row-scoped (relative to a <tr>) ----------
  rowUnit: "(.//button[@role='combobox'])[2]",
  rowCurrency: "(.//button[@role='combobox'])[3]",
  rowExchangeRate: './td[6]//input',
  rowAmount: './td[7]//input',
  rowTax: ".//span[text()='Select Tax Mode' or text()='GST not Applicable']",

  // ---------- create / result ----------
  createdToast: (prefix, text) => `text=/Consol ${prefix}\\d+ ${text}/`,
  directMasterCard: (no) => `//button[contains(.,'${no}') and contains(.,'Direct Master')]`,

  // ---------- invoice ----------
  invoiceTab: 'role=tab[name="Invoice"]',
  createInvoiceBtn: 'role=button[name="Create Invoice"]',
  closeBtn: 'role=button[name="Close"]',
  saveInvoiceBtn: 'role=button[name="Save Invoice"]',
  invoiceList: '.flex.flex-col.gap-2',

  // ---------- debit note ----------
  createDebitNoteBtn: 'role=button[name="Create Debit Note"]',
  debitNotePartyCombobox: (type) => `//button[@role='combobox' and contains(.,"${type}")]`,
  debitNotePartyAny: "(//div[@role='dialog']//button[@role='combobox'])[1]",
  debitNoteDialog: 'role=dialog[name="Debit Note Preview"]',
  saveDebitNoteBtn: 'role=button[name="Save Debit Note"]',
  errorMsg: 'Expected element is not visible in MBL Invoice flow',
  
}