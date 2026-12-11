export const purchaseLocators = {
  // ---------- login ----------
  emailInput: 'role=textbox[name="Email address"]',
  passwordInput: 'role=textbox[name="••••••••••"]',
  signInBtn: 'role=button[name="Sign In"]',

  // ---------- navigation ----------
  purchasesLink: 'role=link[name="Purchases"]',
  mblLink: 'role=link[name="MBL"]',

  // ---------- generic ----------
  form: 'form',
  group: 'role=group',
  option: 'role=option',
  editBtn: 'role=button[name="Edit"]',

  // ---------- purchase invoice form ----------
  invoiceForm: '#purchase-invoice-form',
  createInvoiceBtn: 'role=button[name="Create Purchase Invoice"]',
  vendorCombobox: '[role="combobox"]:has-text("Select vendor")',
  sourceCombobox: '[role="combobox"]:has-text("Select source")',
  sourceSearchInput: 'input[placeholder="Search sources…"]',
  sourceSuggestions: 'role=listbox[name="Suggestions"]',
  invoiceNumberInput: 'role=textbox[name="Invoice number *"]',
  addCostLineBtn: 'role=button[name="Add Cost Line"]',
  costLineRows: '#purchase-invoice-form table tbody tr',
  costHeadingSearch: 'input[placeholder="Search cost heading..."]',
  invoiceTotalsPanel: '.flex.flex-col.items-end.gap-2.text-right',
  tdsCheckbox: 'role=checkbox[name="TDS"]',
  attachmentBtn: 'role=button[name="Invoice Attachment"]',
  fileInput: 'input[type="file"]',
  saveChangesBtn: 'role=button[name="Save Changes"]',

  // column index of each field inside a cost-line row (<td>)
  costLineColumns: { addUnder: 0, heading: 1, unit: 3, qty: 4, amount: 7, taxMode: 9 },

  // ---------- HBL revenue grid ----------
  hblRevenueQtyColumn: 3,

  // ---------- MBL search / detail ----------
  mblSearchInput: 'role=textbox[name="Search shipment, consol, MBL"]',
  buyTabPanel: (count) => `role=tabpanel[name="Buy / Cost (${count})"]`,
  hblButton: (no) => `role=button[name="${no}"]`,

  // ---------- purchase list ----------
  invoiceSearchInput: 'role=textbox[name="Search by invoice number"]',
  invoiceRow: (invoiceNo, vendor) => `role=row[name="${invoiceNo} ${vendor}"]`,

  // ---------- expected text templates ----------
  text: {
    grandTotal: (excl, incl) => `Grand totalExcl GST: ${excl}Incl GST: ${incl}`,
    totalBuy: (excl, incl) => `Total Buy (Cost)Excl: ${excl}Incl: ${incl}`,
    totalSell: (excl, incl) => `Total Sell (Revenue)Excl: ${excl}Incl: ${incl}`,
    profit: (excl, incl) => `Profit / MarginExcl: ${excl}Incl: ${incl}`,
    subtotal: (amt) => `Subtotal: ${amt}`,
    cgst: (rate, amt) => `CGST (${Number(rate).toFixed(2)}%): ${amt}`,
    sgst: (rate, amt) => `SGST (${Number(rate).toFixed(2)}%): ${amt}`,
    tds: (rate, amt) => `TDS (${rate}%): ${amt}`,
    total: (amt) => `Total: ${amt}`,
    fromMbl: 'From MBL',
  },
}