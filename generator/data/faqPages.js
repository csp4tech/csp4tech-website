// Questions for the country pages and for the main pages that had none
// (2 Jan 2027, asked by the owner). Country pages: added to the questions in
// data/markets.js. Other pages: build.js adds them before the last block.
// Arabic: ar/faqPages.txt. Rules: no prices, no fixed support period, training
// in Arabic or English, offices only in Beirut, Riyadh and Noida.
// Dates to check again: ZATCA (1 February 2027), UAE (31 March and 1 July
// 2027), Nigeria (1 July 2027).
module.exports = {
  "/markets/saudi-arabia": [
    { q: "How do we know which ZATCA group our company is in?", a: "Look at your sales subject to VAT in 2022, 2023, 2024 and 2025. If one of these years was above SAR 187,500, the date is 1 February 2027. Above SAR 375,000 in 2022, 2023 or 2024, the date has already passed. ZATCA also informs each company directly (checked January 2027)." },
    { q: "Can we keep our accounting program and only connect it to ZATCA?", a: "Sometimes. Ask your supplier if the program supports Phase 2, which is the direct connection with Fatoora. If it does not, we can move your invoices to Zoho Books first, and the rest of the accounts later." },
    { q: "Our shops print many small receipts. Does ZATCA include them?", a: "Yes. Sales to consumers use a simplified invoice with a QR code, and it is reported to ZATCA within 24 hours. We check that your point of sale can do this before you choose it." },
    { q: "What do you need from us to prepare ZATCA invoices?", a: "Your VAT registration details, your customers with their VAT numbers and addresses, your items with their tax, and a sample of your current invoice. We test with your real data before the first official invoice." },
  ],
  "/markets/uae": [
    { q: "Is a PDF invoice by email enough in the UAE?", a: "Not after your e-invoicing date. Invoices between businesses must then be sent as structured data through an accredited service provider. You can still give your customer a PDF as a copy." },
    { q: "Can Zoho be our e-invoicing service provider in the UAE?", a: "Yes. Zoho Software Trading LLC is on the Ministry of Finance list of accredited service providers. If you use Zoho Books, you can invoice and exchange e-invoices in the same system." },
    { q: "Do free zone companies need e-invoicing too?", a: "In general, yes. The rules cover businesses in the UAE, also when they are not registered for VAT, unless the law excludes their activity. Your tax advisor confirms if an exception applies to you." },
    { q: "What should we prepare before 31 March 2027?", a: "Choose your service provider, then complete the tax number, legal name and address of each customer. Check your items and their VAT, and decide who in your team is responsible. We can do this review with you in one session." },
  ],
  "/markets/qatar": [
    { q: "Should we wait until Qatar introduces VAT?", a: "No. VAT is not in force and has no published date, but your projects, stock and invoices need control today. If VAT starts, the tax is added to a system that already has clean data." },
    { q: "Can we see the profit of each project in Qatar?", a: "Yes. Materials, working hours, subcontractors and invoices are recorded on the project. You compare the cost with the budget during the work, and not only at the end." },
    { q: "How does the system follow retention money?", a: "The amount that the client keeps is separated from each invoice and saved on the project. At the end, you see the total to collect, so it is not forgotten." },
    { q: "Can our Qatar company send reports to a parent company abroad?", a: "Yes. Your accounts stay in riyals, and the group report can use another currency. We agree the format with the parent company before the setup." },
  ],
  "/markets/bahrain": [
    { q: "We are a small company in Bahrain. Do we need a full ERP?", a: "Usually not at the start. Zoho Books for invoices and VAT, with Zoho CRM for customers, is enough for many small teams. You add stock, HR or other apps when you need them." },
    { q: "Can we invoice in Bahraini dinars and Saudi riyals?", a: "Yes. Your accounts stay in dinars with three decimals, and an invoice can be in riyals or dollars. The exchange rate is saved with each invoice." },
    { q: "Can our shop and our website use the same stock in Bahrain?", a: "Yes. A sale in the shop or online reduces the same stock, so you do not sell an item that is finished. We check the connection with your website before the project." },
    { q: "What can we do now if Bahrain introduces electronic invoicing later?", a: "Keep complete customer names, addresses and VAT numbers, and issue every invoice from one system. Every e-invoicing project starts with this data, whatever the final rules are." },
  ],
  "/markets/egypt": [
    { q: "Can our shops and our wholesale business in Egypt use one system?", a: "Yes. Sales to companies use the electronic invoice, and sales in shops use the receipt of your point of sale. Both reduce the same stock and reach the same accounts." },
    { q: "Can we calculate the real cost of imported goods in Egyptian pounds?", a: "Yes. Freight, customs and clearance are added to the purchase, and the exchange rate is saved. You then see the real cost and the margin of each item in pounds." },
    { q: "How long does a Zoho project take for a company in Egypt?", a: "Most projects take 6 to 12 weeks. If electronic invoices are urgent, we can set up the invoicing part first and continue with the other departments." },
    { q: "Can our branches in Cairo and Alexandria see the same customers?", a: "Yes. Each branch has its own sales, stock and cash, and shares the customer list. You decide what each employee can see or change." },
  ],
  "/markets/morocco": [
    { q: "What should we prepare for electronic invoicing in Morocco?", a: "No start date is published (checked January 2027). Complete the legal name, address and tax details of your customers, and issue all invoices from one system. This work is useful even before the rules are final." },
    { q: "Can a riad, hotel or travel company in Morocco use Zoho?", a: "Yes. Enquiries, bookings, suppliers and invoices can be followed in one place, and WhatsApp messages stay with each guest. If you have a booking program, we check if it can be connected." },
    { q: "Can we follow the stock of several shops in Morocco?", a: "Yes. Each shop has its own stock, with transfers between shops and an alert when an item is low. You see the total and the detail of each place." },
    { q: "How much does a Zoho project cost in Morocco?", a: "It depends on the apps, the number of users, the data to move and the connections you need. After a free first meeting, you receive a written offer with a fixed fee. Zoho licences are separate." },
  ],
  "/markets/tunisia": [
    { q: "How do we know if El Fatoora applies to our company?", a: "Your accountant can confirm it, because the list of companies has grown over time. Ask before you choose a system. If it applies, the connection must be part of the project from the first day." },
    { q: "Can a textile or manufacturing company in Tunisia use Zoho?", a: "Yes, for orders, raw materials, finished goods, invoices and accounts. If you need detailed production planning, we also look at Odoo and tell you which one fits better." },
    { q: "Does the system show prices in dinars with three decimals?", a: "Yes. Prices, VAT and balances use three decimals in Tunisian dinars. Invoices in euros or dollars use two decimals, with the exchange rate saved." },
    { q: "How much does a Zoho project cost in Tunisia?", a: "The price follows the work: the apps, the users, the data to move and the connections. We agree the list with you in a free first meeting, and then send a fixed fee in writing." },
  ],
  "/markets/algeria": [
    { q: "Where should a trading company in Algeria start?", a: "Start with stock, invoices and customer balances, because they show results in the first weeks. Add CRM, purchases and employees after your team is comfortable with the system." },
    { q: "Is electronic invoicing required in Algeria?", a: "We found no requirement in force (checked January 2027). Your accountant confirms your case. Keep complete customer and item records, so a future change is easier." },
    { q: "Can we control several depots in Algeria from one office?", a: "Yes. Each depot has its own stock, and every transfer has a sender and a receiver. Managers see what is in Oran, Algiers or Constantine without calling." },
    { q: "How do we pay and start a project from Algeria?", a: "The project starts with a free online meeting, then a written offer with the work, the dates and the fee. Payment is by bank transfer. We explain the Zoho licences separately, before you decide." },
  ],
  "/markets/libya": [
    { q: "Can we see our real margin when the dollar rate changes?", a: "Yes. The rate of each purchase is saved with the goods. When you sell in dinars, the system compares the sale with that cost, so the margin is not a guess." },
    { q: "Can a company that serves the oil sector in Libya use Zoho?", a: "Yes. Contracts, equipment, field teams and invoices can be followed for each client or site. The details depend on your contracts, so we review a real one with you first." },
    { q: "Is electronic invoicing required in Libya?", a: "We found no national requirement (checked January 2027). Your accountant confirms the rules for your activity. The system still prints clear invoices in Arabic and English." },
    { q: "How long does a project take for a company in Libya?", a: "Most projects take 6 to 12 weeks. The time depends on the number of branches, the quality of your data and how quickly your team can test." },
  ],
  "/markets/nigeria": [
    { q: "Our turnover is below NGN 1 billion. What should we do now?", a: "Electronic invoicing is planned for you on 1 July 2027. Use the first months of the year to clean your customer and item lists and move to a system that is ready for it. Ask your tax advisor about your exact case." },
    { q: "Can we use Zoho Books in Nigeria for naira and dollar sales?", a: "Yes. Your accounts are in naira, and you can invoice or buy in dollars. The exchange rate is saved with each transaction, and the difference is calculated for you." },
    { q: "How much does ERP software cost in Nigeria?", a: "There are two parts: the Zoho licences, and our setup fee. The fee depends on the departments, the data to move and the connections. You receive it in writing, as a fixed amount, after a free first meeting." },
    { q: "Can sales teams in Lagos and Abuja work from their phones?", a: "Yes. They see customers, prices and stock on the phone, and can prepare a quote or an order during the visit. Managers see the same information in the office." },
  ],
  "/markets/kenya": [
    { q: "Do we need eTIMS if we are not registered for VAT in Kenya?", a: "Yes, in most cases. Businesses issue their invoices through eTIMS also when they are not registered for VAT. Your tax advisor confirms if an exception applies to you (checked January 2027)." },
    { q: "Can customers in Kenya pay our invoices by mobile money?", a: "It depends on the payment provider you use. We check if it connects with Zoho Books before the project. If it does not, payments can be imported and matched with the invoices." },
    { q: "Can an NGO in Kenya follow each donor and budget?", a: "Yes. Income and spending are recorded for each donor and project, and compared with the budget. The report can follow the format that your donor asks for." },
    { q: "How much does ERP software cost in Kenya?", a: "You pay for the Zoho licences and for the setup. We first agree the departments, the data and the connections, and then send a fixed setup fee in writing. The first meeting is free." },
  ],
  "/markets/ghana": [
    { q: "Who must register for VAT in Ghana in 2027?", a: "A company that sells goods registers from GHS 750,000 of yearly turnover. A company that sells services registers with no minimum. Your tax advisor confirms your case (checked January 2027)." },
    { q: "Can the system show VAT, NHIL and GETFund separately?", a: "Yes. Each one has its own line on the invoice and its own account, so your accountant sees the three amounts for the return." },
    { q: "Can a pharmacy or shop in Ghana follow expiry dates?", a: "Yes. Items can have a batch and an expiry date, and you see what expires soon. Each branch keeps its own stock on the same list." },
    { q: "How much does ERP software cost in Ghana?", a: "The cost has three possible parts: Zoho licences, our setup fee and the certified E-VAT provider. We list each one in a written offer, so you can compare before you decide." },
  ],
  "/markets/south-africa": [
    { q: "Is electronic invoicing required in South Africa?", a: "No. SARS has published a plan to introduce it in phases from 2030, after consultation (checked January 2027). Clean customer and VAT details today will make that change easier." },
    { q: "We already use the Global edition of Zoho Books. Can we move to the South Africa edition?", a: "Yes. Zoho has a migration tool for companies in South Africa that use the Global edition in rand. We check your taxes and reports before and after the change." },
    { q: "Can one system cover our companies in South Africa and other African countries?", a: "Yes. Each company keeps its own accounts, currency and tax rules. The group sees one report in rand or in dollars." },
    { q: "How much does ERP software cost in South Africa?", a: "You pay for the Zoho licences and for the setup. The setup fee follows the number of departments, the data and the connections. We send it in writing, as a fixed amount, after a free first meeting." },
  ],
  "/markets": [
    { q: "My country is not on this list. Can you still help?", a: "Often, yes. We first check your currency, tax rules and language, and if Zoho serves your country. If we are not the right company for the project, we tell you." },
    { q: "Do you visit our offices?", a: "Our offices are in Beirut, Riyadh and Noida. In other countries we work online, and a visit can be arranged and agreed in the offer." },
    { q: "Can one project cover companies in several countries?", a: "Yes. We start with one country, and then repeat the setup with the currency and tax rules of the next one. The group has one report." },
    { q: "Who confirms the tax rules of my country?", a: "Your accountant or tax advisor. We set up the system with the rules they confirm, and test it with them before the first real invoice." },
  ],
  "/solutions": [
    { q: "Which solution should we start with?", a: "Start where you lose the most time or money today. For many companies this is invoices and stock, or the follow-up of customers. We help you choose in the first meeting." },
    { q: "What is the difference between CRM and ERP?", a: "CRM follows your customers before and after the sale: calls, messages, quotes and deals. ERP connects the whole company: sales, purchases, stock, accounts and employees. CRM can be one part of an ERP." },
    { q: "Can we add another solution later?", a: "Yes. The apps share the same customers, items and accounts, so you can start with one department and add the next one when you are ready." },
    { q: "What if no ready solution fits our work?", a: "We build a custom app for that part and connect it to the rest. Before that, we check if a small change in a ready app is enough, because it costs less." },
  ],
  "/services": [
    { q: "Which service do we need if we already have Zoho?", a: "If it works but something is missing, you need customization or integration. If your team does not trust it, start with a review: we list what is wrong and correct it in order of importance." },
    { q: "Can you work on a system that another company built?", a: "Yes. We look at it first, without changing anything, and give you a list of problems with a plan. You decide what to correct." },
    { q: "Who from our company should be involved?", a: "One person who can take decisions, and one from each department who knows the daily work. They need a few hours each week, mostly to answer questions and test." },
    { q: "Do we receive a written scope before the work starts?", a: "Yes. It lists the apps, the work, the dates and the fee. If you ask for something new later, we give you its price before we do it." },
  ],
  "/zoho-products": [
    { q: "Do we need all these Zoho apps?", a: "No. Most companies use a few apps every day. We recommend the ones that solve your problem, and you can add others later in the same account." },
    { q: "Which Zoho apps do small companies use first?", a: "Usually Zoho CRM for customers and Zoho Books for invoices and accounts. A company with goods adds Zoho Inventory, and a company with a service team adds Zoho Desk." },
    { q: "Do the Zoho apps work together?", a: "Yes. A customer in Zoho CRM can have a quote, an invoice in Zoho Books and a ticket in Zoho Desk. We set up which data moves between the apps, so nothing is entered twice." },
    { q: "Can we test an app before we pay?", a: "Yes. Zoho offers free trials. Start from our website and we can help you prepare the test with your own customers and items." },
  ],
  "/ai-apps": [
    { q: "What can an AI agent do for a company like ours?", a: "It does routine work that follows clear rules: answers common questions on WhatsApp, prepares reminders for late invoices or tells you which items are low. Your team approves what matters." },
    { q: "Can the AI make a payment or send a quote alone?", a: "Only if you allow it. We normally ask for a person's approval before anything that costs money or goes to a customer. Each action is recorded." },
    { q: "Does it understand Arabic?", a: "Yes, Arabic and English, in writing. Before the launch, we test it with real questions from your customers, because local words and names matter." },
    { q: "Do we need clean data before we start with AI?", a: "You need correct data for the task, not for the whole company. For a stock agent, the items and quantities must be right. We check this first." },
  ],
  "/platforms": [
    { q: "Zoho, Odoo or Microsoft: how do we choose?", a: "Write down your daily work first: what you sell, how you store it and who approves. Then ask each platform to show the same case. We do this comparison with you and explain the result." },
    { q: "Are you an official partner of all these platforms?", a: "No. We are a Zoho Authorized Partner. For Odoo, Microsoft, Oracle, Salesforce and Shopify we offer our implementation experience, without an official partner title." },
    { q: "Can we keep our current platform and connect it to Zoho?", a: "Often, yes. Many companies keep one system and connect it to Zoho CRM or Zoho Desk. We check the connection before we promise it." },
  ],
  "/contact-us": [
    { q: "What happens after I send the form?", a: "One of our team reads your message and replies within one business day. We suggest a time for a free first meeting, online or in our office." },
    { q: "What should I prepare for the first meeting?", a: "Three things are enough: how many people will use the system, the programs you use today and the problem you want to solve first. A sample invoice or report also helps." },
    { q: "Can we talk in Arabic?", a: "Yes. We work in Arabic and English, in meetings, in writing and in training." },
    { q: "Is WhatsApp faster than the form?", a: "For a short question, yes. For a project, the form is better, because your details reach the right person from the start." },
  ],
  "/case-studies": [
    { q: "Are these projects real?", a: "Yes. They are projects for our clients. Some pages have fewer numbers than others, because we publish only what we can confirm." },
    { q: "Is there an example for our type of work?", a: "Tell us your sector and we show you the closest project or a sample system. If we have no similar project, we say so." },
    { q: "How long did these projects take?", a: "Each page gives the time when we can share it. As a guide, most of our projects take 6 to 12 weeks." },
  ],
  "/compare": [
    { q: "Are these comparisons neutral?", a: "Not completely: we are a Zoho Authorized Partner. So we also write where the other product is better, and we ask you to test both with your own work." },
    { q: "What should we compare first: price or features?", a: "Neither. Start with five tasks that your team does every day and see how each system does them. Then compare the total cost for three years, with setup and licences." },
    { q: "Can we move our data if we change system?", a: "Usually yes: customers, items, open invoices and balances. Old messages and files depend on the system you leave. We test a small part first." },
  ],
  "/solutions/accounting-mena": [
    { q: "Can one accounting system work in several countries?", a: "Yes. Each company has its own accounts, currency and tax setup in Zoho Books. The reports can be put together for the group." },
    { q: "Will our accountant need to change the way they work?", a: "A little. The accountant still decides the accounts and checks the figures. The difference is that invoices, payments and stock arrive in the accounts without typing them again." },
    { q: "When is the best time to change accounting software?", a: "The start of a year or of a tax period is the easiest, because the opening balances are clear. If an e-invoicing date is near, it is better to start earlier." },
    { q: "Do you replace our accountant?", a: "No. We set up the system, and your accountant confirms the tax rules and files the returns. We can work together from the first meeting." },
  ],
  "/locations": [
    { q: "Can I visit your office without an appointment?", a: "Please book a time first. Our team is often with clients, and with an appointment the right person is there for you." },
    { q: "Which office will manage our project?", a: "Beirut is the head office and manages most projects. For companies in Saudi Arabia, the Riyadh and Beirut teams work together." },
    { q: "Do you have an office in Dubai?", a: "No. We work with companies in the UAE online, and visits can be arranged. Our offices are in Beirut, Riyadh and Noida." },
  ],
  "/partnerships": [
    { q: "What does Zoho Authorized Partner mean?", a: "Zoho has approved CSP4TECH to sell, set up and support its products. You can ask any partner for proof, and you can see ours on this page." },
    { q: "What do ISO 9001 and ISO 27001 mean for our project?", a: "ISO 9001 is about following the same quality steps in each project. ISO 27001 is about protecting information. You can ask us for both certificates." },
    { q: "Is it better to buy Zoho from a partner or from Zoho directly?", a: "You use the same product in both cases. With a partner, someone who knows your business helps you choose the licences, set them up and train your team." },
  ],
  "/ecosystem": [
    { q: "Can Zoho connect to a program that is not on this map?", a: "Often, yes, if the program has an API or can export files. We check its documents first and tell you what is possible." },
    { q: "What happens if a connection stops working?", a: "The records wait and are sent again when the connection is back, if the other system allows it. We also set up a message that tells you when something fails." },
    { q: "Are the companies on this map your partners?", a: "No. The logos show the tools that we can connect. Our official partnership is with Zoho." },
  ],
};
Object.assign(module.exports, require("./faqPagesMore"));
