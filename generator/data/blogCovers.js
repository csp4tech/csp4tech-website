// Which category label and which official logos each blog cover shows.
// Rules are checked in order against the post's slug; first match wins.
// Paths are relative to generator/assets/.
const L = (n) => `logos/${n}`;
const P = (n) => `platform-logos/${n}`;

const RULES = [
  [/best-pos-systems/, "POS systems in Lebanon", [L("pos.svg"), L("inventory.svg"), L("books.svg")]],
  [/best-accounting-software-lebanon/, "Accounting in Lebanon", [L("books.svg"), P("odoo-mark.svg")]],
  [/best-crm-software-saudi/, "CRM in Saudi Arabia", [L("crm.svg"), P("odoo-mark.svg"), P("microsoft.svg")]],
  [/best-erp-software-uae/, "ERP in the UAE", [L("one.png"), P("odoo-mark.svg"), P("microsoft.svg")]],
  [/microsoft-dynamics/, "Zoho vs Microsoft", [L("one.png"), P("microsoft.svg")]],
  [/whats-new-in-zoho/, "What's new in Zoho", [L("zia.svg"), L("one.png"), L("cliq.svg")]],
  [/top-business-software/, "Software in Lebanon", [L("crm.svg"), L("books.svg"), L("people.svg")]],
  [/zatca|uae-vat|egypt-e-invoicing|vat-multicurrency/, "E-invoicing & VAT", [L("books.svg"), L("invoice.svg")]],
  [/iraq-dinar/, "Multi-currency accounting", [L("books.svg")]],
  [/zoho-vs-odoo/, "Zoho vs Odoo", [L("one.png"), P("odoo-mark.svg")]],
  [/netsuite/, "Zoho One vs NetSuite", [L("one.png"), P("oracle-mark.svg")]],
  [/salesforce/, "Zoho CRM vs Salesforce", [L("crm.svg"), P("salesforce.svg")]],
  [/hubspot/, "Zoho CRM vs HubSpot", [L("crm.svg")]],
  [/quickbooks/, "Zoho Books", [L("books.svg")]],
  [/bamboohr|hr-payroll|zoho-people/, "HR & payroll", [L("people.svg"), L("payroll.svg"), L("recruit.png")]],
  [/zendesk|zoho-desk|helpdesk/, "Customer support", [L("desk.svg")]],
  [/zia|ai-in-zoho/, "AI in Zoho", [L("zia.svg"), L("crm.svg"), L("salesiq.svg")]],
  [/restaurants|catering/, "ERP for food businesses", [L("inventory.svg"), L("books.svg"), L("people.svg")]],
  [/zoho-tables/, "Zoho One", [L("one.png"), L("creator.svg")]],
  [/expense/, "Zoho Expense", [L("expense.png"), L("books.svg")]],
  [/zoho-one|what-is-zoho-one|service-companies/, "Zoho One", [L("one.png"), L("crm.svg"), L("projects.svg")]],
  [/how-to-choose-a-crm/, "Choosing a CRM", [L("crm.svg"), L("bigin.png")]],
  [/automation-lead/, "CRM automation", [L("crm.svg"), L("bigin.png"), L("salesiq.svg")]],
  [/whatsapp/, "WhatsApp + Zoho CRM", [L("crm.svg"), L("salesiq.svg")]],
  [/inventory|distribution|retail/, "Inventory & distribution", [L("inventory.svg"), L("books.svg")]],
  [/analytics/, "Zoho Analytics", [L("analytics.svg")]],
  [/campaigns|email-marketing/, "Email marketing", [L("campaigns.svg")]],
  [/projects/, "Zoho Projects", [L("projects.svg")]],
  [/zoho-sign/, "Zoho Sign", [L("sign.svg")]],
  [/recruit/, "Zoho Recruit", [L("recruit.png")]],
  [/zoho-mail/, "Zoho Mail", [L("mail.svg")]],
  [/feedback|survey/, "Customer feedback", [L("survey.svg")]],
  [/subscriptions|billing/, "Recurring billing", [L("billing.svg")]],
  [/creator/, "Zoho Creator", [L("creator.svg")]],
  [/partner/, "Choosing a Zoho partner", [L("one.png")]],
  [/accounting|books/, "Zoho Books", [L("books.svg")]],
  [/crm/, "Zoho CRM", [L("crm.svg")]],
];

function coverFor(post) {
  for (const [re, tag, logos] of RULES) if (re.test(post.slug)) return { tag, logos };
  return { tag: "Zoho guide", logos: [L("one.png")] };
}

module.exports = { coverFor };
