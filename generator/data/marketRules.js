// Tax, e-invoicing and payroll facts for each MENA country page (/markets/*).
// Merged into data/markets.js by slug. Arabic texts: data/ar/rules.txt.
//
// Sources, read on 28 December 2026: PwC Worldwide Tax Summaries (linked on
// each page) for VAT, social security and corporate tax; national e-invoicing
// dates from the tax authorities' announcements. Re-check before editing a
// figure, and change `asOf` when you do. Syria has no table: no reliable source.
module.exports = {
  "saudi-arabia": {
    "atAGlance": [
      [
        "Best for",
        "Companies in Riyadh, Jeddah and Dammam that need sales, accounts and salaries in one system that follows Saudi rules."
      ],
      [
        "Invoices and tax",
        "Arabic and English invoices in riyals with 15% VAT, connected to ZATCA for the phase that applies to you."
      ],
      [
        "Salaries",
        "The Saudi edition of Zoho Payroll covers GOSI, the Mudad wage file and end-of-service benefits."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Saudi Arabia",
      "sourceUrl": "https://taxsummaries.pwc.com/saudi-arabia/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "15%"
        ],
        [
          "E-invoicing",
          "Mandatory (ZATCA, Fatoora). Phase 2 is applied in waves: Wave 25 covers revenue above SAR 187,500 and connects by 1 February 2027."
        ],
        [
          "Corporate income tax",
          "20% on the share of foreign owners. Saudi and GCC owners pay Zakat instead."
        ],
        [
          "Social security",
          "GOSI for Saudi staff on the old system: 11.75% employer and 9.75% employee, up to SAR 45,000 a month. Staff on the new system pay higher rates. Other nationalities: 2% employer."
        ]
      ]
    },
    "faqs": [
      {
        "q": "What is the VAT rate in Saudi Arabia?",
        "a": "The standard rate is 15% (checked December 2026). We set the tax on each item and service in Zoho Books, and test your invoices before you start."
      }
    ]
  },
  "uae": {
    "atAGlance": [
      [
        "Best for",
        "Mainland and free zone companies in Dubai, Abu Dhabi and Sharjah, including groups with several licences."
      ],
      [
        "Invoices and tax",
        "Accounts in dirhams with 5% VAT, corporate tax records and customer data prepared for e-invoicing in 2027."
      ],
      [
        "Salaries",
        "The UAE edition of Zoho Payroll prepares the WPS file, gratuity and pensions for nationals."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for the UAE",
      "sourceUrl": "https://taxsummaries.pwc.com/united-arab-emirates/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "5%"
        ],
        [
          "VAT registration",
          "Required above AED 375,000 of yearly taxable supplies, optional from AED 187,500"
        ],
        [
          "E-invoicing",
          "Starts on 1 January 2027 for companies with revenue of AED 50 million or more, and on 1 July 2027 for other businesses."
        ],
        [
          "Corporate income tax",
          "9% on taxable profit above AED 375,000"
        ],
        [
          "Social security",
          "Pension contributions apply to UAE nationals, through GPSSA or the Abu Dhabi fund. Most other staff receive an end-of-service gratuity."
        ]
      ]
    },
    "faqs": [
      {
        "q": "What are the VAT and corporate tax rates in the UAE?",
        "a": "VAT is 5%, and corporate tax is 9% on taxable profit above AED 375,000 (checked December 2026). We prepare both in Zoho Books for your tax advisor to review."
      }
    ]
  },
  "qatar": {
    "atAGlance": [
      [
        "Best for",
        "Contractors, service companies and suppliers in Doha that invoice by project."
      ],
      [
        "Invoices and tax",
        "Accounts in riyals, progress invoices and retention, with tax fields ready if VAT starts."
      ],
      [
        "Salaries",
        "The Qatar edition of Zoho Payroll covers the wage file and end-of-service benefits."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Doha, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Qatar",
      "sourceUrl": "https://taxsummaries.pwc.com/qatar/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "Not in force. A 5% rate is expected if Qatar introduces it."
        ],
        [
          "E-invoicing",
          "A law is in preparation. No start date has been published."
        ],
        [
          "Corporate income tax",
          "10%, with a higher rate for petroleum operations"
        ],
        [
          "Social security",
          "Contributions are paid for Qatari employees only."
        ]
      ]
    },
    "faqs": [
      {
        "q": "Is electronic invoicing required in Qatar?",
        "a": "Not yet (checked December 2026). A law is in preparation and no start date has been published. We keep your customer and item data complete, so your system is ready."
      },
      {
        "q": "What is the corporate tax rate in Qatar?",
        "a": "The general rate is 10%, with a higher rate for petroleum operations. Ownership can change what a company pays, so your tax advisor confirms your case."
      }
    ]
  },
  "kuwait": {
    "atAGlance": [
      [
        "Best for",
        "Retailers, importers and showrooms with several branches and warehouses."
      ],
      [
        "Invoices and tax",
        "Prices and accounts in dinars to three decimals. No VAT today, and it can be added later without starting again."
      ],
      [
        "Salaries",
        "The Kuwait edition of Zoho Payroll covers the wage file, PIFSS and end-of-service pay."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Kuwait City, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Kuwait",
      "sourceUrl": "https://taxsummaries.pwc.com/kuwait/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "Not in force"
        ],
        [
          "E-invoicing",
          "No tax requirement announced"
        ],
        [
          "Corporate income tax",
          "15% on the profits of foreign companies"
        ],
        [
          "Social security",
          "PIFSS for Kuwaiti staff: 11.5% employer and 8% employee, up to KWD 2,750 a month, plus 2.5% from the employee up to KWD 1,500. Other staff receive an end-of-service indemnity."
        ]
      ]
    },
    "faqs": [
      {
        "q": "What are the PIFSS rates in Kuwait?",
        "a": "For Kuwaiti staff, the employer pays 11.5% and the employee 8% of the salary up to KWD 2,750 a month. The employee also pays 2.5% up to KWD 1,500 (checked December 2026)."
      }
    ]
  },
  "bahrain": {
    "atAGlance": [
      [
        "Best for",
        "Trading, service and holding companies in Manama that want a system one person can manage."
      ],
      [
        "Invoices and tax",
        "10% VAT, dinars to three decimals and the figures for your VAT return."
      ],
      [
        "Salaries",
        "The Bahrain edition of Zoho Payroll covers the wage file, SIO and end-of-service amounts."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Manama, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Bahrain",
      "sourceUrl": "https://taxsummaries.pwc.com/bahrain/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "10%"
        ],
        [
          "VAT registration",
          "Required above BHD 37,500 of yearly taxable sales, optional from BHD 18,750"
        ],
        [
          "E-invoicing",
          "Not mandatory. No start date has been announced."
        ],
        [
          "Corporate income tax",
          "None for most companies. Oil companies pay 46%, and large multinational groups may pay a 15% top-up tax."
        ],
        [
          "Social security",
          "SIO, employer share: 18% for Bahraini staff and 3% for other staff, up to BHD 4,000 a month."
        ]
      ]
    },
    "faqs": [
      {
        "q": "When must a company register for VAT in Bahrain?",
        "a": "When yearly taxable sales pass BHD 37,500. Registration is optional from BHD 18,750 (checked December 2026)."
      },
      {
        "q": "Is electronic invoicing required in Bahrain?",
        "a": "No. No start date has been announced (checked December 2026). We prepare your invoice data so a later change is simple."
      }
    ]
  },
  "oman": {
    "atAGlance": [
      [
        "Best for",
        "Contractors, oilfield and field service companies in Muscat, Sohar and Salalah."
      ],
      [
        "Invoices and tax",
        "5% VAT and rials to three decimals, with your data prepared for Fawtara before your 2027 date."
      ],
      [
        "Salaries",
        "Employee files, leave and attendance in Zoho People. We confirm the best way to calculate salaries before the project starts."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Muscat, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Oman",
      "sourceUrl": "https://taxsummaries.pwc.com/oman/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "5%"
        ],
        [
          "VAT registration",
          "Required above OMR 38,500 of yearly supplies, optional from OMR 19,250"
        ],
        [
          "E-invoicing",
          "Fawtara starts on 1 April 2027 for yearly supplies above OMR 5 million, and on 1 October 2027 for other VAT-registered companies."
        ],
        [
          "Corporate income tax",
          "15%"
        ],
        [
          "Social security",
          "For Omani staff: 14.5% employer and 8% employee. Several parts are limited to OMR 3,000 a month."
        ]
      ]
    },
    "faqs": [
      {
        "q": "When must a company register for VAT in Oman?",
        "a": "When yearly supplies pass OMR 38,500. Registration is optional from OMR 19,250, and the VAT rate is 5% (checked December 2026)."
      },
      {
        "q": "What are the social security rates for Omani staff?",
        "a": "The employer pays 14.5% and the employee 8%, and several parts are limited to OMR 3,000 a month (checked December 2026)."
      }
    ]
  },
  "iraq": {
    "atAGlance": [
      [
        "Best for",
        "Distributors, traders and service companies with branches in Baghdad, Erbil and Basra."
      ],
      [
        "Invoices and tax",
        "Invoices in dinars and dollars with the rate saved on each one, and sales tax on the items that need it."
      ],
      [
        "Salaries",
        "A salary sheet with tax and social security, built for you in Zoho Creator."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your branches, in Arabic and English, with visits by arrangement. Rules in the Kurdistan Region can differ, so we confirm them with your accountant."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Iraq",
      "sourceUrl": "https://taxsummaries.pwc.com/iraq/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "No general VAT. Sales tax applies to some items, such as 10% in first-class hotels and restaurants, 15% on cars and travel tickets, and 20% on mobile cards and internet."
        ],
        [
          "E-invoicing",
          "No national requirement found"
        ],
        [
          "Corporate income tax",
          "15%, and 35% for certain oil and gas companies"
        ],
        [
          "Social security",
          "12% employer and 5% employee. The employer share is 25% for companies in the higher category, such as oil and gas."
        ]
      ]
    },
    "faqs": [
      {
        "q": "Does Iraq have VAT?",
        "a": "There is no general VAT (checked December 2026). Sales tax applies to some items, such as first-class hotels and restaurants, cars, travel tickets, mobile cards and internet."
      },
      {
        "q": "What are the social security rates in Iraq?",
        "a": "The employee pays 5%. The employer pays 12%, or 25% in the higher category that usually includes oil and gas companies (checked December 2026)."
      }
    ]
  },
  "jordan": {
    "atAGlance": [
      [
        "Best for",
        "Service, technology and project companies in Amman with clients in Jordan and abroad."
      ],
      [
        "Invoices and tax",
        "Accounts in dinars with 16% sales tax, and a clear plan for sending invoices to JoFotara."
      ],
      [
        "Salaries",
        "Employee files, leave and attendance in Zoho People, with the salary calculation agreed with your accountant."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Amman, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Jordan",
      "sourceUrl": "https://taxsummaries.pwc.com/jordan/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "General sales tax",
          "16%"
        ],
        [
          "E-invoicing",
          "Mandatory. Since 1 April 2025, purchases must be supported by JoFotara invoices to be deducted."
        ],
        [
          "Corporate income tax",
          "20% for most companies, 24% for telecom, insurance, mining and electricity, and 35% for banks, plus the national contribution"
        ],
        [
          "Social security",
          "14.25% employer and 7.5% employee"
        ]
      ]
    },
    "faqs": [
      {
        "q": "What are the social security rates in Jordan?",
        "a": "The employer pays 14.25% and the employee 7.5% (checked December 2026)."
      },
      {
        "q": "What is the corporate tax rate in Jordan?",
        "a": "It is 20% for most activities, 24% for sectors such as telecom, insurance and mining, and 35% for banks. A national contribution is added."
      }
    ]
  },
  "egypt": {
    "atAGlance": [
      [
        "Best for",
        "Traders, manufacturers and exporters in Cairo and Alexandria that send electronic invoices."
      ],
      [
        "Invoices and tax",
        "14% VAT in Egyptian pounds, item codes and e-invoices through a certified connector."
      ],
      [
        "Salaries",
        "Employee files, leave and attendance in Zoho People, with the salary calculation agreed with your accountant."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Cairo, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Egypt",
      "sourceUrl": "https://taxsummaries.pwc.com/egypt/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "14%, with 5% on machinery and equipment for production lines"
        ],
        [
          "VAT registration",
          "Required above EGP 500,000 of yearly turnover"
        ],
        [
          "E-invoicing",
          "Mandatory between companies through the Egyptian Tax Authority. E-receipts for shops are being applied in stages."
        ],
        [
          "Corporate income tax",
          "22.5%"
        ],
        [
          "Social security",
          "Employer share: 18.75% of the insured salary"
        ]
      ]
    },
    "faqs": [
      {
        "q": "What is the VAT rate in Egypt, and who must register?",
        "a": "The standard rate is 14%, and registration is required above EGP 500,000 of yearly turnover (checked December 2026)."
      }
    ]
  },
  "morocco": {
    "atAGlance": [
      [
        "Best for",
        "Service companies, exporters and tourism businesses in Casablanca, Rabat and Marrakech."
      ],
      [
        "Invoices and tax",
        "Accounts in dirhams with 20% and 10% VAT, and invoices in euros or dollars for clients abroad."
      ],
      [
        "Salaries",
        "Employee files, leave and attendance in Zoho People, with the salary calculation agreed with your accountant."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Casablanca, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Morocco",
      "sourceUrl": "https://taxsummaries.pwc.com/morocco/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "20% standard and 10% reduced"
        ],
        [
          "E-invoicing",
          "Planned. No start date has been published."
        ],
        [
          "Corporate income tax",
          "20% for most companies, and 35% for the largest profits"
        ],
        [
          "Social security",
          "CNSS, employer: 6.40% family allowances, 8.98% social benefits up to MAD 6,000 and 4.11% medical. Employee: 4.48% up to MAD 6,000 and 2.26% medical."
        ],
        [
          "Other payroll taxes",
          "Professional training tax: 1.60%, employer"
        ]
      ]
    },
    "faqs": [
      {
        "q": "What are the VAT rates in Morocco in 2026?",
        "a": "The standard rate is 20%, with a reduced rate of 10% for some goods and services (checked December 2026)."
      },
      {
        "q": "What are the CNSS rates in Morocco?",
        "a": "The employer pays 6.40% for family allowances, 8.98% for social benefits up to MAD 6,000 a month and 4.11% for medical cover. The employee pays 4.48% up to MAD 6,000 and 2.26% for medical cover."
      }
    ]
  },
  "tunisia": {
    "atAGlance": [
      [
        "Best for",
        "Exporters, service companies and manufacturers in Tunis, Sfax and Sousse."
      ],
      [
        "Invoices and tax",
        "Accounts in Tunisian dinars with 19%, 13% and 7% VAT, and exchange differences on invoices abroad."
      ],
      [
        "Salaries",
        "Employee files, leave and attendance in Zoho People, with the salary calculation agreed with your accountant."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Tunis, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Tunisia",
      "sourceUrl": "https://taxsummaries.pwc.com/tunisia/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "19% standard, with reduced rates of 13% and 7%"
        ],
        [
          "E-invoicing",
          "Required for a growing list of companies through the national platform, El Fatoora"
        ],
        [
          "Corporate income tax",
          "20% general rate"
        ],
        [
          "Social security",
          "CNSS: 17.07% employer and 9.68% employee"
        ],
        [
          "Other payroll taxes",
          "Vocational training tax: 2% of gross salaries, or 1% for manufacturing companies"
        ]
      ]
    },
    "faqs": [
      {
        "q": "What are the VAT rates in Tunisia?",
        "a": "The standard rate is 19%, with reduced rates of 13% and 7% (checked December 2026)."
      },
      {
        "q": "What are the CNSS rates in Tunisia?",
        "a": "The employer pays 17.07% and the employee 9.68%, both including 0.5% for unemployment insurance (checked December 2026)."
      }
    ]
  },
  "algeria": {
    "atAGlance": [
      [
        "Best for",
        "Importers, distributors and manufacturers in Algiers and Oran moving from older software."
      ],
      [
        "Invoices and tax",
        "Accounts in dinars with 19% and 9% VAT, and purchases in euros or dollars."
      ],
      [
        "Salaries",
        "Employee files, leave and attendance in Zoho People, with the salary calculation agreed with your accountant."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Algiers, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Algeria",
      "sourceUrl": "https://taxsummaries.pwc.com/algeria/corporate/other-taxes",
      "note": "The PwC page for Algeria was last reviewed in July 2025, so confirm the current rates. E-invoicing status was checked separately in December 2026. Your accountant confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "19% standard and 9% reduced"
        ],
        [
          "E-invoicing",
          "No requirement in force"
        ],
        [
          "Social security",
          "26% employer and 9% employee, on the gross salary"
        ],
        [
          "Other payroll taxes",
          "Training tax 1% and apprenticeship tax 1% of payroll cost, employer"
        ]
      ]
    },
    "faqs": [
      {
        "q": "What are the VAT rates in Algeria?",
        "a": "The standard rate is 19%, with a reduced rate of 9% for some basic items. Your accountant confirms the rate for your products."
      },
      {
        "q": "What are the social security rates in Algeria?",
        "a": "The employer pays 26% and the employee 9% of the gross salary. The employer also pays 1% training tax and 1% apprenticeship tax."
      }
    ]
  },
  "libya": {
    "atAGlance": [
      [
        "Best for",
        "Importers, distributors and service companies in Tripoli, Benghazi and Misrata."
      ],
      [
        "Invoices and tax",
        "Accounts in dinars and dollars. There is no VAT, and stamp duty on contracts can be recorded."
      ],
      [
        "Salaries",
        "Employee files, leave and attendance in Zoho People, with the salary calculation agreed with your accountant."
      ],
      [
        "How long it takes",
        "Most projects take 6 to 12 weeks, from the first workshop to daily use. You approve a plan with dates before the work starts."
      ],
      [
        "How we work",
        "Online with your team in Tripoli and Benghazi, in Arabic and English, with visits by arrangement."
      ]
    ],
    "compliance": {
      "asOf": "December 2026",
      "sourceLabel": "PwC tax summary for Libya",
      "sourceUrl": "https://taxsummaries.pwc.com/libya/corporate/other-taxes",
      "note": "E-invoicing status was checked separately in December 2026. This table is a guide: your accountant or tax advisor confirms what applies to your company before the system goes live.",
      "rows": [
        [
          "VAT",
          "None"
        ],
        [
          "E-invoicing",
          "No national requirement found"
        ],
        [
          "Stamp duty",
          "1% on service and supply contracts, and 0.1% on subcontracts"
        ],
        [
          "Corporate income tax",
          "20%"
        ],
        [
          "Social security",
          "Libyan companies: 14.35% employer and 5.125% employee. Foreign branches: 15.375% employer. Paid within ten days after the end of the month."
        ]
      ]
    },
    "faqs": [
      {
        "q": "Does Libya have VAT?",
        "a": "No (checked December 2026). Stamp duty applies to contracts instead: 1% on service and supply contracts, and 0.1% on subcontracts."
      },
      {
        "q": "What are the social security rates in Libya?",
        "a": "In a Libyan company, the employer pays 14.35% and the employee 5.125%. Both are paid within ten days after the end of the month (checked December 2026)."
      }
    ]
  }
};
