export const purchaseLocators = {
  // ---------- navigation ----------
  purchasesLink: 'role=link[name="Purchases"]',

  // ---------- create / open invoice ----------
  createPurchaseInvoiceBtn: 'role=button[name="Create Purchase Invoice"]',
  purchaseInvoiceForm: '#purchase-invoice-form',

  // ---------- vendor / source ----------
  vendorCombobox: '[role="combobox"]:has-text("Select vendor")',
  vendorOption: (name) => `role=option[name="${name}"]`,
  sourceCombobox: '[role="combobox"]:has-text("Select source")',
  sourceSearchInput: '[placeholder="Search sources…"]',
  suggestionsListbox: 'role=listbox[name="Suggestions"]',

  // ---------- invoice basics ----------
  invoiceNumberInput: 'role=textbox[name="Invoice number *"]',

  // ---------- cost line table ----------
  costLineRows: '#purchase-invoice-form table tbody tr',
  addCostLineBtn: 'role=button[name="Add Cost Line"]',
  costHeadingSearch: '[placeholder="Search cost heading..."]',

  // ---------- totals / TDS / attachment ----------
  totalsContainer: '.flex.flex-col.items-end.gap-2.text-right',
  tdsCheckbox: 'role=checkbox[name="TDS"]',
  invoiceAttachmentBtn: 'role=button[name="Invoice Attachment"]',
  fileInput: 'input[type="file"]',

  // ---------- purchase list ----------
  purchaseListSearchInput: 'role=textbox[name="Search by invoice number"]',
  editBtn: 'role=button[name="Edit"]',
  saveChangesBtn: 'role=button[name="Save Changes"]',

  // ---------- MBL view (post-purchase verification) ----------
  mblLink: 'role=link[name="MBL"]',
  mblSearchInput: 'role=textbox[name="Search shipment, consol, MBL"]',
  mblSearchOption: (mbl) => `role=option[name="${mbl}"]`,
  mblBuyCostTabpanel: (count) => `role=tabpanel[name="Buy / Cost (${count})"]`,
  hblLink: 'role=link[name="HBL"]',
  mblForm: 'form'
};