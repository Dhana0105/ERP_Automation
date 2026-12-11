export const hblInvoiceLocators = {
  // ---------- list & navigation ----------
  draftHblRow: (no) => `//tbody//tr[contains(.,'${no}')]`,
  confirmedHblRow: (no) => `(//td//div[normalize-space(.)="${no}"])[1]`,
  hblHeading: (no) => `role=heading[name="${no}"]`,
  hblNumberRegex: /NSA\d+/,
  shipmentUrlRegex: /\/shipments\//,

  // ---------- charge tabs & rows ----------
  sellTab: 'role=tab[name=/Sell \\/ Revenue/]',
  addRevenueChargeBtn: 'role=button[name="Add Revenue Charge"]',
  activeTabRows: "//div[@role='tabpanel' and @data-state='active']//tbody/tr",

  // ---------- invoice ----------
  invoiceTab: 'role=tab[name="Invoice"]',
  createInvoiceBtn: 'role=button[name="Create Invoice"]',
  openInvoiceDraftBtn: 'role=button[name=/Open Invoice/]',
  saveInvoiceBtn: 'role=button[name="Save Invoice"]',
  closeBtn: 'role=button[name="Close"]',
  invoiceList: '.flex.flex-col.gap-2',

  // ---------- debit note ----------
  createDebitNoteBtn: 'role=button[name="Create Debit Note"]',
  openDebitNoteDraftBtn: 'role=button[name=/Open Debit Note/]',
  saveDebitNoteBtn: 'role=button[name="Save Debit Note"]',
  debitNoteVendorCombo: "(//div[@role='dialog']//button[@role='combobox'])[1]",
  debitNoteAddressCombo: "(//div[@role='dialog']//button[@role='combobox'])[2]",

  // ---------- error ----------
  errorMsg: 'Expected element is not visible in HBL Invoice flow',
}
