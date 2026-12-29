// Moving from Excel or an old program to Zoho Books (Lebanon).
// Zoho facts checked on 29 December 2026 in Zoho's own help pages: order of
// import, file types (CSV, TSV, XLS), 1 MB limit for the opening balance file,
// inventory start date equal to the opening balance date, trial balance on the
// migration date. The example figures are ours. No prices.
module.exports = [
  {
    slug: "move-from-excel-or-old-software-to-zoho-books",
    metaTitle: "Move from Excel or Old Accounting Software to Zoho Books",
    metaDescription: "How a company in Lebanon moves from Excel or an old accounting program to Zoho Books: what to move, the right order, opening balances and the final check.",
    title: "How to Move from Excel or Old Accounting Software to Zoho Books",
    featured: true,
    date: "2026-12-29",
    readTime: "5 min read",
    excerpt: "What to move and what to leave, the best day to start, the right order for your data, and the check that tells you the new books are correct.",
    body: [
      { p: "To move to Zoho Books, choose one start date, clean your lists, and bring in your accounts, customers, suppliers and items. Then enter the balances of that date and compare them with your old system. You usually don't need to move years of old transactions. The move is finished when the main totals are the same in both systems." },

      { h2: "Signs that it is time to move" },
      { ul: [
        "Two people have two versions of the same Excel file.",
        "You wait until the end of the month to know who owes you money.",
        "Dollars and pounds are mixed in one column, and nobody remembers the exchange rate used.",
        "Only one person knows how the old program works.",
        "The program runs on one computer, and nobody has tested the backup.",
      ] },

      { h2: "What to move and what to leave" },
      { table: { cols: ["Your data", "What we advise"], rows: [
        ["Accounts", "Move them, after your accountant agrees on the list"],
        ["Customers and suppliers", "Move the active ones and everyone with a balance"],
        ["Items and stock", "Move the items you still sell, with the counted quantity and cost"],
        ["Unpaid invoices and bills", "Move each one, so you can follow and collect it"],
        ["Bank and cash accounts", "Move the balance of the start date, after matching it with the bank"],
        ["Paid invoices of past years", "Leave them in the old system and keep it open to read"],
      ] } },
      { p: "If you want to compare this year with last year, you can add monthly totals for each account. This gives you the reports without thousands of old invoices." },

      { h2: "Which day should you start?" },
      { p: "The first day of your financial year is the easiest, because the closing balances of the old year become the opening balances of the new one. If you can't wait, choose the first day of a VAT quarter. Then one VAT return comes from one system only." },
      { p: "Avoid a start in the middle of a month, and avoid your busiest season." },

      { h2: "The right order" },
      { p: "Zoho Books needs some data before other data. For example, an invoice needs its customer and its item. We use this order:" },
      { ol: [
        "<strong>Company settings:</strong> main currency, financial year, VAT number and the 11% VAT rate.",
        "<strong>Chart of accounts:</strong> agreed with your accountant, with main accounts before sub-accounts.",
        "<strong>Bank and cash accounts:</strong> one for each currency, for example a dollar cash box and a pound cash box.",
        "<strong>Customers and suppliers:</strong> with their currency, VAT number and payment terms.",
        "<strong>Items:</strong> with unit, price and VAT. The stock start date must be the same as the opening balance date.",
        "<strong>Unpaid invoices and bills:</strong> with their original number and date.",
        "<strong>Opening balances:</strong> all other accounts, from the trial balance of the start date.",
      ] },
      { p: "Files must be CSV, TSV or XLS. If your old program can only print, ask its supplier for an export before you stop paying for it." },

      { h2: "Clean before you import" },
      { ul: [
        "Merge customers who appear twice under two spellings, in Arabic and in English.",
        "Give each customer one main currency and check the VAT number.",
        "Count your stock. The quantity in the old system is often not the real one.",
        "Close old small balances with your accountant's agreement.",
        "Write the exchange rate you use for the opening balances, and use it everywhere.",
      ] },

      { h2: "The check that matters most" },
      { p: "Before anyone starts to work, compare the two systems on the start date. Here is an example:" },
      { table: { cols: ["Total on the start date", "Old system", "Zoho Books", "Difference"], rows: [
        ["Customers owe us", "$48,200", "$48,200", "$0"],
        ["We owe suppliers", "$31,750", "$31,750", "$0"],
        ["Bank and cash", "$22,400", "$22,400", "$0"],
        ["Stock", "$64,900", "$64,300", "$600"],
      ], note: "Sample figures. Here the stock is not correct yet, so the company doesn't start until the $600 is explained." } },
      { p: "Ask your accountant to confirm this page in writing. It protects both of you when a question comes later." },

      { h2: "Four mistakes that cost time" },
      { ul: [
        "<strong>Counting the same debt twice:</strong> the customer's total balance is entered, and then the unpaid invoices are added on top. Choose one method.",
        "<strong>Importing everything:</strong> ten years of old data brings ten years of old mistakes.",
        "<strong>Working in two systems for months:</strong> one short comparison period is enough. After it, only one system is correct.",
        "<strong>Training at the end:</strong> let the team practise with real invoices before the start date.",
      ] },

      { h2: "When you should not move yet" },
      { p: "Wait if nobody can agree on the current balances, or if your accountant has not seen the new list of accounts. Correct this first. New software shows a problem faster, but it does not solve it. If you need production planning, look at a full ERP system instead of accounting software only." },

      { h2: "How we help" },
      { p: "We review your files, clean them with your team, do a trial import and compare the totals with you before the real start. Then we train your team on your own data, in Arabic or English. See our <a href=\"/services/zoho-migration\">data migration service</a> and <a href=\"/solutions/zoho-books-lebanon\">Zoho Books in Lebanon</a>. If you are still choosing a program, read <a href=\"/blog/best-accounting-software-lebanon\">our guide to accounting software in Lebanon</a>." },

      { h2: "Common questions" },
      { p: "<strong>Do we lose our old data?</strong> No. Keep the old system or a full export to read. Ask your accountant how many years you must keep it." },
      { p: "<strong>Can we keep dollars and pounds?</strong> Yes. Zoho Books keeps one main currency and records invoices and payments in others, with the exchange rate of each one." },
      { p: "<strong>Can we work during the move?</strong> Yes. You continue in the old system until the start date. The trial import happens beside your daily work." },
      { p: "<strong>Does Zoho Books work in Arabic?</strong> You can send invoices in Arabic and English. We set up the design with you." },
    ],
  },
];
