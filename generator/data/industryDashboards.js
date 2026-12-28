// GENERATED from the "CSP Zoho Vibe mini-apps" design canvas by a one-off
// script. One record per business dashboard. Edit the canvas and regenerate
// rather than hand-editing, except for small text fixes.
module.exports = [
{
"name": "Hospitals",
"tagline": "Beds, admissions and departments, live.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLINICAL",
"items": [
{
"name": "Patients",
"count": "1284"
},
{
"name": "Admissions",
"count": "31"
},
{
"name": "Appointments",
"count": null
},
{
"name": "Doctors",
"count": null
},
{
"name": "Wards & Beds",
"count": "46"
}
]
},
{
"label": "CARE",
"items": [
{
"name": "Medical Records",
"count": null
},
{
"name": "Lab Orders",
"count": "12"
},
{
"name": "Pharmacy",
"count": null
},
{
"name": "Surgeries",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Insurance Claims",
"count": "23"
},
{
"name": "Billing",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Patient",
"headline": "Every bed, every patient, every department.",
"sub": "Admissions, discharges, bed capacity and claims across the hospital.",
"kpis": [
{
"label": "Admitted today",
"value": "31",
"note": "+4 vs yesterday"
},
{
"label": "Occupied beds",
"value": "212",
"note": "82% occupancy"
},
{
"label": "ER waiting",
"value": "14",
"note": "Avg wait 18 min"
},
{
"label": "Surgeries",
"value": "9",
"note": "Scheduled today"
},
{
"label": "Claims due",
"value": "$86K",
"note": "23 files"
}
],
"layout": "bars",
"chartTitle": "Admissions vs discharges",
"legend": [
{
"name": "Admissions",
"color": "#2563EB"
},
{
"name": "Discharges",
"color": "#94A3B8"
}
],
"chartTip": "Today · 385",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Department load",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Emergency",
"value": "91% full",
"pct": "91",
"color": "#2563EB"
},
{
"name": "ICU",
"value": "86% full",
"pct": "86",
"color": "#059669"
},
{
"name": "Maternity",
"value": "78% full",
"pct": "78",
"color": "#F59E0B"
},
{
"name": "Surgery",
"value": "54% full",
"pct": "54",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "LAB",
"metric": "Results ready",
"value": "42",
"color": "#2563EB"
},
{
"label": "PHARMACY",
"metric": "Low-stock drugs",
"value": "6",
"color": "#C2410C"
},
{
"label": "FEEDBACK",
"metric": "Patient rating",
"value": "4.6",
"color": "#047857"
}
],
"code": "HW-01",
"industry": "healthcare",
"slug": "hospitals",
"company": "Mount Lebanon General",
"chartSvg": "<svg aria-label=\"Admissions vs discharges trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,106 L87,114 L173,120 L260,106 L347,89 L433,97 L520,86 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,133 87,141 173,139 260,118 347,103 433,110 520,97\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,106 87,114 173,120 260,106 347,89 433,97 520,86\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Medical Clinics",
"tagline": "Appointments, patients and follow-ups.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "FRONT DESK",
"items": [
{
"name": "Appointments",
"count": "48"
},
{
"name": "Patients",
"count": null
},
{
"name": "Walk-ins",
"count": "7"
},
{
"name": "Waiting List",
"count": null
}
]
},
{
"label": "DOCTORS",
"items": [
{
"name": "Doctors",
"count": null
},
{
"name": "Schedules",
"count": null
},
{
"name": "Consultations",
"count": null
},
{
"name": "Prescriptions",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Insurance Claims",
"count": "5"
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Appointment",
"headline": "Run a full day of visits without delays.",
"sub": "Bookings, waiting room, doctor schedules and follow-up reminders.",
"kpis": [
{
"label": "Visits today",
"value": "48",
"note": "6 slots left"
},
{
"label": "Walk-ins",
"value": "7",
"note": "Avg wait 12 min"
},
{
"label": "No-shows",
"value": "3",
"note": "6% this week"
},
{
"label": "Follow-ups",
"value": "21",
"note": "Due this week"
},
{
"label": "Revenue",
"value": "$3,840",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Visits per day",
"legend": [
{
"name": "Booked",
"color": "#2563EB"
},
{
"name": "Walk-ins",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Doctors on duty",
"listCount": "4 today",
"rows": [
{
"initial": "DR",
"avatarBg": "#F472B6",
"name": "Dr. Rami Khoury",
"meta": "Cardiology · 14 visits",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "DL",
"avatarBg": "#60A5FA",
"name": "Dr. Lina Saab",
"meta": "Pediatrics · 11 visits",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "DO",
"avatarBg": "#34D399",
"name": "Dr. Omar Hajj",
"meta": "General · 16 visits",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "DM",
"avatarBg": "#FBBF24",
"name": "Dr. Maya Fares",
"meta": "Dermatology · 7 visits",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "REMINDERS",
"metric": "SMS sent today",
"value": "62",
"color": "#2563EB"
},
{
"label": "LAB",
"metric": "Results to review",
"value": "9",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Google reviews",
"value": "4.8",
"color": "#047857"
}
],
"code": "HW-02",
"industry": "healthcare",
"slug": "medical-clinics",
"company": "Hamra Family Clinic",
"chartSvg": "<svg aria-label=\"Visits per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"20\" x=\"12\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"20\" x=\"34\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"20\" x=\"77\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"20\" x=\"99\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"20\" x=\"142\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"20\" x=\"164\" y=\"171\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"207\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"20\" x=\"229\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"272\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"294\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"20\" x=\"337\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"20\" x=\"359\" y=\"141\"></rect><rect fill=\"#2563EB\" height=\"120\" rx=\"3\" width=\"20\" x=\"402\" y=\"80\"></rect><rect fill=\"#CBD5E1\" height=\"70\" rx=\"3\" width=\"20\" x=\"424\" y=\"130\"></rect><rect fill=\"#2563EB\" height=\"116\" rx=\"3\" width=\"20\" x=\"467\" y=\"84\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"20\" x=\"489\" y=\"137\"></rect></svg>",
"donutSvg": null
},
{
"name": "Dentists",
"tagline": "Chairs, treatments and recalls in one view.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PATIENTS",
"items": [
{
"name": "Patients",
"count": "2140"
},
{
"name": "Appointments",
"count": "26"
},
{
"name": "Recalls",
"count": "34"
},
{
"name": "Treatment Plans",
"count": null
}
]
},
{
"label": "CLINIC",
"items": [
{
"name": "Dentists",
"count": null
},
{
"name": "Chairs",
"count": null
},
{
"name": "Lab Cases",
"count": "8"
},
{
"name": "X-rays",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Installments",
"count": "12"
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Patient",
"headline": "Appointments, treatment plans and payments in one view.",
"sub": "Appointments, treatment plans, recalls and payments by dentist.",
"kpis": [
{
"label": "Appointments",
"value": "26",
"note": "Today"
},
{
"label": "Chair usage",
"value": "84%",
"note": "4 chairs"
},
{
"label": "Treatment plans",
"value": "$18.4K",
"note": "Accepted this month"
},
{
"label": "Recalls due",
"value": "34",
"note": "6-month check"
},
{
"label": "Lab cases",
"value": "8",
"note": "At the lab"
}
],
"layout": "line",
"chartTitle": "Treatments this week",
"legend": [
{
"name": "Completed",
"color": "#2563EB"
},
{
"name": "Planned",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 364",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Top treatments",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Cleaning & check-up",
"value": "38 this month"
},
{
"color": "#059669",
"name": "Fillings",
"value": "24 this month"
},
{
"color": "#F59E0B",
"name": "Implants",
"value": "9 this month"
},
{
"color": "#7C3AED",
"name": "Whitening",
"value": "14 this month"
}
],
"progress": [],
"minis": [
{
"label": "LAB",
"metric": "Crowns arriving",
"value": "3",
"color": "#2563EB"
},
{
"label": "PAYMENTS",
"metric": "Installments due",
"value": "$2,150",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Patient rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "HW-03",
"industry": "healthcare",
"slug": "dentists",
"company": "Smile Studio Dental",
"chartSvg": "<svg aria-label=\"Treatments this week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,106 L104,112 L208,106 L312,116 L416,110 L520,91 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,124 104,142 208,125 312,129 416,125 520,103\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,106 104,112 208,106 312,116 416,110 520,91\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Top treatments breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"37.3 62.7\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"25.4 74.6\" stroke-dashoffset=\"-13.3\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"13.9 86.1\" stroke-dashoffset=\"-39.7\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"19.4 80.6\" stroke-dashoffset=\"-54.6\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Dermatology Clinics",
"tagline": "Consultations, procedures and skin follow-ups.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PATIENTS",
"items": [
{
"name": "Patients",
"count": "1620"
},
{
"name": "Appointments",
"count": "32"
},
{
"name": "Consultations",
"count": null
},
{
"name": "Follow-ups",
"count": "18"
}
]
},
{
"label": "TREATMENTS",
"items": [
{
"name": "Procedures",
"count": null
},
{
"name": "Laser Sessions",
"count": null
},
{
"name": "Photo Records",
"count": null
},
{
"name": "Prescriptions",
"count": null
}
]
},
{
"label": "SALES",
"items": [
{
"name": "Skincare Products",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Patient",
"headline": "Every consultation and procedure on track.",
"sub": "Patient visits, procedures, before-and-after photos and product sales.",
"kpis": [
{
"label": "Visits today",
"value": "32",
"note": "4 new patients"
},
{
"label": "Procedures",
"value": "11",
"note": "Booked today"
},
{
"label": "Follow-ups",
"value": "18",
"note": "This week"
},
{
"label": "Product sales",
"value": "$2,460",
"note": "This week"
},
{
"label": "Rebooking",
"value": "71%",
"note": "Within 30 days"
}
],
"layout": "line",
"chartTitle": "Visits per week",
"legend": [
{
"name": "Consultations",
"color": "#2563EB"
},
{
"name": "Procedures",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Visit reasons",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Acne treatment",
"value": "34%",
"pct": "34",
"color": "#2563EB"
},
{
"name": "Skin checks",
"value": "26%",
"pct": "26",
"color": "#059669"
},
{
"name": "Laser & peels",
"value": "22%",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "Hair & scalp",
"value": "18%",
"pct": "18",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "PHOTOS",
"metric": "Before / after files",
"value": "124",
"color": "#2563EB"
},
{
"label": "STOCK",
"metric": "Products low",
"value": "5",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Patient rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "HW-04",
"industry": "healthcare",
"slug": "dermatology-clinics",
"company": "DermaCare Clinic",
"chartSvg": "<svg aria-label=\"Visits per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"22\" x=\"13\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"22\" x=\"39\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"22\" x=\"88\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"22\" x=\"113\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"162\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"187\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"236\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"261\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"22\" x=\"311\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"22\" x=\"336\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"385\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"60\" rx=\"3\" width=\"22\" x=\"410\" y=\"140\"></rect><rect fill=\"#2563EB\" height=\"104\" rx=\"3\" width=\"22\" x=\"459\" y=\"96\"></rect><rect fill=\"#CBD5E1\" height=\"53\" rx=\"3\" width=\"22\" x=\"484\" y=\"147\"></rect></svg>",
"donutSvg": null
},
{
"name": "Skincare & Aesthetic Clinics",
"tagline": "Sessions, packages and repeat clients.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "980"
},
{
"name": "Bookings",
"count": "27"
},
{
"name": "Packages",
"count": "64"
},
{
"name": "Consent Forms",
"count": null
}
]
},
{
"label": "TREATMENTS",
"items": [
{
"name": "Facials",
"count": null
},
{
"name": "Botox & Fillers",
"count": null
},
{
"name": "Laser",
"count": null
},
{
"name": "Therapists",
"count": null
}
]
},
{
"label": "SALES",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Gift Cards",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Client",
"headline": "Turn every first visit into a repeat client.",
"sub": "Treatments, session packages, therapist schedules and client history.",
"kpis": [
{
"label": "Sessions today",
"value": "27",
"note": "3 slots left"
},
{
"label": "Packages sold",
"value": "14",
"note": "This month"
},
{
"label": "Repeat clients",
"value": "68%",
"note": "Last 90 days"
},
{
"label": "Revenue",
"value": "$21.6K",
"note": "This month"
},
{
"label": "Avg ticket",
"value": "$185",
"note": "Per visit"
}
],
"layout": "bars",
"chartTitle": "Bookings per day",
"legend": [
{
"name": "Sessions",
"color": "#2563EB"
},
{
"name": "Consultations",
"color": "#94A3B8"
}
],
"chartTip": "Today · 231",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Therapists today",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Nour Haddad",
"value": "Facials · 7 sessions",
"pct": "88",
"color": "#2563EB"
},
{
"name": "Karen Azar",
"value": "Laser · 6 sessions",
"pct": "75",
"color": "#059669"
},
{
"name": "Rita Chahine",
"value": "Injectables · 5 sessions",
"pct": "62",
"color": "#F59E0B"
},
{
"name": "Jana Saleh",
"value": "Body care · 4 sessions",
"pct": "50",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "PACKAGES",
"metric": "Sessions remaining",
"value": "312",
"color": "#2563EB"
},
{
"label": "GIFT CARDS",
"metric": "Active cards",
"value": "46",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "HW-05",
"industry": "healthcare",
"slug": "skincare-aesthetic-clinics",
"company": "Glow Aesthetics",
"chartSvg": "<svg aria-label=\"Bookings per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,124 L87,122 L173,114 L260,120 L347,124 L433,120 L520,127 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,139 87,144 173,125 260,154 347,148 433,150 520,144\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,124 87,122 173,114 260,120 347,124 433,120 520,127\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Plastic Surgery Centers",
"tagline": "Consultations, surgeries and recovery.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PATIENTS",
"items": [
{
"name": "Leads",
"count": "36"
},
{
"name": "Consultations",
"count": "12"
},
{
"name": "Patients",
"count": null
},
{
"name": "Quotes",
"count": "9"
}
]
},
{
"label": "SURGERY",
"items": [
{
"name": "Surgeries",
"count": null
},
{
"name": "Operating Rooms",
"count": null
},
{
"name": "Surgeons",
"count": null
},
{
"name": "Post-op Visits",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Deposits",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Lead",
"headline": "From first consultation to full recovery.",
"sub": "Leads, consultations, surgery schedule and post-op follow-ups.",
"kpis": [
{
"label": "New leads",
"value": "36",
"note": "This week"
},
{
"label": "Consultations",
"value": "12",
"note": "Booked"
},
{
"label": "Surgeries",
"value": "7",
"note": "This week"
},
{
"label": "Quote win rate",
"value": "42%",
"note": "Last 90 days"
},
{
"label": "Deposits",
"value": "$28K",
"note": "Collected"
}
],
"layout": "bars",
"chartTitle": "Leads vs consultations",
"legend": [
{
"name": "Leads",
"color": "#2563EB"
},
{
"name": "Consultations",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Procedures this month",
"listCount": "4 today",
"rows": [
{
"initial": "R",
"avatarBg": "#F472B6",
"name": "Rhinoplasty",
"meta": "14 surgeries",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "L",
"avatarBg": "#60A5FA",
"name": "Liposuction",
"meta": "11 surgeries",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "BS",
"avatarBg": "#34D399",
"name": "Breast surgery",
"meta": "8 surgeries",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "FL",
"avatarBg": "#FBBF24",
"name": "Face lift",
"meta": "5 surgeries",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "POST-OP",
"metric": "Check-ups due",
"value": "15",
"color": "#2563EB"
},
{
"label": "INTERNATIONAL",
"metric": "Patients abroad",
"value": "6",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Patient rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "HW-06",
"industry": "healthcare",
"slug": "plastic-surgery-centers",
"company": "Elite Surgery Center",
"chartSvg": "<svg aria-label=\"Leads vs consultations bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"48\" rx=\"3\" width=\"20\" x=\"12\" y=\"152\"></rect><rect fill=\"#CBD5E1\" height=\"26\" rx=\"3\" width=\"20\" x=\"34\" y=\"174\"></rect><rect fill=\"#2563EB\" height=\"46\" rx=\"3\" width=\"20\" x=\"77\" y=\"154\"></rect><rect fill=\"#CBD5E1\" height=\"23\" rx=\"3\" width=\"20\" x=\"99\" y=\"177\"></rect><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"20\" x=\"142\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"20\" x=\"164\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"207\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"20\" x=\"229\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"272\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"294\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"20\" x=\"337\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"20\" x=\"359\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"20\" x=\"402\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"424\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"20\" x=\"467\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"20\" x=\"489\" y=\"137\"></rect></svg>",
"donutSvg": null
},
{
"name": "Physiotherapy Centers",
"tagline": "Sessions, plans and patient progress.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PATIENTS",
"items": [
{
"name": "Patients",
"count": "640"
},
{
"name": "Sessions",
"count": "42"
},
{
"name": "Treatment Plans",
"count": "88"
},
{
"name": "Assessments",
"count": null
}
]
},
{
"label": "THERAPY",
"items": [
{
"name": "Therapists",
"count": null
},
{
"name": "Rooms",
"count": null
},
{
"name": "Exercises",
"count": null
},
{
"name": "Progress Notes",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Packages",
"count": null
},
{
"name": "Insurance Claims",
"count": "7"
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Patient",
"headline": "Help every patient finish their treatment plan.",
"sub": "Session bookings, therapist load, treatment plans and progress scores.",
"kpis": [
{
"label": "Sessions today",
"value": "42",
"note": "5 slots left"
},
{
"label": "Active plans",
"value": "88",
"note": "Avg 10 sessions"
},
{
"label": "Completion",
"value": "81%",
"note": "Plans finished"
},
{
"label": "Drop-offs",
"value": "6",
"note": "Need a call"
},
{
"label": "Revenue",
"value": "$4,980",
"note": "This week"
}
],
"layout": "line",
"chartTitle": "Sessions per week",
"legend": [
{
"name": "Completed",
"color": "#2563EB"
},
{
"name": "Cancelled",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 567",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Therapists today",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Ali Mansour",
"value": "Sports injuries · 9 sessions"
},
{
"color": "#059669",
"name": "Sara Nassif",
"value": "Back & neck · 8 sessions"
},
{
"color": "#F59E0B",
"name": "Hadi Karam",
"value": "Post-surgery · 7 sessions"
},
{
"color": "#7C3AED",
"name": "Lea Abboud",
"value": "Pediatric · 5 sessions"
}
],
"progress": [],
"minis": [
{
"label": "PROGRESS",
"metric": "Avg pain drop",
"value": "-46%",
"color": "#2563EB"
},
{
"label": "CLAIMS",
"metric": "Pending approval",
"value": "7",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Patient rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "HW-07",
"industry": "healthcare",
"slug": "physiotherapy-centers",
"company": "MoveWell Physio",
"chartSvg": "<svg aria-label=\"Sessions per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,104 L104,86 L208,74 L312,59 L416,46 L520,36 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,122 104,103 208,104 312,80 416,70 520,59\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,104 104,86 208,74 312,59 416,46 520,36\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Therapists today breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"30.0 70.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"26.6 73.4\" stroke-dashoffset=\"-6.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"23.1 76.9\" stroke-dashoffset=\"-33.6\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"16.2 83.8\" stroke-dashoffset=\"-57.8\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Laboratories",
"tagline": "Samples, results and turnaround time.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "ORDERS",
"items": [
{
"name": "Test Orders",
"count": "184"
},
{
"name": "Patients",
"count": null
},
{
"name": "Home Collection",
"count": "12"
},
{
"name": "Referring Doctors",
"count": null
}
]
},
{
"label": "LAB",
"items": [
{
"name": "Samples",
"count": null
},
{
"name": "Results",
"count": "46"
},
{
"name": "Quality Control",
"count": null
},
{
"name": "Machines",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Insurance",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Test Order",
"headline": "Every sample tracked from draw to result.",
"sub": "Test orders, sample status, turnaround times and doctor referrals.",
"kpis": [
{
"label": "Samples today",
"value": "184",
"note": "+12% vs avg"
},
{
"label": "Results ready",
"value": "146",
"note": "79% done"
},
{
"label": "Avg turnaround",
"value": "5.2h",
"note": "Target 6h"
},
{
"label": "Home visits",
"value": "12",
"note": "Today"
},
{
"label": "Critical results",
"value": "3",
"note": "Doctors notified"
}
],
"layout": "line",
"chartTitle": "Samples per day",
"legend": [
{
"name": "Received",
"color": "#2563EB"
},
{
"name": "Reported",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Tests by type",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Blood count (CBC)",
"value": "62 tests",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Lipid profile",
"value": "41 tests",
"pct": "60",
"color": "#059669"
},
{
"name": "Vitamin D",
"value": "33 tests",
"pct": "48",
"color": "#F59E0B"
},
{
"name": "Thyroid panel",
"value": "27 tests",
"pct": "40",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "QC",
"metric": "Checks passed",
"value": "100%",
"color": "#2563EB"
},
{
"label": "MACHINES",
"metric": "Calibration due",
"value": "1",
"color": "#C2410C"
},
{
"label": "REFERRALS",
"metric": "Top doctors",
"value": "18",
"color": "#047857"
}
],
"code": "HW-08",
"industry": "healthcare",
"slug": "laboratories",
"company": "PrimeLab Diagnostics",
"chartSvg": "<svg aria-label=\"Samples per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"22\" x=\"13\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"22\" x=\"39\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"22\" x=\"88\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"22\" x=\"113\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"46\" rx=\"3\" width=\"22\" x=\"162\" y=\"154\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"22\" x=\"187\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"236\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"22\" x=\"261\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"22\" x=\"311\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"22\" x=\"336\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"385\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"410\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"459\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"22\" x=\"484\" y=\"161\"></rect></svg>",
"donutSvg": null
},
{
"name": "Radiology & Imaging",
"tagline": "Scans, reports and machine schedules.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PATIENTS",
"items": [
{
"name": "Bookings",
"count": "58"
},
{
"name": "Patients",
"count": null
},
{
"name": "Referrals",
"count": null
},
{
"name": "Walk-ins",
"count": null
}
]
},
{
"label": "IMAGING",
"items": [
{
"name": "MRI",
"count": null
},
{
"name": "CT Scans",
"count": null
},
{
"name": "X-ray & Ultrasound",
"count": null
},
{
"name": "Reports",
"count": "14"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Insurance Approvals",
"count": "9"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Booking",
"headline": "Keep every scanner busy and every report on time.",
"sub": "Bookings by modality, radiologist reports and machine usage.",
"kpis": [
{
"label": "Scans today",
"value": "58",
"note": "+7 vs avg"
},
{
"label": "Reports pending",
"value": "14",
"note": "Avg 3.1h"
},
{
"label": "MRI usage",
"value": "91%",
"note": "2 machines"
},
{
"label": "Approvals",
"value": "9",
"note": "Waiting insurer"
},
{
"label": "Revenue",
"value": "$12.3K",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Scans per day",
"legend": [
{
"name": "Completed",
"color": "#2563EB"
},
{
"name": "Booked",
"color": "#94A3B8"
}
],
"chartTip": "Today · 413",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Machine usage",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "MRI 1",
"value": "92% booked",
"pct": "92",
"color": "#2563EB"
},
{
"name": "CT scanner",
"value": "78% booked",
"pct": "78",
"color": "#059669"
},
{
"name": "Ultrasound",
"value": "64% booked",
"pct": "64",
"color": "#F59E0B"
},
{
"name": "X-ray",
"value": "55% booked",
"pct": "55",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "REPORTS",
"metric": "Signed today",
"value": "44",
"color": "#2563EB"
},
{
"label": "CONTRAST",
"metric": "Stock days left",
"value": "12",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Patient rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "HW-09",
"industry": "healthcare",
"slug": "radiology-imaging",
"company": "ClearView Imaging",
"chartSvg": "<svg aria-label=\"Scans per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,133 L87,120 L173,103 L260,103 L347,89 L433,99 L520,78 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,165 87,150 173,137 260,116 347,118 433,125 520,95\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,133 87,120 173,103 260,103 347,89 433,99 520,78\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Pharmacies",
"tagline": "Sales, stock and expiring medicine.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "312"
},
{
"name": "Prescriptions",
"count": "96"
},
{
"name": "Customers",
"count": null
},
{
"name": "Delivery Orders",
"count": "18"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Medicines",
"count": null
},
{
"name": "Stock Levels",
"count": null
},
{
"name": "Expiry Alerts",
"count": "14"
},
{
"name": "Purchase Orders",
"count": null
}
]
},
{
"label": "PARTNERS",
"items": [
{
"name": "Suppliers",
"count": null
},
{
"name": "Insurance",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Sale",
"headline": "Never run out of the medicine people need.",
"sub": "Daily sales, prescription orders, stock levels and expiry alerts.",
"kpis": [
{
"label": "Sales today",
"value": "$4,120",
"note": "312 receipts"
},
{
"label": "Prescriptions",
"value": "96",
"note": "Filled today"
},
{
"label": "Low stock",
"value": "23",
"note": "Reorder now"
},
{
"label": "Expiring",
"value": "14",
"note": "Within 60 days"
},
{
"label": "Deliveries",
"value": "18",
"note": "Out today"
}
],
"layout": "bars",
"chartTitle": "Sales by day",
"legend": [
{
"name": "This week",
"color": "#2563EB"
},
{
"name": "Last week",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Top categories",
"listCount": "4 today",
"rows": [
{
"initial": "CM",
"avatarBg": "#F472B6",
"name": "Chronic medicine",
"meta": "38% of sales",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "PA",
"avatarBg": "#60A5FA",
"name": "Pain & cold",
"meta": "24% of sales",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "V",
"avatarBg": "#34D399",
"name": "Vitamins",
"meta": "21% of sales",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "S",
"avatarBg": "#FBBF24",
"name": "Skincare",
"meta": "17% of sales",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "ORDERS",
"metric": "From suppliers",
"value": "6",
"color": "#2563EB"
},
{
"label": "LOYALTY",
"metric": "Members",
"value": "1,240",
"color": "#C2410C"
},
{
"label": "DELIVERY",
"metric": "Avg time",
"value": "34 min",
"color": "#047857"
}
],
"code": "HW-10",
"industry": "healthcare",
"slug": "pharmacies",
"company": "CityCare Pharmacy",
"chartSvg": "<svg aria-label=\"Sales by day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"12\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"20\" x=\"34\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"20\" x=\"77\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"99\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"114\" rx=\"3\" width=\"20\" x=\"142\" y=\"86\"></rect><rect fill=\"#CBD5E1\" height=\"60\" rx=\"3\" width=\"20\" x=\"164\" y=\"140\"></rect><rect fill=\"#2563EB\" height=\"120\" rx=\"3\" width=\"20\" x=\"207\" y=\"80\"></rect><rect fill=\"#CBD5E1\" height=\"70\" rx=\"3\" width=\"20\" x=\"229\" y=\"130\"></rect><rect fill=\"#2563EB\" height=\"137\" rx=\"3\" width=\"20\" x=\"272\" y=\"63\"></rect><rect fill=\"#CBD5E1\" height=\"102\" rx=\"3\" width=\"20\" x=\"294\" y=\"98\"></rect><rect fill=\"#2563EB\" height=\"129\" rx=\"3\" width=\"20\" x=\"337\" y=\"71\"></rect><rect fill=\"#CBD5E1\" height=\"84\" rx=\"3\" width=\"20\" x=\"359\" y=\"116\"></rect><rect fill=\"#2563EB\" height=\"139\" rx=\"3\" width=\"20\" x=\"402\" y=\"61\"></rect><rect fill=\"#CBD5E1\" height=\"79\" rx=\"3\" width=\"20\" x=\"424\" y=\"121\"></rect><rect fill=\"#2563EB\" height=\"144\" rx=\"3\" width=\"20\" x=\"467\" y=\"56\"></rect><rect fill=\"#CBD5E1\" height=\"90\" rx=\"3\" width=\"20\" x=\"489\" y=\"110\"></rect></svg>",
"donutSvg": null
},
{
"name": "Optical Shops & Optometrists",
"tagline": "Eye exams, frames and lens orders.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CUSTOMERS",
"items": [
{
"name": "Customers",
"count": "1870"
},
{
"name": "Eye Exams",
"count": "14"
},
{
"name": "Prescriptions",
"count": null
},
{
"name": "Recalls",
"count": "40"
}
]
},
{
"label": "ORDERS",
"items": [
{
"name": "Lens Orders",
"count": "22"
},
{
"name": "Frames",
"count": null
},
{
"name": "Contact Lenses",
"count": null
},
{
"name": "Pick-ups",
"count": "9"
}
]
},
{
"label": "SALES",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Insurance",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Customer",
"headline": "From eye exam to the perfect pair of glasses.",
"sub": "Eye exams, lens orders at the lab, frame stock and pick-ups.",
"kpis": [
{
"label": "Eye exams",
"value": "14",
"note": "Today"
},
{
"label": "Lens orders",
"value": "22",
"note": "At the lab"
},
{
"label": "Ready to collect",
"value": "9",
"note": "Call customers"
},
{
"label": "Sales",
"value": "$6,780",
"note": "This week"
},
{
"label": "Recalls due",
"value": "40",
"note": "Yearly exams"
}
],
"layout": "line",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Glasses",
"color": "#2563EB"
},
{
"name": "Contact lenses",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 322",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Customers today",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Rana Ghosn",
"value": "Eye exam · 10:30"
},
{
"color": "#059669",
"name": "Elie Tannous",
"value": "Pick-up varifocals"
},
{
"color": "#F59E0B",
"name": "Mira Daher",
"value": "Contact lens fitting"
},
{
"color": "#7C3AED",
"name": "Karim Saad",
"value": "Frame repair"
}
],
"progress": [],
"minis": [
{
"label": "FRAMES",
"metric": "Models in stock",
"value": "640",
"color": "#2563EB"
},
{
"label": "LAB",
"metric": "Avg delivery",
"value": "3 days",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Customer rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "HW-11",
"industry": "healthcare",
"slug": "optical-shops-optometrists",
"company": "Vision Point Optics",
"chartSvg": "<svg aria-label=\"Sales per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,116 L104,101 L208,80 L312,82 L416,93 L520,103 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,142 104,122 208,108 312,108 416,124 520,120\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,116 104,101 208,80 312,82 416,93 520,103\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Customers today breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"21.3 78.7\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"35.4 64.6\" stroke-dashoffset=\"2.7\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"24.1 75.9\" stroke-dashoffset=\"-33.7\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"15.2 84.8\" stroke-dashoffset=\"-58.8\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Veterinary Clinics",
"tagline": "Pets, vaccines and appointments.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PATIENTS",
"items": [
{
"name": "Pets",
"count": "2310"
},
{
"name": "Owners",
"count": null
},
{
"name": "Appointments",
"count": "29"
},
{
"name": "Vaccinations",
"count": "41"
}
]
},
{
"label": "CLINIC",
"items": [
{
"name": "Vets",
"count": null
},
{
"name": "Surgeries",
"count": null
},
{
"name": "Boarding",
"count": "8"
},
{
"name": "Lab Tests",
"count": null
}
]
},
{
"label": "SHOP",
"items": [
{
"name": "Pet Products",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Pet",
"headline": "Every pet seen, vaccinated and followed up.",
"sub": "Appointments, pet records, vaccine reminders and boarding.",
"kpis": [
{
"label": "Appointments",
"value": "29",
"note": "Today"
},
{
"label": "Vaccines due",
"value": "41",
"note": "This week"
},
{
"label": "Surgeries",
"value": "3",
"note": "Scheduled"
},
{
"label": "Boarding",
"value": "8",
"note": "Pets staying"
},
{
"label": "Revenue",
"value": "$3,260",
"note": "Today"
}
],
"layout": "line",
"chartTitle": "Visits per day",
"legend": [
{
"name": "Check-ups",
"color": "#2563EB"
},
{
"name": "Emergencies",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Pets by type",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Dogs",
"value": "52%",
"pct": "52",
"color": "#2563EB"
},
{
"name": "Cats",
"value": "38%",
"pct": "38",
"color": "#059669"
},
{
"name": "Birds",
"value": "6%",
"pct": "6",
"color": "#F59E0B"
},
{
"name": "Other pets",
"value": "4%",
"pct": "4",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "REMINDERS",
"metric": "Messages sent",
"value": "86",
"color": "#2563EB"
},
{
"label": "SHOP",
"metric": "Products sold",
"value": "37",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Owner rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "HW-12",
"industry": "healthcare",
"slug": "veterinary-clinics",
"company": "PawCare Vet Clinic",
"chartSvg": "<svg aria-label=\"Visits per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"13\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"39\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"88\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"22\" x=\"113\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"162\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"187\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"22\" x=\"236\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"22\" x=\"261\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"311\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"336\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"22\" x=\"385\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"26\" rx=\"3\" width=\"22\" x=\"410\" y=\"174\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"459\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"484\" y=\"160\"></rect></svg>",
"donutSvg": null
},
{
"name": "Psychologists & Therapists",
"tagline": "Sessions, clients and private notes.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "214"
},
{
"name": "Sessions",
"count": "23"
},
{
"name": "Intake Forms",
"count": "5"
},
{
"name": "Waiting List",
"count": "11"
}
]
},
{
"label": "PRACTICE",
"items": [
{
"name": "Therapists",
"count": null
},
{
"name": "Online Sessions",
"count": null
},
{
"name": "Session Notes",
"count": null
},
{
"name": "Assessments",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Packages",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Client",
"headline": "Calm, organised practice management.",
"sub": "Session bookings, online and in-person, client progress and billing.",
"kpis": [
{
"label": "Sessions this week",
"value": "23",
"note": "6 online"
},
{
"label": "New clients",
"value": "5",
"note": "Intake pending"
},
{
"label": "Attendance",
"value": "94%",
"note": "Last 30 days"
},
{
"label": "Waiting list",
"value": "11",
"note": "Need a slot"
},
{
"label": "Revenue",
"value": "$3,450",
"note": "This week"
}
],
"layout": "bars",
"chartTitle": "Sessions per week",
"legend": [
{
"name": "In person",
"color": "#2563EB"
},
{
"name": "Online",
"color": "#94A3B8"
}
],
"chartTip": "Today · 406",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Therapists this week",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Dr. Hala Mrad",
"value": "Adults · 9 sessions",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Joelle Khalil",
"value": "Couples · 6 sessions",
"pct": "60",
"color": "#059669"
},
{
"name": "Fadi Nader",
"value": "Teens · 5 sessions",
"pct": "50",
"color": "#F59E0B"
},
{
"name": "Yara Chamoun",
"value": "Children · 3 sessions",
"pct": "30",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "FORMS",
"metric": "Intake to review",
"value": "5",
"color": "#2563EB"
},
{
"label": "REMINDERS",
"metric": "Sent today",
"value": "12",
"color": "#C2410C"
},
{
"label": "PRIVACY",
"metric": "Notes encrypted",
"value": "100%",
"color": "#047857"
}
],
"code": "HW-13",
"industry": "healthcare",
"slug": "psychologists-therapists",
"company": "MindSpace Therapy",
"chartSvg": "<svg aria-label=\"Sessions per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,124 L87,116 L173,124 L260,112 L347,99 L433,80 L520,80 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,148 87,141 173,146 260,144 347,129 433,95 520,99\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,124 87,116 173,124 260,112 347,99 433,80 520,80\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Nutritionists & Dietitians",
"tagline": "Clients, meal plans and progress.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "412"
},
{
"name": "Consultations",
"count": "19"
},
{
"name": "Weigh-ins",
"count": "27"
},
{
"name": "Meal Plans",
"count": null
}
]
},
{
"label": "PROGRAMS",
"items": [
{
"name": "Packages",
"count": null
},
{
"name": "Recipes",
"count": null
},
{
"name": "Progress",
"count": null
},
{
"name": "Online Check-ins",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Subscriptions",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Client",
"headline": "Keep every client on plan and motivated.",
"sub": "Consultations, meal plans, weigh-ins and package renewals.",
"kpis": [
{
"label": "Consultations",
"value": "19",
"note": "This week"
},
{
"label": "Active plans",
"value": "136",
"note": "Clients on plan"
},
{
"label": "Avg progress",
"value": "-3.8 kg",
"note": "Per 30 days"
},
{
"label": "Renewals",
"value": "17",
"note": "Due this month"
},
{
"label": "Revenue",
"value": "$5,120",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Check-ins per week",
"legend": [
{
"name": "In clinic",
"color": "#2563EB"
},
{
"name": "Online",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Client goals",
"listCount": "4 today",
"rows": [
{
"initial": "WL",
"avatarBg": "#F472B6",
"name": "Weight loss",
"meta": "48%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "SN",
"avatarBg": "#60A5FA",
"name": "Sports nutrition",
"meta": "22%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "MD",
"avatarBg": "#34D399",
"name": "Medical diets",
"meta": "18%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "HE",
"avatarBg": "#FBBF24",
"name": "Healthy eating",
"meta": "12%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "PLANS",
"metric": "Sent this week",
"value": "31",
"color": "#2563EB"
},
{
"label": "CHECK-INS",
"metric": "Missed",
"value": "9",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "HW-14",
"industry": "healthcare",
"slug": "nutritionists-dietitians",
"company": "FitPlate Nutrition",
"chartSvg": "<svg aria-label=\"Check-ins per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"20\" x=\"12\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"20\" x=\"34\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"77\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"20\" x=\"99\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"142\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"164\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"207\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"229\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"20\" x=\"272\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"294\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"337\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"359\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"20\" x=\"402\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"20\" x=\"424\" y=\"141\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"467\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"20\" x=\"489\" y=\"134\"></rect></svg>",
"donutSvg": null
},
{
"name": "Home Care & Nursing",
"tagline": "Nurses, visits and care plans at home.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PATIENTS",
"items": [
{
"name": "Patients",
"count": "168"
},
{
"name": "Care Plans",
"count": null
},
{
"name": "Families",
"count": null
},
{
"name": "Visit Requests",
"count": "6"
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Nurses",
"count": null
},
{
"name": "Visits",
"count": "54"
},
{
"name": "Roster",
"count": null
},
{
"name": "Visit Notes",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Contracts",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Patient",
"headline": "The right nurse at every home, every visit.",
"sub": "Home visits, nurse rosters, care plans and family updates.",
"kpis": [
{
"label": "Visits today",
"value": "54",
"note": "On schedule"
},
{
"label": "Nurses on duty",
"value": "22",
"note": "3 on call"
},
{
"label": "On-time visits",
"value": "96%",
"note": "This week"
},
{
"label": "New requests",
"value": "6",
"note": "Assign a nurse"
},
{
"label": "Revenue",
"value": "$31.2K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Visits per day",
"legend": [
{
"name": "Completed",
"color": "#2563EB"
},
{
"name": "Planned",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 259",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Nurses today",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Mona Atallah",
"value": "Achrafieh · 4 visits"
},
{
"color": "#059669",
"name": "Ghada Rizk",
"value": "Jounieh · 3 visits"
},
{
"color": "#F59E0B",
"name": "Samir Aoun",
"value": "Baabda · 5 visits"
},
{
"color": "#7C3AED",
"name": "Rima Issa",
"value": "Hazmieh · 3 visits"
}
],
"progress": [],
"minis": [
{
"label": "FAMILIES",
"metric": "Updates sent",
"value": "48",
"color": "#2563EB"
},
{
"label": "SUPPLIES",
"metric": "Kits to refill",
"value": "7",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Family rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "HW-15",
"industry": "healthcare",
"slug": "home-care-nursing",
"company": "CareHome Nursing",
"chartSvg": "<svg aria-label=\"Visits per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,133 L104,144 L208,131 L312,142 L416,135 L520,120 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,152 104,169 208,144 312,173 416,160 520,131\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,133 104,144 208,131 312,142 416,135 520,120\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Nurses today breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"26.1 73.9\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"19.3 80.7\" stroke-dashoffset=\"-2.1\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"31.2 68.8\" stroke-dashoffset=\"-22.5\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"19.3 80.7\" stroke-dashoffset=\"-54.7\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Medical Equipment Suppliers",
"tagline": "Quotes, tenders and installed devices.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "28"
},
{
"name": "Quotes",
"count": "15"
},
{
"name": "Tenders",
"count": "4"
},
{
"name": "Orders",
"count": null
}
]
},
{
"label": "CLIENTS",
"items": [
{
"name": "Hospitals & Clinics",
"count": null
},
{
"name": "Installed Devices",
"count": null
},
{
"name": "Service Contracts",
"count": null
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Deliveries",
"count": null
},
{
"name": "Service Tickets",
"count": "9"
},
{
"name": "Inventory",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Lead",
"headline": "Win more hospital deals and service every device.",
"sub": "Quotes, tenders, deliveries, installations and service contracts.",
"kpis": [
{
"label": "Pipeline",
"value": "$486K",
"note": "15 open quotes"
},
{
"label": "Won this month",
"value": "$124K",
"note": "6 deals"
},
{
"label": "Tenders",
"value": "4",
"note": "Closing soon"
},
{
"label": "Service tickets",
"value": "9",
"note": "2 urgent"
},
{
"label": "Contracts due",
"value": "7",
"note": "Renew in 60 days"
}
],
"layout": "line",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Won",
"color": "#2563EB"
},
{
"name": "Quoted",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Pipeline by product",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Imaging systems",
"value": "$210K",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Patient monitors",
"value": "$128K",
"pct": "60",
"color": "#059669"
},
{
"name": "Lab analyzers",
"value": "$92K",
"pct": "45",
"color": "#F59E0B"
},
{
"name": "Hospital beds",
"value": "$56K",
"pct": "28",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "DELIVERIES",
"metric": "This week",
"value": "5",
"color": "#2563EB"
},
{
"label": "DEMO UNITS",
"metric": "On loan",
"value": "3",
"color": "#C2410C"
},
{
"label": "UPTIME",
"metric": "Devices running",
"value": "98%",
"color": "#047857"
}
],
"code": "HW-16",
"industry": "healthcare",
"slug": "medical-equipment-suppliers",
"company": "MedTech Supplies",
"chartSvg": "<svg aria-label=\"Sales per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"57\" rx=\"3\" width=\"22\" x=\"13\" y=\"143\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"39\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"46\" rx=\"3\" width=\"22\" x=\"88\" y=\"154\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"113\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"36\" rx=\"3\" width=\"22\" x=\"162\" y=\"164\"></rect><rect fill=\"#CBD5E1\" height=\"18\" rx=\"3\" width=\"22\" x=\"187\" y=\"182\"></rect><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"22\" x=\"236\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"25\" rx=\"3\" width=\"22\" x=\"261\" y=\"175\"></rect><rect fill=\"#2563EB\" height=\"57\" rx=\"3\" width=\"22\" x=\"311\" y=\"143\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"22\" x=\"336\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"385\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"22\" x=\"410\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"459\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"22\" x=\"484\" y=\"166\"></rect></svg>",
"donutSvg": null
},
{
"name": "Pharmaceutical Distributors",
"tagline": "Orders, pharmacies and cold-chain stock.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "142"
},
{
"name": "Pharmacies",
"count": "860"
},
{
"name": "Sales Reps",
"count": null
},
{
"name": "Rep Visits",
"count": "38"
}
]
},
{
"label": "WAREHOUSE",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Batches & Expiry",
"count": null
},
{
"name": "Cold Chain",
"count": null
},
{
"name": "Deliveries",
"count": "64"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Collections",
"count": null
},
{
"name": "Credit Limits",
"count": null
}
]
}
],
"label": "HEALTHCARE",
"newButton": "+ New Order",
"headline": "Deliver every order to every pharmacy on time.",
"sub": "Pharmacy orders, rep visits, stock by batch and collections.",
"kpis": [
{
"label": "Orders today",
"value": "142",
"note": "+9% vs avg"
},
{
"label": "Deliveries",
"value": "64",
"note": "Out for delivery"
},
{
"label": "Collections",
"value": "$58K",
"note": "This week"
},
{
"label": "Overdue",
"value": "$21K",
"note": "18 pharmacies"
},
{
"label": "Near expiry",
"value": "11",
"note": "Batches"
}
],
"layout": "bars",
"chartTitle": "Orders per month",
"legend": [
{
"name": "Orders",
"color": "#2563EB"
},
{
"name": "Returns",
"color": "#94A3B8"
}
],
"chartTip": "Today · 441",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by region",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Beirut",
"value": "$148K this month",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Mount Lebanon",
"value": "$121K this month",
"pct": "74",
"color": "#059669"
},
{
"name": "North",
"value": "$64K this month",
"pct": "40",
"color": "#F59E0B"
},
{
"name": "South",
"value": "$52K this month",
"pct": "32",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "REPS",
"metric": "Visits today",
"value": "38",
"color": "#2563EB"
},
{
"label": "COLD CHAIN",
"metric": "Temp alerts",
"value": "0",
"color": "#C2410C"
},
{
"label": "RETURNS",
"metric": "Pending",
"value": "6",
"color": "#047857"
}
],
"code": "HW-17",
"industry": "healthcare",
"slug": "pharmaceutical-distributors",
"company": "Pharma Link Distribution",
"chartSvg": "<svg aria-label=\"Orders per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,108 L87,87 L173,87 L260,86 L347,86 L433,78 L520,70 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,127 87,110 173,114 260,112 347,99 433,106 520,89\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,108 87,87 173,87 260,86 347,86 433,78 520,70\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Beauty Salons",
"tagline": "Bookings, stylists and repeat clients.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "BOOKINGS",
"items": [
{
"name": "Appointments",
"count": "38"
},
{
"name": "Clients",
"count": "1450"
},
{
"name": "Walk-ins",
"count": "5"
},
{
"name": "Waiting List",
"count": null
}
]
},
{
"label": "SALON",
"items": [
{
"name": "Stylists",
"count": null
},
{
"name": "Services",
"count": null
},
{
"name": "Packages",
"count": null
},
{
"name": "Product Sales",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Gift Cards",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "BEAUTY",
"newButton": "+ New Appointment",
"headline": "A full chair and a happy client, all day.",
"sub": "Bookings by stylist, services, product sales and client history.",
"kpis": [
{
"label": "Bookings today",
"value": "38",
"note": "4 slots left"
},
{
"label": "Walk-ins",
"value": "5",
"note": "Avg wait 15 min"
},
{
"label": "Rebooked",
"value": "64%",
"note": "Within 6 weeks"
},
{
"label": "Product sales",
"value": "$640",
"note": "Today"
},
{
"label": "Revenue",
"value": "$2,980",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Bookings per day",
"legend": [
{
"name": "Booked",
"color": "#2563EB"
},
{
"name": "Walk-ins",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Stylists today",
"listCount": "4 today",
"rows": [
{
"initial": "MK",
"avatarBg": "#F472B6",
"name": "Maya Karam",
"meta": "Color · 8 clients",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "NS",
"avatarBg": "#60A5FA",
"name": "Nadine Sfeir",
"meta": "Cut and blow-dry · 9",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "RH",
"avatarBg": "#34D399",
"name": "Rola Hayek",
"meta": "Bridal · 3 clients",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "TA",
"avatarBg": "#FBBF24",
"name": "Tina Abou",
"meta": "Nails · 7 clients",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "NO-SHOWS",
"metric": "This week",
"value": "3",
"color": "#2563EB"
},
{
"label": "LOYALTY",
"metric": "Points redeemed",
"value": "420",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "BP-01",
"industry": "beauty",
"slug": "beauty-salons",
"company": "Belle Beauty Lounge",
"chartSvg": "<svg aria-label=\"Bookings per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"12\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"20\" x=\"34\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"77\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"20\" x=\"99\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"20\" x=\"142\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"20\" x=\"164\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"207\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"229\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"272\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"20\" x=\"294\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"337\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"20\" x=\"359\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"402\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"424\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"467\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"20\" x=\"489\" y=\"152\"></rect></svg>",
"donutSvg": null
},
{
"name": "Barbershops",
"tagline": "Queue, barbers and regulars.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CUSTOMERS",
"items": [
{
"name": "Bookings",
"count": "44"
},
{
"name": "Walk-in Queue",
"count": "6"
},
{
"name": "Customers",
"count": "980"
},
{
"name": "Memberships",
"count": "72"
}
]
},
{
"label": "SHOP",
"items": [
{
"name": "Barbers",
"count": null
},
{
"name": "Services",
"count": null
},
{
"name": "Products",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "BEAUTY",
"newButton": "+ New Booking",
"headline": "No waiting, no lost regulars.",
"sub": "Live queue, bookings per barber, memberships and product sales.",
"kpis": [
{
"label": "Cuts today",
"value": "44",
"note": "On track"
},
{
"label": "Queue now",
"value": "6",
"note": "Wait 20 min"
},
{
"label": "Members",
"value": "72",
"note": "Monthly plan"
},
{
"label": "Avg ticket",
"value": "$14",
"note": "Per visit"
},
{
"label": "Revenue",
"value": "$616",
"note": "Today"
}
],
"layout": "line",
"chartTitle": "Cuts per day",
"legend": [
{
"name": "Booked",
"color": "#2563EB"
},
{
"name": "Walk-ins",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 399",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Barbers today",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Hassan",
"value": "Fades · 12 cuts"
},
{
"color": "#059669",
"name": "Tony",
"value": "Beard care · 10 cuts"
},
{
"color": "#F59E0B",
"name": "Jad",
"value": "Classic cuts · 9 cuts"
},
{
"color": "#7C3AED",
"name": "Karim",
"value": "Kids · 6 cuts"
}
],
"progress": [],
"minis": [
{
"label": "PRODUCTS",
"metric": "Sold today",
"value": "18",
"color": "#2563EB"
},
{
"label": "MEMBERS",
"metric": "Renewals due",
"value": "9",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "BP-02",
"industry": "beauty",
"slug": "barbershops",
"company": "The Gentlemen Barber",
"chartSvg": "<svg aria-label=\"Cuts per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,112 L104,104 L208,112 L312,95 L416,78 L520,82 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,144 104,120 208,129 312,116 416,106 520,110\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,112 104,104 208,112 312,95 416,78 520,82\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Barbers today breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"31.2 68.8\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"26.1 73.9\" stroke-dashoffset=\"-7.2\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"23.4 76.6\" stroke-dashoffset=\"-34.3\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"15.3 84.7\" stroke-dashoffset=\"-58.7\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Spas",
"tagline": "Treatments, rooms and therapists.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "GUESTS",
"items": [
{
"name": "Bookings",
"count": "31"
},
{
"name": "Guests",
"count": null
},
{
"name": "Memberships",
"count": "58"
},
{
"name": "Gift Vouchers",
"count": "22"
}
]
},
{
"label": "SPA",
"items": [
{
"name": "Treatments",
"count": null
},
{
"name": "Rooms",
"count": null
},
{
"name": "Therapists",
"count": null
},
{
"name": "Packages",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "BEAUTY",
"newButton": "+ New Booking",
"headline": "Every room booked, every guest relaxed.",
"sub": "Treatment bookings, room use, therapist shifts and packages.",
"kpis": [
{
"label": "Treatments",
"value": "31",
"note": "Today"
},
{
"label": "Room usage",
"value": "86%",
"note": "6 rooms"
},
{
"label": "Packages sold",
"value": "9",
"note": "This week"
},
{
"label": "Gift vouchers",
"value": "22",
"note": "Unused"
},
{
"label": "Revenue",
"value": "$4,150",
"note": "Today"
}
],
"layout": "line",
"chartTitle": "Bookings per week",
"legend": [
{
"name": "Treatments",
"color": "#2563EB"
},
{
"name": "Packages",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Treatments booked",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Massage",
"value": "44%",
"pct": "44",
"color": "#2563EB"
},
{
"name": "Facials",
"value": "26%",
"pct": "26",
"color": "#059669"
},
{
"name": "Hammam",
"value": "18%",
"pct": "18",
"color": "#F59E0B"
},
{
"name": "Body wraps",
"value": "12%",
"pct": "12",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "MEMBERS",
"metric": "Visits this month",
"value": "146",
"color": "#2563EB"
},
{
"label": "RETAIL",
"metric": "Oils and creams sold",
"value": "27",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Guest rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "BP-03",
"industry": "beauty",
"slug": "spas",
"company": "Serenity Day Spa",
"chartSvg": "<svg aria-label=\"Bookings per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"13\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"22\" x=\"39\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"88\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"22\" x=\"113\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"162\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"22\" x=\"187\" y=\"139\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"236\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"22\" x=\"261\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"311\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"22\" x=\"336\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"385\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"22\" x=\"410\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"459\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"22\" x=\"484\" y=\"134\"></rect></svg>",
"donutSvg": null
},
{
"name": "Nail Studios",
"tagline": "Appointments, technicians and colors.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Appointments",
"count": "34"
},
{
"name": "Clients",
"count": "760"
},
{
"name": "Walk-ins",
"count": "4"
},
{
"name": "Reminders",
"count": null
}
]
},
{
"label": "STUDIO",
"items": [
{
"name": "Technicians",
"count": null
},
{
"name": "Services",
"count": null
},
{
"name": "Polish Stock",
"count": "12"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Packages",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "BEAUTY",
"newButton": "+ New Appointment",
"headline": "Book faster and fill every nail station.",
"sub": "Appointments, technician schedules, polish stock and repeat visits.",
"kpis": [
{
"label": "Appointments",
"value": "34",
"note": "Today"
},
{
"label": "Stations busy",
"value": "7 of 8",
"note": "Peak at 5 PM"
},
{
"label": "Repeat clients",
"value": "72%",
"note": "Within 4 weeks"
},
{
"label": "Low polish",
"value": "12",
"note": "Shades to reorder"
},
{
"label": "Revenue",
"value": "$1,240",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Appointments by week",
"legend": [
{
"name": "Gel and acrylic",
"color": "#2563EB"
},
{
"name": "Classic",
"color": "#94A3B8"
}
],
"chartTip": "Today · 301",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Technicians today",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Lara",
"value": "Gel extensions · 7",
"pct": "85",
"color": "#2563EB"
},
{
"name": "Christina",
"value": "Nail art · 6",
"pct": "72",
"color": "#059669"
},
{
"name": "Sahar",
"value": "Pedicure · 8",
"pct": "90",
"color": "#F59E0B"
},
{
"name": "Nour",
"value": "Classic manicure · 5",
"pct": "60",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "REMINDERS",
"metric": "Sent today",
"value": "48",
"color": "#2563EB"
},
{
"label": "LOYALTY",
"metric": "Free visits earned",
"value": "11",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "BP-04",
"industry": "beauty",
"slug": "nail-studios",
"company": "Polished Nail Bar",
"chartSvg": "<svg aria-label=\"Appointments by week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,108 L87,91 L173,72 L260,80 L347,87 L433,97 L520,108 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,139 87,122 173,101 260,95 347,118 433,124 520,133\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,108 87,91 173,72 260,80 347,87 433,97 520,108\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Laser Hair Removal Centers",
"tagline": "Sessions, packages and machine time.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "1320"
},
{
"name": "Sessions",
"count": "46"
},
{
"name": "Packages",
"count": "284"
},
{
"name": "Consent Forms",
"count": null
}
]
},
{
"label": "CLINIC",
"items": [
{
"name": "Machines",
"count": null
},
{
"name": "Technicians",
"count": null
},
{
"name": "Treatment Areas",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Installments",
"count": "19"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "BEAUTY",
"newButton": "+ New Client",
"headline": "Every session on time, every package finished.",
"sub": "Session bookings, package progress, machine usage and consent forms.",
"kpis": [
{
"label": "Sessions today",
"value": "46",
"note": "3 machines"
},
{
"label": "Active packages",
"value": "284",
"note": "6-session plans"
},
{
"label": "Completion",
"value": "78%",
"note": "Packages finished"
},
{
"label": "Installments",
"value": "19",
"note": "Due this week"
},
{
"label": "Revenue",
"value": "$5,870",
"note": "This week"
}
],
"layout": "bars",
"chartTitle": "Sessions per month",
"legend": [
{
"name": "Completed",
"color": "#2563EB"
},
{
"name": "Booked",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Most booked areas",
"listCount": "4 today",
"rows": [
{
"initial": "FL",
"avatarBg": "#F472B6",
"name": "Full legs",
"meta": "31%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "U",
"avatarBg": "#60A5FA",
"name": "Underarms",
"meta": "27%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "F",
"avatarBg": "#34D399",
"name": "Face",
"meta": "22%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "FB",
"avatarBg": "#FBBF24",
"name": "Full body",
"meta": "20%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "MACHINES",
"metric": "Service due",
"value": "1",
"color": "#2563EB"
},
{
"label": "FORMS",
"metric": "Pending signatures",
"value": "4",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "BP-05",
"industry": "beauty",
"slug": "laser-hair-removal-centers",
"company": "SmoothSkin Laser",
"chartSvg": "<svg aria-label=\"Sessions per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"20\" x=\"12\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"20\" x=\"34\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"20\" x=\"77\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"20\" x=\"99\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"20\" x=\"142\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"24\" rx=\"3\" width=\"20\" x=\"164\" y=\"176\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"20\" x=\"207\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"20\" x=\"229\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"20\" x=\"272\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"294\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"337\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"359\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"20\" x=\"402\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"424\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"467\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"20\" x=\"489\" y=\"144\"></rect></svg>",
"donutSvg": null
},
{
"name": "Cosmetics & Skincare Brands",
"tagline": "Retailers, orders and product sell-out.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "86"
},
{
"name": "Retailers",
"count": "140"
},
{
"name": "Online Store",
"count": null
},
{
"name": "Promoters",
"count": null
}
]
},
{
"label": "PRODUCTS",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Launches",
"count": null
},
{
"name": "Stock Levels",
"count": "9"
},
{
"name": "Samples",
"count": null
}
]
},
{
"label": "MARKETING",
"items": [
{
"name": "Influencers",
"count": null
},
{
"name": "Campaigns",
"count": null
}
]
}
],
"label": "BEAUTY",
"newButton": "+ New Order",
"headline": "Know what sells, where, and what to restock.",
"sub": "Retailer orders, online sales, product performance and promoters.",
"kpis": [
{
"label": "Sales",
"value": "$64.2K",
"note": "This month"
},
{
"label": "Retail orders",
"value": "86",
"note": "+14% vs last month"
},
{
"label": "Online share",
"value": "28%",
"note": "Of all sales"
},
{
"label": "Low stock",
"value": "9",
"note": "Products"
},
{
"label": "Repeat buyers",
"value": "41%",
"note": "Online"
}
],
"layout": "line",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Retail",
"color": "#2563EB"
},
{
"name": "Online",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 343",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Best sellers",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Vitamin C serum",
"value": "1,240 units"
},
{
"color": "#059669",
"name": "Daily SPF 50",
"value": "980 units"
},
{
"color": "#F59E0B",
"name": "Hydrating cream",
"value": "760 units"
},
{
"color": "#7C3AED",
"name": "Lip care set",
"value": "540 units"
}
],
"progress": [],
"minis": [
{
"label": "LAUNCH",
"metric": "New range in",
"value": "12 days",
"color": "#2563EB"
},
{
"label": "INFLUENCERS",
"metric": "Posts this month",
"value": "18",
"color": "#C2410C"
},
{
"label": "RETURNS",
"metric": "Rate",
"value": "1.2%",
"color": "#047857"
}
],
"code": "BP-06",
"industry": "beauty",
"slug": "cosmetics-skincare-brands",
"company": "Lumière Cosmetics",
"chartSvg": "<svg aria-label=\"Sales per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,106 L104,114 L208,106 L312,110 L416,89 L520,97 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,129 104,127 208,124 312,141 416,106 520,112\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,106 104,114 208,106 312,110 416,89 520,97\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Best sellers breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"33.9 66.1\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"26.9 73.1\" stroke-dashoffset=\"-9.9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"20.7 79.3\" stroke-dashoffset=\"-37.8\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"14.5 85.5\" stroke-dashoffset=\"-59.5\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Perfume Shops",
"tagline": "Sales, scents and loyal customers.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "126"
},
{
"name": "Customers",
"count": "2840"
},
{
"name": "Loyalty Members",
"count": "1120"
},
{
"name": "Gift Sets",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Fragrances",
"count": null
},
{
"name": "Brands",
"count": null
},
{
"name": "Stock Levels",
"count": "7"
},
{
"name": "Testers",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "BEAUTY",
"newButton": "+ New Sale",
"headline": "Sell more scents and bring clients back.",
"sub": "Store sales, best-selling fragrances, stock and loyalty members.",
"kpis": [
{
"label": "Sales today",
"value": "$3,420",
"note": "126 receipts"
},
{
"label": "Avg ticket",
"value": "$27",
"note": "Per receipt"
},
{
"label": "Loyalty",
"value": "1,120",
"note": "Members"
},
{
"label": "Low stock",
"value": "7",
"note": "Fragrances"
},
{
"label": "Gift sets",
"value": "34",
"note": "Sold this week"
}
],
"layout": "line",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Perfumes",
"color": "#2563EB"
},
{
"name": "Gift sets",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Top families",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Oud and woody",
"value": "36%",
"pct": "36",
"color": "#2563EB"
},
{
"name": "Floral",
"value": "28%",
"pct": "28",
"color": "#059669"
},
{
"name": "Fresh and citrus",
"value": "20%",
"pct": "20",
"color": "#F59E0B"
},
{
"name": "Musk",
"value": "16%",
"pct": "16",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "BRANCHES",
"metric": "Open today",
"value": "3",
"color": "#2563EB"
},
{
"label": "BIRTHDAYS",
"metric": "Customer gifts",
"value": "14",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "BP-07",
"industry": "beauty",
"slug": "perfume-shops",
"company": "Oud & Musk Parfums",
"chartSvg": "<svg aria-label=\"Sales per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"22\" x=\"13\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"26\" rx=\"3\" width=\"22\" x=\"39\" y=\"174\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"88\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"22\" x=\"113\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"162\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"68\" rx=\"3\" width=\"22\" x=\"187\" y=\"132\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"236\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"261\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"311\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"336\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"22\" x=\"385\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"22\" x=\"410\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"22\" x=\"459\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"68\" rx=\"3\" width=\"22\" x=\"484\" y=\"132\"></rect></svg>",
"donutSvg": null
},
{
"name": "Gyms",
"tagline": "Members, check-ins and renewals.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "MEMBERS",
"items": [
{
"name": "Members",
"count": "1840"
},
{
"name": "Check-ins",
"count": "412"
},
{
"name": "Memberships",
"count": null
},
{
"name": "Renewals",
"count": "96"
}
]
},
{
"label": "GYM",
"items": [
{
"name": "Classes",
"count": null
},
{
"name": "Trainers",
"count": null
},
{
"name": "Personal Training",
"count": null
},
{
"name": "Equipment",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FITNESS",
"newButton": "+ New Member",
"headline": "Keep members coming and renewing.",
"sub": "Live check-ins, memberships, classes, trainers and renewals.",
"kpis": [
{
"label": "Active members",
"value": "1,840",
"note": "+62 this month"
},
{
"label": "Check-ins today",
"value": "412",
"note": "Peak 6-8 PM"
},
{
"label": "Renewals due",
"value": "96",
"note": "Next 14 days"
},
{
"label": "Churn",
"value": "3.1%",
"note": "Monthly"
},
{
"label": "Revenue",
"value": "$38.4K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Check-ins per day",
"legend": [
{
"name": "Today",
"color": "#2563EB"
},
{
"name": "Last week",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 483",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Membership plans",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Monthly",
"value": "48%"
},
{
"color": "#059669",
"name": "Quarterly",
"value": "27%"
},
{
"color": "#F59E0B",
"name": "Yearly",
"value": "18%"
},
{
"color": "#7C3AED",
"name": "Day pass",
"value": "7%"
}
],
"progress": [],
"minis": [
{
"label": "CLASSES",
"metric": "Booked today",
"value": "14",
"color": "#2563EB"
},
{
"label": "EQUIPMENT",
"metric": "Repairs open",
"value": "2",
"color": "#C2410C"
},
{
"label": "LEADS",
"metric": "Trial passes",
"value": "23",
"color": "#047857"
}
],
"code": "FS-01",
"industry": "fitness",
"slug": "gyms",
"company": "IronHouse Gym",
"chartSvg": "<svg aria-label=\"Check-ins per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,106 L104,101 L208,99 L312,78 L416,61 L520,59 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,120 104,118 208,122 312,89 416,84 520,74\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,106 104,101 208,99 312,78 416,61 520,59\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Membership plans breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"47.0 53.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"26.0 74.0\" stroke-dashoffset=\"-23.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"17.0 83.0\" stroke-dashoffset=\"-50.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"6.0 94.0\" stroke-dashoffset=\"-68.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Yoga & Pilates Studios",
"tagline": "Classes, instructors and class packs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "620"
},
{
"name": "Bookings",
"count": "96"
},
{
"name": "Class Packs",
"count": "214"
},
{
"name": "Waitlist",
"count": "12"
}
]
},
{
"label": "STUDIO",
"items": [
{
"name": "Classes",
"count": null
},
{
"name": "Instructors",
"count": null
},
{
"name": "Rooms",
"count": null
},
{
"name": "Reformers",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FITNESS",
"newButton": "+ New Client",
"headline": "Every class full, every pack renewed.",
"sub": "Class bookings, waitlists, instructor schedules and class packs.",
"kpis": [
{
"label": "Bookings today",
"value": "96",
"note": "9 classes"
},
{
"label": "Class fill",
"value": "88%",
"note": "Average"
},
{
"label": "Waitlist",
"value": "12",
"note": "For 3 classes"
},
{
"label": "Packs expiring",
"value": "31",
"note": "This month"
},
{
"label": "Revenue",
"value": "$9,860",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Bookings per week",
"legend": [
{
"name": "Booked",
"color": "#2563EB"
},
{
"name": "Attended",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Instructors this week",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Rania",
"value": "Reformer · 14 classes",
"pct": "92",
"color": "#2563EB"
},
{
"name": "Maya",
"value": "Vinyasa · 11 classes",
"pct": "75",
"color": "#059669"
},
{
"name": "Ghina",
"value": "Mat Pilates · 9",
"pct": "62",
"color": "#F59E0B"
},
{
"name": "Sami",
"value": "Yin · 6 classes",
"pct": "42",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "TRIALS",
"metric": "New this week",
"value": "17",
"color": "#2563EB"
},
{
"label": "NO-SHOWS",
"metric": "Rate",
"value": "4%",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "FS-02",
"industry": "fitness",
"slug": "yoga-pilates-studios",
"company": "Lotus Yoga & Pilates",
"chartSvg": "<svg aria-label=\"Bookings per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"48\" rx=\"3\" width=\"22\" x=\"13\" y=\"152\"></rect><rect fill=\"#CBD5E1\" height=\"27\" rx=\"3\" width=\"22\" x=\"39\" y=\"173\"></rect><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"22\" x=\"88\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"22\" x=\"113\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"57\" rx=\"3\" width=\"22\" x=\"162\" y=\"143\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"22\" x=\"187\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"48\" rx=\"3\" width=\"22\" x=\"236\" y=\"152\"></rect><rect fill=\"#CBD5E1\" height=\"28\" rx=\"3\" width=\"22\" x=\"261\" y=\"172\"></rect><rect fill=\"#2563EB\" height=\"48\" rx=\"3\" width=\"22\" x=\"311\" y=\"152\"></rect><rect fill=\"#CBD5E1\" height=\"25\" rx=\"3\" width=\"22\" x=\"336\" y=\"175\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"385\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"410\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"459\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"484\" y=\"152\"></rect></svg>",
"donutSvg": null
},
{
"name": "Martial Arts Academies",
"tagline": "Students, belts and class attendance.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "STUDENTS",
"items": [
{
"name": "Students",
"count": "340"
},
{
"name": "Parents",
"count": null
},
{
"name": "Attendance",
"count": null
},
{
"name": "Belt Gradings",
"count": "22"
}
]
},
{
"label": "ACADEMY",
"items": [
{
"name": "Classes",
"count": null
},
{
"name": "Coaches",
"count": null
},
{
"name": "Competitions",
"count": null
},
{
"name": "Uniforms",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Monthly Fees",
"count": "27"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FITNESS",
"newButton": "+ New Student",
"headline": "Track every student from white belt to black.",
"sub": "Student enrollment, attendance, belt grading and monthly fees.",
"kpis": [
{
"label": "Students",
"value": "340",
"note": "Active"
},
{
"label": "Attendance",
"value": "87%",
"note": "This month"
},
{
"label": "Gradings",
"value": "22",
"note": "Next week"
},
{
"label": "Fees due",
"value": "27",
"note": "Students"
},
{
"label": "Revenue",
"value": "$13.6K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Attendance per week",
"legend": [
{
"name": "Kids",
"color": "#2563EB"
},
{
"name": "Adults",
"color": "#94A3B8"
}
],
"chartTip": "Today · 343",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Students by belt",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "White and yellow",
"value": "41%",
"pct": "41",
"color": "#2563EB"
},
{
"name": "Orange and green",
"value": "28%",
"pct": "28",
"color": "#059669"
},
{
"name": "Blue and brown",
"value": "21%",
"pct": "21",
"color": "#F59E0B"
},
{
"name": "Black belt",
"value": "10%",
"pct": "10",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "TRIALS",
"metric": "Free classes booked",
"value": "9",
"color": "#2563EB"
},
{
"label": "COMPETITION",
"metric": "Students entered",
"value": "14",
"color": "#C2410C"
},
{
"label": "RENEWALS",
"metric": "Due this month",
"value": "31",
"color": "#047857"
}
],
"code": "FS-03",
"industry": "fitness",
"slug": "martial-arts-academies",
"company": "Dragon Martial Arts",
"chartSvg": "<svg aria-label=\"Attendance per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,106 L87,106 L173,104 L260,86 L347,95 L433,99 L520,97 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,129 87,120 173,131 260,99 347,127 433,114 520,125\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,106 87,106 173,104 260,86 347,95 433,99 520,97\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Sports Clubs",
"tagline": "Members, teams and facility bookings.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "MEMBERS",
"items": [
{
"name": "Members",
"count": "2260"
},
{
"name": "Families",
"count": null
},
{
"name": "Memberships",
"count": null
},
{
"name": "Guest Passes",
"count": null
}
]
},
{
"label": "CLUB",
"items": [
{
"name": "Court Bookings",
"count": "64"
},
{
"name": "Teams",
"count": null
},
{
"name": "Coaches",
"count": null
},
{
"name": "Events",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Fees",
"count": "48"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FITNESS",
"newButton": "+ New Member",
"headline": "One place for members, teams and courts.",
"sub": "Memberships, court bookings, team rosters, events and fees.",
"kpis": [
{
"label": "Members",
"value": "2,260",
"note": "412 families"
},
{
"label": "Court bookings",
"value": "64",
"note": "Today"
},
{
"label": "Teams",
"value": "18",
"note": "Active"
},
{
"label": "Fees due",
"value": "48",
"note": "This month"
},
{
"label": "Revenue",
"value": "$72K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Bookings per month",
"legend": [
{
"name": "Courts",
"color": "#2563EB"
},
{
"name": "Pool",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Facility usage",
"listCount": "4 today",
"rows": [
{
"initial": "TC",
"avatarBg": "#F472B6",
"name": "Tennis courts",
"meta": "88% booked",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "FP",
"avatarBg": "#60A5FA",
"name": "Football pitch",
"meta": "76% booked",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "PC",
"avatarBg": "#34D399",
"name": "Padel courts",
"meta": "92% booked",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "B",
"avatarBg": "#FBBF24",
"name": "Basketball",
"meta": "54% booked",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "EVENTS",
"metric": "This month",
"value": "6",
"color": "#2563EB"
},
{
"label": "GUESTS",
"metric": "Passes today",
"value": "21",
"color": "#C2410C"
},
{
"label": "MAINTENANCE",
"metric": "Open jobs",
"value": "3",
"color": "#047857"
}
],
"code": "FS-04",
"industry": "fitness",
"slug": "sports-clubs",
"company": "Cedars Sports Club",
"chartSvg": "<svg aria-label=\"Bookings per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"12\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"20\" x=\"34\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"77\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"20\" x=\"99\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"142\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"20\" x=\"164\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"49\" rx=\"3\" width=\"20\" x=\"207\" y=\"151\"></rect><rect fill=\"#CBD5E1\" height=\"31\" rx=\"3\" width=\"20\" x=\"229\" y=\"169\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"272\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"20\" x=\"294\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"20\" x=\"337\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"20\" x=\"359\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"402\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"20\" x=\"424\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"20\" x=\"467\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"20\" x=\"489\" y=\"150\"></rect></svg>",
"donutSvg": null
},
{
"name": "Personal Trainers",
"tagline": "Clients, sessions and progress.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "48"
},
{
"name": "Sessions",
"count": "26"
},
{
"name": "Packages",
"count": null
},
{
"name": "Check-ins",
"count": "9"
}
]
},
{
"label": "TRAINING",
"items": [
{
"name": "Workout Plans",
"count": null
},
{
"name": "Progress",
"count": null
},
{
"name": "Online Coaching",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": "4"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FITNESS",
"newButton": "+ New Client",
"headline": "Grow your client list and keep them on track.",
"sub": "Session schedule, client packages, progress check-ins and payments.",
"kpis": [
{
"label": "Sessions this week",
"value": "26",
"note": "4 online"
},
{
"label": "Active clients",
"value": "48",
"note": "+5 this month"
},
{
"label": "Avg progress",
"value": "-4.2 kg",
"note": "Last 8 weeks"
},
{
"label": "Packages ending",
"value": "7",
"note": "Renew soon"
},
{
"label": "Income",
"value": "$3,640",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Sessions per week",
"legend": [
{
"name": "In person",
"color": "#2563EB"
},
{
"name": "Online",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 476",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Client goals",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Fat loss",
"value": "46%"
},
{
"color": "#059669",
"name": "Muscle gain",
"value": "28%"
},
{
"color": "#F59E0B",
"name": "Athletic",
"value": "16%"
},
{
"color": "#7C3AED",
"name": "Rehab",
"value": "10%"
}
],
"progress": [],
"minis": [
{
"label": "CHECK-INS",
"metric": "Due today",
"value": "9",
"color": "#2563EB"
},
{
"label": "LEADS",
"metric": "New inquiries",
"value": "6",
"color": "#C2410C"
},
{
"label": "PAYMENTS",
"metric": "Overdue",
"value": "4",
"color": "#047857"
}
],
"code": "FS-05",
"industry": "fitness",
"slug": "personal-trainers",
"company": "Coach Ziad Fitness",
"chartSvg": "<svg aria-label=\"Sessions per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,110 L104,114 L208,103 L312,89 L416,72 L520,61 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,122 104,133 208,125 312,112 416,95 520,76\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,110 104,114 208,103 312,89 416,72 520,61\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Client goals breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"45.0 55.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"27.0 73.0\" stroke-dashoffset=\"-21.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"15.0 85.0\" stroke-dashoffset=\"-49.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"9.0 91.0\" stroke-dashoffset=\"-65.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Swimming Pools",
"tagline": "Lessons, lanes and memberships.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SWIMMERS",
"items": [
{
"name": "Members",
"count": "860"
},
{
"name": "Lessons",
"count": "42"
},
{
"name": "Students",
"count": null
},
{
"name": "Day Passes",
"count": "58"
}
]
},
{
"label": "POOL",
"items": [
{
"name": "Lanes",
"count": null
},
{
"name": "Coaches",
"count": null
},
{
"name": "Lifeguards",
"count": null
},
{
"name": "Water Tests",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FITNESS",
"newButton": "+ New Member",
"headline": "Busy lanes, full lessons and safe swimmers.",
"sub": "Swim lessons, lane bookings, memberships and lifeguard shifts.",
"kpis": [
{
"label": "Lessons today",
"value": "42",
"note": "6 coaches"
},
{
"label": "Day passes",
"value": "58",
"note": "Today"
},
{
"label": "Members",
"value": "860",
"note": "Active"
},
{
"label": "Lane usage",
"value": "79%",
"note": "Peak at 7 AM"
},
{
"label": "Revenue",
"value": "$18.9K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Visitors per day",
"legend": [
{
"name": "Members",
"color": "#2563EB"
},
{
"name": "Day passes",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Lesson levels",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Beginners",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "Kids swim team",
"value": "27%",
"pct": "27",
"color": "#059669"
},
{
"name": "Intermediate",
"value": "21%",
"pct": "21",
"color": "#F59E0B"
},
{
"name": "Adults",
"value": "14%",
"pct": "14",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "WATER",
"metric": "Tests passed",
"value": "100%",
"color": "#2563EB"
},
{
"label": "LIFEGUARDS",
"metric": "On shift",
"value": "4",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Parent rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "FS-06",
"industry": "fitness",
"slug": "swimming-pools",
"company": "AquaLife Swim Center",
"chartSvg": "<svg aria-label=\"Visitors per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"49\" rx=\"3\" width=\"22\" x=\"13\" y=\"151\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"39\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"40\" rx=\"3\" width=\"22\" x=\"88\" y=\"160\"></rect><rect fill=\"#CBD5E1\" height=\"21\" rx=\"3\" width=\"22\" x=\"113\" y=\"179\"></rect><rect fill=\"#2563EB\" height=\"49\" rx=\"3\" width=\"22\" x=\"162\" y=\"151\"></rect><rect fill=\"#CBD5E1\" height=\"25\" rx=\"3\" width=\"22\" x=\"187\" y=\"175\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"236\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"22\" x=\"261\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"311\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"336\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"385\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"22\" x=\"410\" y=\"141\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"22\" x=\"459\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"68\" rx=\"3\" width=\"22\" x=\"484\" y=\"132\"></rect></svg>",
"donutSvg": null
},
{
"name": "Online Stores",
"tagline": "Orders, carts and repeat buyers.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "128"
},
{
"name": "Customers",
"count": "6420"
},
{
"name": "Abandoned Carts",
"count": "37"
},
{
"name": "Returns",
"count": "6"
}
]
},
{
"label": "STORE",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Collections",
"count": null
},
{
"name": "Stock Levels",
"count": null
},
{
"name": "Discounts",
"count": null
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Shipments",
"count": "92"
},
{
"name": "Couriers",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Order",
"headline": "Turn visitors into orders, and orders into regulars.",
"sub": "Orders, abandoned carts, deliveries, returns and customer value.",
"kpis": [
{
"label": "Orders today",
"value": "128",
"note": "+18% vs avg"
},
{
"label": "Revenue",
"value": "$9,460",
"note": "Today"
},
{
"label": "Conversion",
"value": "2.9%",
"note": "Store visits"
},
{
"label": "Abandoned carts",
"value": "37",
"note": "Recover by WhatsApp"
},
{
"label": "Repeat buyers",
"value": "34%",
"note": "Last 90 days"
}
],
"layout": "line",
"chartTitle": "Orders per day",
"legend": [
{
"name": "Orders",
"color": "#2563EB"
},
{
"name": "Last week",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by channel",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Website",
"value": "$4,820",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Instagram",
"value": "$2,310",
"pct": "48",
"color": "#059669"
},
{
"name": "WhatsApp",
"value": "$1,540",
"pct": "32",
"color": "#F59E0B"
},
{
"name": "Marketplace",
"value": "$790",
"pct": "16",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "DELIVERY",
"metric": "Out today",
"value": "92",
"color": "#2563EB"
},
{
"label": "COD",
"metric": "Cash to collect",
"value": "$3,120",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Store rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "RT-01",
"industry": "retail",
"slug": "online-stores",
"company": "ShopNest Online",
"chartSvg": "<svg aria-label=\"Orders per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"22\" x=\"13\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"39\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"88\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"22\" x=\"113\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"22\" x=\"162\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"22\" x=\"187\" y=\"144\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"236\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"22\" x=\"261\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"311\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"22\" x=\"336\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"385\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"64\" rx=\"3\" width=\"22\" x=\"410\" y=\"136\"></rect><rect fill=\"#2563EB\" height=\"116\" rx=\"3\" width=\"22\" x=\"459\" y=\"84\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"22\" x=\"484\" y=\"141\"></rect></svg>",
"donutSvg": null
},
{
"name": "Clothing & Fashion Shops",
"tagline": "Sales, sizes and new collections.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "84"
},
{
"name": "Customers",
"count": "3120"
},
{
"name": "Loyalty",
"count": null
},
{
"name": "Exchanges",
"count": "5"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Collections",
"count": null
},
{
"name": "Products",
"count": null
},
{
"name": "Sizes and Colors",
"count": null
},
{
"name": "Transfers",
"count": "4"
}
]
},
{
"label": "MARKETING",
"items": [
{
"name": "Campaigns",
"count": null
},
{
"name": "Promotions",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Know what sells by size, color and store.",
"sub": "Store sales, stock by size, new arrivals and loyal customers.",
"kpis": [
{
"label": "Sales today",
"value": "$5,240",
"note": "84 receipts"
},
{
"label": "Sell-through",
"value": "62%",
"note": "Winter collection"
},
{
"label": "Avg basket",
"value": "$62",
"note": "Per receipt"
},
{
"label": "Low sizes",
"value": "18",
"note": "Products"
},
{
"label": "Loyalty",
"value": "1,480",
"note": "Members"
}
],
"layout": "bars",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Store",
"color": "#2563EB"
},
{
"name": "Online",
"color": "#94A3B8"
}
],
"chartTip": "Today · 378",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Best categories",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Dresses",
"value": "$14.2K this month",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Knitwear",
"value": "$11.6K this month",
"pct": "72",
"color": "#059669"
},
{
"name": "Denim",
"value": "$8.4K this month",
"pct": "52",
"color": "#F59E0B"
},
{
"name": "Accessories",
"value": "$5.1K this month",
"pct": "32",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "ARRIVALS",
"metric": "New pieces in",
"value": "46",
"color": "#2563EB"
},
{
"label": "TRANSFERS",
"metric": "Between stores",
"value": "4",
"color": "#C2410C"
},
{
"label": "RETURNS",
"metric": "Rate",
"value": "3.4%",
"color": "#047857"
}
],
"code": "RT-02",
"industry": "retail",
"slug": "clothing-fashion-shops",
"company": "Maison Mode Boutique",
"chartSvg": "<svg aria-label=\"Sales per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,131 L87,112 L173,114 L260,122 L347,106 L433,86 L520,87 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,142 87,142 173,139 260,135 347,122 433,97 520,103\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,131 87,112 173,114 260,122 347,106 433,86 520,87\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Shoe Stores",
"tagline": "Sizes, styles and fast-moving pairs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "67"
},
{
"name": "Customers",
"count": "2210"
},
{
"name": "Exchanges",
"count": "4"
},
{
"name": "Reservations",
"count": "9"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Styles",
"count": null
},
{
"name": "Sizes",
"count": null
},
{
"name": "Stock Levels",
"count": "21"
},
{
"name": "Transfers",
"count": null
}
]
},
{
"label": "PARTNERS",
"items": [
{
"name": "Suppliers",
"count": null
},
{
"name": "Purchase Orders",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Never miss a sale because of a missing size.",
"sub": "Sales by style, stock by size, store transfers and returns.",
"kpis": [
{
"label": "Sales today",
"value": "$4,360",
"note": "67 pairs"
},
{
"label": "Avg price",
"value": "$65",
"note": "Per pair"
},
{
"label": "Missing sizes",
"value": "21",
"note": "Fast movers"
},
{
"label": "Reserved pairs",
"value": "9",
"note": "For pickup"
},
{
"label": "Sell-through",
"value": "58%",
"note": "This season"
}
],
"layout": "bars",
"chartTitle": "Pairs sold per week",
"legend": [
{
"name": "Women",
"color": "#2563EB"
},
{
"name": "Men",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Top styles",
"listCount": "4 today",
"rows": [
{
"initial": "S",
"avatarBg": "#F472B6",
"name": "Sneakers",
"meta": "42%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "HA",
"avatarBg": "#60A5FA",
"name": "Heels and flats",
"meta": "26%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "B",
"avatarBg": "#34D399",
"name": "Boots",
"meta": "20%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "K",
"avatarBg": "#FBBF24",
"name": "Kids",
"meta": "12%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "SUPPLIERS",
"metric": "Orders arriving",
"value": "3",
"color": "#2563EB"
},
{
"label": "LOYALTY",
"metric": "Members",
"value": "940",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "RT-03",
"industry": "retail",
"slug": "shoe-stores",
"company": "StepUp Shoes",
"chartSvg": "<svg aria-label=\"Pairs sold per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"20\" x=\"12\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"20\" x=\"34\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"44\" rx=\"3\" width=\"20\" x=\"77\" y=\"156\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"20\" x=\"99\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"20\" x=\"142\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"20\" x=\"164\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"207\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"20\" x=\"229\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"272\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"20\" x=\"294\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"337\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"20\" x=\"359\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"20\" x=\"402\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"20\" x=\"424\" y=\"137\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"467\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"20\" x=\"489\" y=\"134\"></rect></svg>",
"donutSvg": null
},
{
"name": "Jewelry Stores",
"tagline": "Pieces, gold rates and VIP clients.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "12"
},
{
"name": "VIP Clients",
"count": "420"
},
{
"name": "Custom Orders",
"count": "8"
},
{
"name": "Repairs",
"count": "14"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Pieces",
"count": null
},
{
"name": "Gold and Diamonds",
"count": null
},
{
"name": "Certificates",
"count": null
},
{
"name": "Consignment",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Gold Rates",
"count": null
},
{
"name": "Installments",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Every piece tracked, every VIP remembered.",
"sub": "Sales, piece-level stock, gold weight, custom orders and repairs.",
"kpis": [
{
"label": "Sales today",
"value": "$18.6K",
"note": "12 pieces"
},
{
"label": "Gold stock",
"value": "4.2 kg",
"note": "In store"
},
{
"label": "Custom orders",
"value": "8",
"note": "In the workshop"
},
{
"label": "Repairs",
"value": "14",
"note": "Ready: 5"
},
{
"label": "VIP visits",
"value": "6",
"note": "This week"
}
],
"layout": "line",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Gold",
"color": "#2563EB"
},
{
"name": "Diamonds",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 441",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "VIP clients this week",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Mrs. Haddad",
"value": "Bridal set · fitting"
},
{
"color": "#059669",
"name": "Mr. Khoury",
"value": "Watch and ring"
},
{
"color": "#F59E0B",
"name": "Mrs. Nasr",
"value": "Custom necklace"
},
{
"color": "#7C3AED",
"name": "Ms. Rizk",
"value": "Engagement ring"
}
],
"progress": [],
"minis": [
{
"label": "GOLD PRICE",
"metric": "Today per gram",
"value": "$84.6",
"color": "#2563EB"
},
{
"label": "CERTIFICATES",
"metric": "Issued",
"value": "9",
"color": "#C2410C"
},
{
"label": "INSURANCE",
"metric": "Pieces covered",
"value": "100%",
"color": "#047857"
}
],
"code": "RT-04",
"industry": "retail",
"slug": "jewelry-stores",
"company": "Aurum Fine Jewelry",
"chartSvg": "<svg aria-label=\"Sales per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,135 L104,120 L208,103 L312,97 L416,76 L520,70 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,167 104,146 208,122 312,112 416,106 520,91\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,135 104,120 208,103 312,97 416,76 520,70\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"VIP clients this week breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"28.0 72.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"18.4 81.6\" stroke-dashoffset=\"-4.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"23.2 76.8\" stroke-dashoffset=\"-23.4\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"26.4 73.6\" stroke-dashoffset=\"-47.6\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Watch Shops",
"tagline": "Models, serials and service jobs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "9"
},
{
"name": "Clients",
"count": "860"
},
{
"name": "Waitlist",
"count": "23"
},
{
"name": "Reservations",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Models",
"count": null
},
{
"name": "Brands",
"count": null
},
{
"name": "Serial Numbers",
"count": null
},
{
"name": "Warranty Cards",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Repairs",
"count": "17"
},
{
"name": "Battery Jobs",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Sell, service and trace every timepiece.",
"sub": "Sales by brand, serial-number stock, waitlists and repair jobs.",
"kpis": [
{
"label": "Sales today",
"value": "$11.4K",
"note": "9 watches"
},
{
"label": "Waitlist",
"value": "23",
"note": "Limited models"
},
{
"label": "Repairs",
"value": "17",
"note": "In workshop"
},
{
"label": "Warranty",
"value": "6",
"note": "Claims open"
},
{
"label": "Avg ticket",
"value": "$1,270",
"note": "Per sale"
}
],
"layout": "line",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Watches",
"color": "#2563EB"
},
{
"name": "Straps",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by brand",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Swiss luxury",
"value": "46%",
"pct": "46",
"color": "#2563EB"
},
{
"name": "Fashion brands",
"value": "28%",
"pct": "28",
"color": "#059669"
},
{
"name": "Smart watches",
"value": "16%",
"pct": "16",
"color": "#F59E0B"
},
{
"name": "Vintage",
"value": "10%",
"pct": "10",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SERVICE",
"metric": "Ready to collect",
"value": "8",
"color": "#2563EB"
},
{
"label": "STRAPS",
"metric": "Sold this week",
"value": "31",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "RT-05",
"industry": "retail",
"slug": "watch-shops",
"company": "Tempus Watches",
"chartSvg": "<svg aria-label=\"Sales per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"22\" x=\"13\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"27\" rx=\"3\" width=\"22\" x=\"39\" y=\"173\"></rect><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"22\" x=\"88\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"22\" x=\"113\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"162\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"187\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"236\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"261\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"22\" x=\"311\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"22\" x=\"336\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"385\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"31\" rx=\"3\" width=\"22\" x=\"410\" y=\"169\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"459\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"22\" x=\"484\" y=\"139\"></rect></svg>",
"donutSvg": null
},
{
"name": "Mobile Phone & Accessories",
"tagline": "Devices, IMEIs and accessories.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "96"
},
{
"name": "Customers",
"count": "4130"
},
{
"name": "Trade-ins",
"count": "7"
},
{
"name": "Installments",
"count": "24"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Phones",
"count": null
},
{
"name": "IMEI Numbers",
"count": null
},
{
"name": "Accessories",
"count": null
},
{
"name": "Stock Levels",
"count": "15"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Repairs",
"count": "19"
},
{
"name": "Warranty",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Know every phone, every IMEI, every sale.",
"sub": "Device sales with IMEI, accessories, repairs and installment plans.",
"kpis": [
{
"label": "Sales today",
"value": "$7,820",
"note": "96 receipts"
},
{
"label": "Phones sold",
"value": "21",
"note": "Today"
},
{
"label": "Accessories",
"value": "$1,260",
"note": "Today"
},
{
"label": "Repairs",
"value": "19",
"note": "In progress"
},
{
"label": "Installments",
"value": "24",
"note": "Due this week"
}
],
"layout": "bars",
"chartTitle": "Sales per day",
"legend": [
{
"name": "Phones",
"color": "#2563EB"
},
{
"name": "Accessories",
"color": "#94A3B8"
}
],
"chartTip": "Today · 343",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Phones by brand",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Apple",
"value": "44%",
"pct": "44",
"color": "#2563EB"
},
{
"name": "Samsung",
"value": "31%",
"pct": "31",
"color": "#059669"
},
{
"name": "Xiaomi",
"value": "15%",
"pct": "15",
"color": "#F59E0B"
},
{
"name": "Others",
"value": "10%",
"pct": "10",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "TRADE-INS",
"metric": "This week",
"value": "7",
"color": "#2563EB"
},
{
"label": "LOW STOCK",
"metric": "Models",
"value": "15",
"color": "#C2410C"
},
{
"label": "WARRANTY",
"metric": "Open claims",
"value": "4",
"color": "#047857"
}
],
"code": "RT-06",
"industry": "retail",
"slug": "mobile-phone-accessories",
"company": "PhoneZone Store",
"chartSvg": "<svg aria-label=\"Sales per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,142 L87,124 L173,114 L260,106 L347,112 L433,112 L520,97 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,158 87,148 173,148 260,118 347,146 433,131 520,110\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,142 87,124 173,114 260,106 347,112 433,112 520,97\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Electronics Stores",
"tagline": "Sales, warranties and deliveries.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "58"
},
{
"name": "Customers",
"count": "5240"
},
{
"name": "Quotes",
"count": "12"
},
{
"name": "Installments",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Brands",
"count": null
},
{
"name": "Stock Levels",
"count": null
},
{
"name": "Serial Numbers",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Deliveries",
"count": "24"
},
{
"name": "Installations",
"count": "9"
},
{
"name": "Warranty",
"count": "6"
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Big-ticket sales, delivered and serviced right.",
"sub": "Sales by category, deliveries, installations and warranty claims.",
"kpis": [
{
"label": "Sales today",
"value": "$21.3K",
"note": "58 receipts"
},
{
"label": "Deliveries",
"value": "24",
"note": "Scheduled"
},
{
"label": "Installations",
"value": "9",
"note": "Today"
},
{
"label": "Warranty claims",
"value": "6",
"note": "Open"
},
{
"label": "Avg ticket",
"value": "$367",
"note": "Per sale"
}
],
"layout": "bars",
"chartTitle": "Sales per week",
"legend": [
{
"name": "In store",
"color": "#2563EB"
},
{
"name": "Online",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Sales by category",
"listCount": "4 today",
"rows": [
{
"initial": "TA",
"avatarBg": "#F472B6",
"name": "TVs and audio",
"meta": "$48K this month",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "A",
"avatarBg": "#60A5FA",
"name": "Appliances",
"meta": "$41K this month",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "L",
"avatarBg": "#34D399",
"name": "Laptops",
"meta": "$29K this month",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "G",
"avatarBg": "#FBBF24",
"name": "Gaming",
"meta": "$17K this month",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "EXTENDED WARRANTY",
"metric": "Sold this month",
"value": "64",
"color": "#2563EB"
},
{
"label": "RETURNS",
"metric": "Rate",
"value": "1.8%",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.6",
"color": "#047857"
}
],
"code": "RT-07",
"industry": "retail",
"slug": "electronics-stores",
"company": "Volt Electronics",
"chartSvg": "<svg aria-label=\"Sales per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"12\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"20\" x=\"34\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"77\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"20\" x=\"99\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"142\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"20\" x=\"164\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"207\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"20\" x=\"229\" y=\"139\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"20\" x=\"272\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"20\" x=\"294\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"20\" x=\"337\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"20\" x=\"359\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"20\" x=\"402\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"20\" x=\"424\" y=\"141\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"20\" x=\"467\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"489\" y=\"154\"></rect></svg>",
"donutSvg": null
},
{
"name": "Furniture Showrooms",
"tagline": "Quotes, custom orders and delivery.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "34"
},
{
"name": "Quotes",
"count": "22"
},
{
"name": "Orders",
"count": "16"
},
{
"name": "Customers",
"count": null
}
]
},
{
"label": "PRODUCTS",
"items": [
{
"name": "Collections",
"count": null
},
{
"name": "Fabrics and Finishes",
"count": null
},
{
"name": "Stock",
"count": null
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Factory Orders",
"count": "11"
},
{
"name": "Deliveries",
"count": "8"
},
{
"name": "After-sales",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Lead",
"headline": "From showroom visit to delivered living room.",
"sub": "Showroom leads, quotes, custom orders, factory status and delivery.",
"kpis": [
{
"label": "Showroom visits",
"value": "34",
"note": "This week"
},
{
"label": "Open quotes",
"value": "$86K",
"note": "22 quotes"
},
{
"label": "Orders",
"value": "16",
"note": "This month"
},
{
"label": "Delivery time",
"value": "24 days",
"note": "Average"
},
{
"label": "Deposits",
"value": "$31K",
"note": "Collected"
}
],
"layout": "line",
"chartTitle": "Quotes vs orders",
"legend": [
{
"name": "Quotes",
"color": "#2563EB"
},
{
"name": "Orders",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 357",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Pipeline by stage",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "New inquiry",
"value": "12 leads"
},
{
"color": "#059669",
"name": "Quote sent",
"value": "22 quotes"
},
{
"color": "#F59E0B",
"name": "Deposit paid",
"value": "9 orders"
},
{
"color": "#7C3AED",
"name": "In production",
"value": "11 orders"
}
],
"progress": [],
"minis": [
{
"label": "DELIVERIES",
"metric": "This week",
"value": "8",
"color": "#2563EB"
},
{
"label": "FABRICS",
"metric": "Samples out",
"value": "14",
"color": "#C2410C"
},
{
"label": "AFTER-SALES",
"metric": "Open cases",
"value": "3",
"color": "#047857"
}
],
"code": "RT-08",
"industry": "retail",
"slug": "furniture-showrooms",
"company": "Casa Nova Furniture",
"chartSvg": "<svg aria-label=\"Quotes vs orders trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,122 L104,116 L208,106 L312,87 L416,99 L520,93 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,156 104,150 208,125 312,104 416,110 520,118\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,122 104,116 208,106 312,87 416,99 520,93\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Pipeline by stage breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"23.0 77.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"35.0 65.0\" stroke-dashoffset=\"1.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"17.0 83.0\" stroke-dashoffset=\"-35.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"21.0 79.0\" stroke-dashoffset=\"-53.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Home Décor Shops",
"tagline": "Products, gift lists and seasons.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "62"
},
{
"name": "Customers",
"count": "2780"
},
{
"name": "Gift Lists",
"count": "14"
},
{
"name": "Online Orders",
"count": "21"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Categories",
"count": null
},
{
"name": "Seasonal Stock",
"count": null
},
{
"name": "Stock Levels",
"count": "11"
}
]
},
{
"label": "PARTNERS",
"items": [
{
"name": "Suppliers",
"count": null
},
{
"name": "Purchase Orders",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Stock the right pieces for every season.",
"sub": "Sales by category, seasonal stock, gift lists and online orders.",
"kpis": [
{
"label": "Sales today",
"value": "$3,180",
"note": "62 receipts"
},
{
"label": "Online orders",
"value": "21",
"note": "Today"
},
{
"label": "Gift lists",
"value": "14",
"note": "Active"
},
{
"label": "Low stock",
"value": "11",
"note": "Products"
},
{
"label": "Avg basket",
"value": "$51",
"note": "Per receipt"
}
],
"layout": "line",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Store",
"color": "#2563EB"
},
{
"name": "Online",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Top categories",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Candles and scents",
"value": "32%",
"pct": "32",
"color": "#2563EB"
},
{
"name": "Tableware",
"value": "27%",
"pct": "27",
"color": "#059669"
},
{
"name": "Cushions and throws",
"value": "23%",
"pct": "23",
"color": "#F59E0B"
},
{
"name": "Wall art",
"value": "18%",
"pct": "18",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SEASON",
"metric": "Christmas sell-through",
"value": "71%",
"color": "#2563EB"
},
{
"label": "IMPORTS",
"metric": "Containers due",
"value": "2",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "RT-09",
"industry": "retail",
"slug": "home-decor-shops",
"company": "Nest & Co. Décor",
"chartSvg": "<svg aria-label=\"Sales per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"22\" x=\"13\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"39\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"22\" x=\"88\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"22\" x=\"113\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"162\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"187\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"22\" x=\"236\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"22\" x=\"261\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"22\" x=\"311\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"22\" x=\"336\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"22\" x=\"385\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"26\" rx=\"3\" width=\"22\" x=\"410\" y=\"174\"></rect><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"22\" x=\"459\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"22\" x=\"484\" y=\"162\"></rect></svg>",
"donutSvg": null
},
{
"name": "Lighting Stores",
"tagline": "Projects, quotes and fixtures.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Projects",
"count": "18"
},
{
"name": "Quotes",
"count": "26"
},
{
"name": "Architects",
"count": null
},
{
"name": "Orders",
"count": null
}
]
},
{
"label": "PRODUCTS",
"items": [
{
"name": "Fixtures",
"count": null
},
{
"name": "Brands",
"count": null
},
{
"name": "Stock",
"count": null
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Imports",
"count": "3"
},
{
"name": "Deliveries",
"count": null
},
{
"name": "Installations",
"count": "5"
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Project",
"headline": "Win lighting projects and deliver every fixture.",
"sub": "Project quotes, architect leads, orders, imports and installations.",
"kpis": [
{
"label": "Open projects",
"value": "18",
"note": "$212K value"
},
{
"label": "Quotes",
"value": "26",
"note": "Awaiting reply"
},
{
"label": "Won this month",
"value": "$48K",
"note": "7 orders"
},
{
"label": "Imports",
"value": "3",
"note": "On the way"
},
{
"label": "Installs",
"value": "5",
"note": "This week"
}
],
"layout": "bars",
"chartTitle": "Quotes per month",
"legend": [
{
"name": "Quoted",
"color": "#2563EB"
},
{
"name": "Won",
"color": "#94A3B8"
}
],
"chartTip": "Today · 420",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Projects by type",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Residential",
"value": "$96K",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Hotels and restaurants",
"value": "$58K",
"pct": "55",
"color": "#059669"
},
{
"name": "Offices",
"value": "$38K",
"pct": "36",
"color": "#F59E0B"
},
{
"name": "Retail",
"value": "$20K",
"pct": "19",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "ARCHITECTS",
"metric": "Active partners",
"value": "34",
"color": "#2563EB"
},
{
"label": "SAMPLES",
"metric": "Out with clients",
"value": "12",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "RT-10",
"industry": "retail",
"slug": "lighting-stores",
"company": "Lumina Lighting",
"chartSvg": "<svg aria-label=\"Quotes per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,129 L87,139 L173,129 L260,118 L347,116 L433,95 L520,76 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,150 87,171 173,144 260,141 347,144 433,125 520,93\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,129 87,139 173,129 260,118 347,116 433,95 520,76\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Flower Shops",
"tagline": "Orders, deliveries and events.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "ORDERS",
"items": [
{
"name": "Orders",
"count": "54"
},
{
"name": "Customers",
"count": "3410"
},
{
"name": "Subscriptions",
"count": "38"
},
{
"name": "Events",
"count": "6"
}
]
},
{
"label": "SHOP",
"items": [
{
"name": "Arrangements",
"count": null
},
{
"name": "Fresh Stock",
"count": null
},
{
"name": "Florists",
"count": null
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Deliveries",
"count": "41"
},
{
"name": "Drivers",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Order",
"headline": "Fresh orders out on time, every occasion.",
"sub": "Same-day orders, delivery routes, event bookings and fresh stock.",
"kpis": [
{
"label": "Orders today",
"value": "54",
"note": "+22% vs avg"
},
{
"label": "Deliveries",
"value": "41",
"note": "Out now"
},
{
"label": "On-time",
"value": "96%",
"note": "This week"
},
{
"label": "Events",
"value": "6",
"note": "This month"
},
{
"label": "Revenue",
"value": "$3,760",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Orders per day",
"legend": [
{
"name": "Delivery",
"color": "#2563EB"
},
{
"name": "Pickup",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Orders by occasion",
"listCount": "4 today",
"rows": [
{
"initial": "B",
"avatarBg": "#F472B6",
"name": "Birthdays",
"meta": "34%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "LA",
"avatarBg": "#60A5FA",
"name": "Love and romance",
"meta": "26%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "C",
"avatarBg": "#34D399",
"name": "Corporate",
"meta": "22%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "S",
"avatarBg": "#FBBF24",
"name": "Sympathy",
"meta": "18%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "FRESH STOCK",
"metric": "Roses left",
"value": "320",
"color": "#2563EB"
},
{
"label": "SUBSCRIPTIONS",
"metric": "Weekly boxes",
"value": "38",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "RT-11",
"industry": "retail",
"slug": "flower-shops",
"company": "Bloom Flower Studio",
"chartSvg": "<svg aria-label=\"Orders per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"49\" rx=\"3\" width=\"20\" x=\"12\" y=\"151\"></rect><rect fill=\"#CBD5E1\" height=\"24\" rx=\"3\" width=\"20\" x=\"34\" y=\"176\"></rect><rect fill=\"#2563EB\" height=\"49\" rx=\"3\" width=\"20\" x=\"77\" y=\"151\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"20\" x=\"99\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"20\" x=\"142\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"20\" x=\"164\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"20\" x=\"207\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"20\" x=\"229\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"272\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"20\" x=\"294\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"20\" x=\"337\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"64\" rx=\"3\" width=\"20\" x=\"359\" y=\"136\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"20\" x=\"402\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"424\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"467\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"65\" rx=\"3\" width=\"20\" x=\"489\" y=\"135\"></rect></svg>",
"donutSvg": null
},
{
"name": "Gift Shops",
"tagline": "Sales, gift wrapping and corporate orders.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "48"
},
{
"name": "Customers",
"count": null
},
{
"name": "Corporate Orders",
"count": "9"
},
{
"name": "Custom Boxes",
"count": "17"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Wrapping",
"count": null
},
{
"name": "Stock Levels",
"count": null
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Deliveries",
"count": "22"
},
{
"name": "Reminders",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Every gift wrapped, delivered and remembered.",
"sub": "Store sales, corporate gift orders, custom boxes and delivery.",
"kpis": [
{
"label": "Sales today",
"value": "$2,410",
"note": "48 receipts"
},
{
"label": "Corporate",
"value": "9",
"note": "Orders this month"
},
{
"label": "Custom boxes",
"value": "17",
"note": "To prepare"
},
{
"label": "Deliveries",
"value": "22",
"note": "Today"
},
{
"label": "Avg basket",
"value": "$50",
"note": "Per receipt"
}
],
"layout": "line",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Store",
"color": "#2563EB"
},
{
"name": "Corporate",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 238",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Corporate orders",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Bank Audi",
"value": "120 boxes · 18 Dec"
},
{
"color": "#059669",
"name": "Tech Hub SAL",
"value": "60 boxes · 20 Dec"
},
{
"color": "#F59E0B",
"name": "Law Partners",
"value": "35 boxes · 21 Dec"
},
{
"color": "#7C3AED",
"name": "Clinic Group",
"value": "50 boxes · 23 Dec"
}
],
"progress": [],
"minis": [
{
"label": "REMINDERS",
"metric": "Birthdays this week",
"value": "36",
"color": "#2563EB"
},
{
"label": "WRAPPING",
"metric": "Orders",
"value": "41",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "RT-12",
"industry": "retail",
"slug": "gift-shops",
"company": "Wrapped Gift Boutique",
"chartSvg": "<svg aria-label=\"Sales per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,118 L104,116 L208,125 L312,116 L416,124 L520,125 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,135 104,131 208,144 312,131 416,146 520,152\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,118 104,116 208,125 312,116 416,124 520,125\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Corporate orders breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"37.3 62.7\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"22.4 77.6\" stroke-dashoffset=\"-13.3\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"16.0 84.0\" stroke-dashoffset=\"-36.7\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"20.3 79.7\" stroke-dashoffset=\"-53.7\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Toy Stores",
"tagline": "Sales, ages and season peaks.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "73"
},
{
"name": "Customers",
"count": "2960"
},
{
"name": "Birthday Lists",
"count": "12"
},
{
"name": "Online Orders",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Brands",
"count": null
},
{
"name": "Stock Levels",
"count": "16"
},
{
"name": "Pre-orders",
"count": "8"
}
]
},
{
"label": "PARTNERS",
"items": [
{
"name": "Suppliers",
"count": null
},
{
"name": "Purchase Orders",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Ready for every birthday and holiday rush.",
"sub": "Sales by age group, stock, birthday lists and season peaks.",
"kpis": [
{
"label": "Sales today",
"value": "$3,640",
"note": "73 receipts"
},
{
"label": "Holiday peak",
"value": "+48%",
"note": "vs normal week"
},
{
"label": "Low stock",
"value": "16",
"note": "Best sellers"
},
{
"label": "Pre-orders",
"value": "8",
"note": "Waiting"
},
{
"label": "Birthday lists",
"value": "12",
"note": "Active"
}
],
"layout": "line",
"chartTitle": "Sales per week",
"legend": [
{
"name": "This year",
"color": "#2563EB"
},
{
"name": "Last year",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by age",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Babies 0-2",
"value": "22%",
"pct": "22",
"color": "#2563EB"
},
{
"name": "Kids 3-6",
"value": "36%",
"pct": "36",
"color": "#059669"
},
{
"name": "Kids 7-12",
"value": "31%",
"pct": "31",
"color": "#F59E0B"
},
{
"name": "Teens and up",
"value": "11%",
"pct": "11",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "IMPORTS",
"metric": "Arriving this week",
"value": "2",
"color": "#2563EB"
},
{
"label": "GIFT WRAP",
"metric": "Orders today",
"value": "29",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Parent rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "RT-13",
"industry": "retail",
"slug": "toy-stores",
"company": "Playland Toys",
"chartSvg": "<svg aria-label=\"Sales per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"22\" x=\"13\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"22\" x=\"39\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"22\" x=\"88\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"69\" rx=\"3\" width=\"22\" x=\"113\" y=\"131\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"22\" x=\"162\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"22\" x=\"187\" y=\"137\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"236\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"22\" x=\"261\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"311\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"336\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"385\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"410\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"459\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"22\" x=\"484\" y=\"145\"></rect></svg>",
"donutSvg": null
},
{
"name": "Bookstores & Stationery",
"tagline": "Titles, school lists and orders.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "88"
},
{
"name": "Customers",
"count": "3870"
},
{
"name": "School Lists",
"count": "46"
},
{
"name": "Special Orders",
"count": "13"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Titles",
"count": null
},
{
"name": "Stationery",
"count": null
},
{
"name": "Stock Levels",
"count": null
}
]
},
{
"label": "PARTNERS",
"items": [
{
"name": "Publishers",
"count": null
},
{
"name": "Schools",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "The right title on the shelf, the school list ready.",
"sub": "Book and stationery sales, school lists, special orders and stock.",
"kpis": [
{
"label": "Sales today",
"value": "$2,180",
"note": "88 receipts"
},
{
"label": "School lists",
"value": "46",
"note": "To prepare"
},
{
"label": "Special orders",
"value": "13",
"note": "Waiting"
},
{
"label": "Titles in stock",
"value": "12,400",
"note": "Books"
},
{
"label": "Low stock",
"value": "24",
"note": "Items"
}
],
"layout": "bars",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Books",
"color": "#2563EB"
},
{
"name": "Stationery",
"color": "#94A3B8"
}
],
"chartTip": "Today · 189",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Top sections",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "School books",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "Novels",
"value": "24%",
"pct": "24",
"color": "#059669"
},
{
"name": "Stationery",
"value": "22%",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "Kids books",
"value": "16%",
"pct": "16",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SCHOOLS",
"metric": "Partner schools",
"value": "18",
"color": "#2563EB"
},
{
"label": "EVENTS",
"metric": "Book signings",
"value": "2",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "RT-14",
"industry": "retail",
"slug": "bookstores-stationery",
"company": "Pages Bookshop",
"chartSvg": "<svg aria-label=\"Sales per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,142 L87,131 L173,110 L260,116 L347,122 L433,133 L520,139 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,160 87,162 173,129 260,133 347,144 433,154 520,163\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,142 87,131 173,110 260,116 347,122 433,133 520,139\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Supermarkets & Mini-markets",
"tagline": "Sales, fresh stock and suppliers.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "1240"
},
{
"name": "Customers",
"count": null
},
{
"name": "Loyalty",
"count": "3800"
},
{
"name": "Home Delivery",
"count": "46"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Fresh Produce",
"count": null
},
{
"name": "Expiry Alerts",
"count": "28"
},
{
"name": "Stock Levels",
"count": null
}
]
},
{
"label": "PARTNERS",
"items": [
{
"name": "Suppliers",
"count": null
},
{
"name": "Purchase Orders",
"count": "12"
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Full shelves, fast checkouts, fresh stock.",
"sub": "Daily sales, fresh produce, expiry, supplier orders and deliveries.",
"kpis": [
{
"label": "Sales today",
"value": "$18.7K",
"note": "1,240 receipts"
},
{
"label": "Avg basket",
"value": "$15",
"note": "Per receipt"
},
{
"label": "Expiring",
"value": "28",
"note": "Items within 3 days"
},
{
"label": "Supplier orders",
"value": "12",
"note": "Arriving"
},
{
"label": "Deliveries",
"value": "46",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Sales per day",
"legend": [
{
"name": "This week",
"color": "#2563EB"
},
{
"name": "Last week",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Sales by department",
"listCount": "4 today",
"rows": [
{
"initial": "FP",
"avatarBg": "#F472B6",
"name": "Fresh produce",
"meta": "$4.9K",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "DA",
"avatarBg": "#60A5FA",
"name": "Dairy and bakery",
"meta": "$3.8K",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "G",
"avatarBg": "#34D399",
"name": "Grocery",
"meta": "$6.2K",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "H",
"avatarBg": "#FBBF24",
"name": "Household",
"meta": "$2.1K",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "WASTE",
"metric": "This week",
"value": "1.4%",
"color": "#2563EB"
},
{
"label": "LOYALTY",
"metric": "Points used",
"value": "8,200",
"color": "#C2410C"
},
{
"label": "CHECKOUT",
"metric": "Avg wait",
"value": "3 min",
"color": "#047857"
}
],
"code": "RT-15",
"industry": "retail",
"slug": "supermarkets-mini-markets",
"company": "FreshMart Supermarket",
"chartSvg": "<svg aria-label=\"Sales per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"20\" x=\"12\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"31\" rx=\"3\" width=\"20\" x=\"34\" y=\"169\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"77\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"20\" x=\"99\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"142\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"164\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"207\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"229\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"20\" x=\"272\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"294\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"118\" rx=\"3\" width=\"20\" x=\"337\" y=\"82\"></rect><rect fill=\"#CBD5E1\" height=\"72\" rx=\"3\" width=\"20\" x=\"359\" y=\"128\"></rect><rect fill=\"#2563EB\" height=\"135\" rx=\"3\" width=\"20\" x=\"402\" y=\"65\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"20\" x=\"424\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"142\" rx=\"3\" width=\"20\" x=\"467\" y=\"58\"></rect><rect fill=\"#CBD5E1\" height=\"84\" rx=\"3\" width=\"20\" x=\"489\" y=\"116\"></rect></svg>",
"donutSvg": null
},
{
"name": "Pet Shops",
"tagline": "Food, accessories and grooming.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "64"
},
{
"name": "Customers",
"count": null
},
{
"name": "Pets",
"count": "2180"
},
{
"name": "Subscriptions",
"count": "96"
}
]
},
{
"label": "SHOP",
"items": [
{
"name": "Grooming",
"count": "14"
},
{
"name": "Products",
"count": null
},
{
"name": "Stock Levels",
"count": "10"
}
]
},
{
"label": "PARTNERS",
"items": [
{
"name": "Suppliers",
"count": null
},
{
"name": "Purchase Orders",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Never run out of food, never miss a grooming.",
"sub": "Sales, pet food subscriptions, grooming bookings and stock.",
"kpis": [
{
"label": "Sales today",
"value": "$2,640",
"note": "64 receipts"
},
{
"label": "Grooming",
"value": "14",
"note": "Booked today"
},
{
"label": "Food subscriptions",
"value": "96",
"note": "Monthly"
},
{
"label": "Low stock",
"value": "10",
"note": "Products"
},
{
"label": "Repeat buyers",
"value": "61%",
"note": "Last 60 days"
}
],
"layout": "line",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Food",
"color": "#2563EB"
},
{
"name": "Accessories",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 245",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Sales by pet",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Dogs",
"value": "54%"
},
{
"color": "#059669",
"name": "Cats",
"value": "34%"
},
{
"color": "#F59E0B",
"name": "Birds and fish",
"value": "8%"
},
{
"color": "#7C3AED",
"name": "Small pets",
"value": "4%"
}
],
"progress": [],
"minis": [
{
"label": "DELIVERY",
"metric": "Orders today",
"value": "19",
"color": "#2563EB"
},
{
"label": "REMINDERS",
"metric": "Food running out",
"value": "27",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "RT-16",
"industry": "retail",
"slug": "pet-shops",
"company": "Happy Paws Pet Shop",
"chartSvg": "<svg aria-label=\"Sales per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,139 L104,141 L208,131 L312,137 L416,135 L520,124 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,152 104,163 208,142 312,148 416,158 520,150\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,139 104,141 208,131 312,137 416,135 520,124\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Sales by pet breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"53.0 47.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"33.0 67.0\" stroke-dashoffset=\"-29.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"7.0 93.0\" stroke-dashoffset=\"-63.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"3.0 97.0\" stroke-dashoffset=\"-71.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Sports Equipment Stores",
"tagline": "Gear, teams and season orders.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "52"
},
{
"name": "Customers",
"count": null
},
{
"name": "Team Orders",
"count": "7"
},
{
"name": "Schools",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Brands",
"count": null
},
{
"name": "Sizes",
"count": null
},
{
"name": "Stock Levels",
"count": "13"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Custom Printing",
"count": "11"
},
{
"name": "Repairs",
"count": null
}
]
}
],
"label": "RETAIL",
"newButton": "+ New Sale",
"headline": "Equip every athlete and every team.",
"sub": "Sales by sport, team and school orders, stock and customizations.",
"kpis": [
{
"label": "Sales today",
"value": "$4,980",
"note": "52 receipts"
},
{
"label": "Team orders",
"value": "7",
"note": "$12.4K value"
},
{
"label": "Printing jobs",
"value": "11",
"note": "In progress"
},
{
"label": "Low stock",
"value": "13",
"note": "Items"
},
{
"label": "Avg basket",
"value": "$96",
"note": "Per receipt"
}
],
"layout": "line",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Store",
"color": "#2563EB"
},
{
"name": "Teams",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by sport",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Football",
"value": "34%",
"pct": "34",
"color": "#2563EB"
},
{
"name": "Fitness",
"value": "28%",
"pct": "28",
"color": "#059669"
},
{
"name": "Running",
"value": "22%",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "Tennis and padel",
"value": "16%",
"pct": "16",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SCHOOLS",
"metric": "Uniform orders",
"value": "4",
"color": "#2563EB"
},
{
"label": "RACKET",
"metric": "Restrings this week",
"value": "9",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "RT-17",
"industry": "retail",
"slug": "sports-equipment-stores",
"company": "ProGear Sports",
"chartSvg": "<svg aria-label=\"Sales per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"13\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"39\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"88\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"22\" x=\"113\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"22\" x=\"162\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"72\" rx=\"3\" width=\"22\" x=\"187\" y=\"128\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"236\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"22\" x=\"261\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"22\" x=\"311\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"22\" x=\"336\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"385\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"64\" rx=\"3\" width=\"22\" x=\"410\" y=\"136\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"22\" x=\"459\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"22\" x=\"484\" y=\"139\"></rect></svg>",
"donutSvg": null
},
{
"name": "Restaurants",
"tagline": "Tables, orders and kitchen time.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "GUESTS",
"items": [
{
"name": "Reservations",
"count": "64"
},
{
"name": "Guests",
"count": "5120"
},
{
"name": "Waiting List",
"count": "8"
},
{
"name": "Events",
"count": null
}
]
},
{
"label": "RESTAURANT",
"items": [
{
"name": "Tables",
"count": null
},
{
"name": "Menu",
"count": null
},
{
"name": "Orders",
"count": null
},
{
"name": "Kitchen",
"count": null
}
]
},
{
"label": "BACK OFFICE",
"items": [
{
"name": "Inventory",
"count": null
},
{
"name": "Suppliers",
"count": null
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Reservation",
"headline": "A full room, a fast kitchen, happy guests.",
"sub": "Reservations, table turnover, orders, menu performance and reviews.",
"kpis": [
{
"label": "Covers today",
"value": "212",
"note": "64 reservations"
},
{
"label": "Table turnover",
"value": "2.4x",
"note": "Dinner"
},
{
"label": "Avg ticket",
"value": "$38",
"note": "Per guest"
},
{
"label": "Kitchen time",
"value": "14 min",
"note": "Per order"
},
{
"label": "Revenue",
"value": "$8,060",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Covers per day",
"legend": [
{
"name": "Dinner",
"color": "#2563EB"
},
{
"name": "Lunch",
"color": "#94A3B8"
}
],
"chartTip": "Today · 252",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Best-selling dishes",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Mixed grill",
"value": "148 orders",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Fattoush",
"value": "132 orders",
"pct": "80",
"color": "#059669"
},
{
"name": "Shish taouk",
"value": "118 orders",
"pct": "72",
"color": "#F59E0B"
},
{
"name": "Kibbeh",
"value": "86 orders",
"pct": "52",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "STOCK",
"metric": "Items to reorder",
"value": "9",
"color": "#2563EB"
},
{
"label": "WASTE",
"metric": "This week",
"value": "2.1%",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Google rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "FH-01",
"industry": "food-hospitality",
"slug": "restaurants",
"company": "Olive Tree Restaurant",
"chartSvg": "<svg aria-label=\"Covers per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,139 L87,125 L173,125 L260,122 L347,127 L433,116 L520,122 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,165 87,139 173,137 260,150 347,158 433,135 520,141\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,139 87,125 173,125 260,122 347,127 433,116 520,122\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Cafés & Coffee Shops",
"tagline": "Orders, beans and loyal regulars.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "486"
},
{
"name": "Customers",
"count": null
},
{
"name": "Loyalty",
"count": "1940"
},
{
"name": "Pre-orders",
"count": "22"
}
]
},
{
"label": "CAFE",
"items": [
{
"name": "Menu",
"count": null
},
{
"name": "Baristas",
"count": null
},
{
"name": "Branches",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Coffee Beans",
"count": null
},
{
"name": "Milk and Supplies",
"count": "6"
},
{
"name": "Suppliers",
"count": null
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Order",
"headline": "Orders, loyalty and stock in one view.",
"sub": "Orders by hour, best sellers, loyalty cards and bean stock.",
"kpis": [
{
"label": "Orders today",
"value": "486",
"note": "+11% vs avg"
},
{
"label": "Avg ticket",
"value": "$5.60",
"note": "Per order"
},
{
"label": "Loyalty orders",
"value": "42%",
"note": "Of all orders"
},
{
"label": "Peak hour",
"value": "8-9 AM",
"note": "96 orders"
},
{
"label": "Revenue",
"value": "$2,720",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Orders per day",
"legend": [
{
"name": "Coffee",
"color": "#2563EB"
},
{
"name": "Food",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Top drinks",
"listCount": "4 today",
"rows": [
{
"initial": "L",
"avatarBg": "#F472B6",
"name": "Latte",
"meta": "28%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "IS",
"avatarBg": "#60A5FA",
"name": "Iced Spanish latte",
"meta": "24%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "E",
"avatarBg": "#34D399",
"name": "Espresso",
"meta": "18%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "C",
"avatarBg": "#FBBF24",
"name": "Cappuccino",
"meta": "30%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "BEANS",
"metric": "Days of stock",
"value": "9",
"color": "#2563EB"
},
{
"label": "APP",
"metric": "Pre-orders",
"value": "22",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "FH-02",
"industry": "food-hospitality",
"slug": "cafes-coffee-shops",
"company": "Roast & Co. Café",
"chartSvg": "<svg aria-label=\"Orders per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"20\" x=\"12\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"34\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"20\" x=\"77\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"27\" rx=\"3\" width=\"20\" x=\"99\" y=\"173\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"142\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"20\" x=\"164\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"207\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"229\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"20\" x=\"272\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"73\" rx=\"3\" width=\"20\" x=\"294\" y=\"127\"></rect><rect fill=\"#2563EB\" height=\"103\" rx=\"3\" width=\"20\" x=\"337\" y=\"97\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"20\" x=\"359\" y=\"137\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"20\" x=\"402\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"73\" rx=\"3\" width=\"20\" x=\"424\" y=\"127\"></rect><rect fill=\"#2563EB\" height=\"118\" rx=\"3\" width=\"20\" x=\"467\" y=\"82\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"20\" x=\"489\" y=\"144\"></rect></svg>",
"donutSvg": null
},
{
"name": "Bakeries & Pastry Shops",
"tagline": "Orders, production and fresh stock.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "640"
},
{
"name": "Custom Orders",
"count": "18"
},
{
"name": "Corporate Orders",
"count": null
},
{
"name": "Customers",
"count": null
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Production Plan",
"count": null
},
{
"name": "Recipes",
"count": null
},
{
"name": "Ingredients",
"count": "7"
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Branches",
"count": null
},
{
"name": "Deliveries",
"count": "24"
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Sale",
"headline": "Bake the right amount, sell it all fresh.",
"sub": "Daily production, custom cake orders, branch sales and waste.",
"kpis": [
{
"label": "Sales today",
"value": "$3,870",
"note": "640 receipts"
},
{
"label": "Cake orders",
"value": "18",
"note": "This week"
},
{
"label": "Production",
"value": "2,400",
"note": "Items baked"
},
{
"label": "Waste",
"value": "3.2%",
"note": "Today"
},
{
"label": "Deliveries",
"value": "24",
"note": "To branches"
}
],
"layout": "line",
"chartTitle": "Sales per day",
"legend": [
{
"name": "Bread",
"color": "#2563EB"
},
{
"name": "Pastry",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 161",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Custom cake orders",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Birthday cake",
"value": "Fri · 2 kg"
},
{
"color": "#059669",
"name": "Wedding cake",
"value": "Sat · 5 tiers"
},
{
"color": "#F59E0B",
"name": "Baby shower",
"value": "Sun · cupcakes"
},
{
"color": "#7C3AED",
"name": "Corporate",
"value": "Mon · 120 boxes"
}
],
"progress": [],
"minis": [
{
"label": "INGREDIENTS",
"metric": "Low stock",
"value": "7",
"color": "#2563EB"
},
{
"label": "BRANCHES",
"metric": "Open today",
"value": "4",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "FH-03",
"industry": "food-hospitality",
"slug": "bakeries-pastry-shops",
"company": "Golden Crust Bakery",
"chartSvg": "<svg aria-label=\"Sales per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,137 L104,133 L208,144 L312,133 L416,142 L520,146 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,169 104,160 208,179 312,154 416,162 520,163\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,137 104,133 208,144 312,133 416,142 520,146\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Custom cake orders breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"23.1 76.9\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"31.8 68.2\" stroke-dashoffset=\"0.9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"14.5 85.5\" stroke-dashoffset=\"-31.9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"26.6 73.4\" stroke-dashoffset=\"-47.4\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Catering Companies",
"tagline": "Events, menus and kitchen planning.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Inquiries",
"count": "21"
},
{
"name": "Quotes",
"count": "14"
},
{
"name": "Events",
"count": "12"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Menus",
"count": null
},
{
"name": "Kitchen Prep",
"count": null
},
{
"name": "Staff",
"count": null
},
{
"name": "Equipment",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Deposits",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Inquiry",
"headline": "Every event priced, planned and served on time.",
"sub": "Event leads, quotes, menus, guest counts, staff and kitchen prep.",
"kpis": [
{
"label": "Events this month",
"value": "12",
"note": "2,640 guests"
},
{
"label": "Open quotes",
"value": "$64K",
"note": "14 quotes"
},
{
"label": "Win rate",
"value": "46%",
"note": "Last 90 days"
},
{
"label": "Deposits",
"value": "$22K",
"note": "Collected"
},
{
"label": "Margin",
"value": "31%",
"note": "Average"
}
],
"layout": "line",
"chartTitle": "Events per month",
"legend": [
{
"name": "Weddings",
"color": "#2563EB"
},
{
"name": "Corporate",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Upcoming events",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Haddad wedding",
"value": "Sat · 350 guests",
"pct": "95",
"color": "#2563EB"
},
{
"name": "Tech summit",
"value": "Tue · 180 guests",
"pct": "60",
"color": "#059669"
},
{
"name": "Bank gala",
"value": "Thu · 220 guests",
"pct": "72",
"color": "#F59E0B"
},
{
"name": "Engagement",
"value": "Fri · 120 guests",
"pct": "40",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "STAFF",
"metric": "Waiters booked",
"value": "46",
"color": "#2563EB"
},
{
"label": "EQUIPMENT",
"metric": "Items out",
"value": "320",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "FH-04",
"industry": "food-hospitality",
"slug": "catering-companies",
"company": "Feast Catering Co.",
"chartSvg": "<svg aria-label=\"Events per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"22\" x=\"13\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"53\" rx=\"3\" width=\"22\" x=\"39\" y=\"147\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"88\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"22\" x=\"113\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"22\" x=\"162\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"22\" x=\"187\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"22\" x=\"236\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"67\" rx=\"3\" width=\"22\" x=\"261\" y=\"133\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"22\" x=\"311\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"336\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"22\" x=\"385\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"22\" x=\"410\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"22\" x=\"459\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"65\" rx=\"3\" width=\"22\" x=\"484\" y=\"135\"></rect></svg>",
"donutSvg": null
},
{
"name": "Cloud Kitchens",
"tagline": "Brands, orders and delivery apps.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "ORDERS",
"items": [
{
"name": "Orders",
"count": "318"
},
{
"name": "Delivery Apps",
"count": null
},
{
"name": "Customers",
"count": null
}
]
},
{
"label": "BRANDS",
"items": [
{
"name": "Brands",
"count": null
},
{
"name": "Menus",
"count": null
},
{
"name": "Kitchen Stations",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Ingredients",
"count": "8"
},
{
"name": "Prep Lists",
"count": null
},
{
"name": "Suppliers",
"count": null
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Order",
"headline": "Many brands, one kitchen, every order on time.",
"sub": "Orders by brand and app, prep times, ratings and ingredient use.",
"kpis": [
{
"label": "Orders today",
"value": "318",
"note": "4 brands"
},
{
"label": "Prep time",
"value": "11 min",
"note": "Average"
},
{
"label": "Late orders",
"value": "2.4%",
"note": "Today"
},
{
"label": "Revenue",
"value": "$5,240",
"note": "Today"
},
{
"label": "App rating",
"value": "4.6",
"note": "Average"
}
],
"layout": "bars",
"chartTitle": "Orders per day",
"legend": [
{
"name": "Apps",
"color": "#2563EB"
},
{
"name": "Direct",
"color": "#94A3B8"
}
],
"chartTip": "Today · 413",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Orders by brand",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Burger Lab",
"value": "118 orders",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Bowl and Co",
"value": "86 orders",
"pct": "66",
"color": "#059669"
},
{
"name": "Pizza Yard",
"value": "72 orders",
"pct": "55",
"color": "#F59E0B"
},
{
"name": "Sweet Spot",
"value": "42 orders",
"pct": "32",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "INGREDIENTS",
"metric": "To reorder",
"value": "8",
"color": "#2563EB"
},
{
"label": "CANCELLED",
"metric": "Orders today",
"value": "5",
"color": "#C2410C"
},
{
"label": "STATIONS",
"metric": "Busiest",
"value": "Grill",
"color": "#047857"
}
],
"code": "FH-05",
"industry": "food-hospitality",
"slug": "cloud-kitchens",
"company": "KitchenHub Cloud",
"chartSvg": "<svg aria-label=\"Orders per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,104 L87,87 L173,82 L260,84 L347,89 L433,87 L520,78 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,120 87,118 173,101 260,97 347,110 433,104 520,99\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,104 87,87 173,82 260,84 347,89 433,87 520,78\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Food Delivery Businesses",
"tagline": "Orders, drivers and delivery time.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "ORDERS",
"items": [
{
"name": "Orders",
"count": "1240"
},
{
"name": "Customers",
"count": "18400"
},
{
"name": "Restaurants",
"count": "142"
},
{
"name": "Complaints",
"count": "7"
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Drivers",
"count": null
},
{
"name": "Zones",
"count": null
},
{
"name": "Live Tracking",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payouts",
"count": null
},
{
"name": "Cash Collection",
"count": null
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Order",
"headline": "Hot food at the door, every time.",
"sub": "Live orders, driver tracking, delivery times, zones and partner restaurants.",
"kpis": [
{
"label": "Orders today",
"value": "1,240",
"note": "+9% vs avg"
},
{
"label": "Avg delivery",
"value": "27 min",
"note": "Target 30"
},
{
"label": "Drivers online",
"value": "86",
"note": "Of 104"
},
{
"label": "On-time",
"value": "93%",
"note": "Today"
},
{
"label": "Cash to collect",
"value": "$6,820",
"note": "From drivers"
}
],
"layout": "bars",
"chartTitle": "Orders per day",
"legend": [
{
"name": "Delivered",
"color": "#2563EB"
},
{
"name": "Cancelled",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Orders by zone",
"listCount": "4 today",
"rows": [
{
"initial": "B",
"avatarBg": "#F472B6",
"name": "Beirut",
"meta": "46%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "M",
"avatarBg": "#60A5FA",
"name": "Metn",
"meta": "24%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "K",
"avatarBg": "#34D399",
"name": "Kesrouan",
"meta": "18%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "B",
"avatarBg": "#FBBF24",
"name": "Baabda",
"meta": "12%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "COMPLAINTS",
"metric": "Open",
"value": "7",
"color": "#2563EB"
},
{
"label": "PARTNERS",
"metric": "New restaurants",
"value": "5",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Customer rating",
"value": "4.6",
"color": "#047857"
}
],
"code": "FH-06",
"industry": "food-hospitality",
"slug": "food-delivery-businesses",
"company": "QuickBite Delivery",
"chartSvg": "<svg aria-label=\"Orders per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"20\" x=\"12\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"20\" x=\"34\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"77\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"20\" x=\"99\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"142\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"20\" x=\"164\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"207\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"20\" x=\"229\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"272\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"20\" x=\"294\" y=\"134\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"337\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"20\" x=\"359\" y=\"141\"></rect><rect fill=\"#2563EB\" height=\"103\" rx=\"3\" width=\"20\" x=\"402\" y=\"97\"></rect><rect fill=\"#CBD5E1\" height=\"73\" rx=\"3\" width=\"20\" x=\"424\" y=\"127\"></rect><rect fill=\"#2563EB\" height=\"103\" rx=\"3\" width=\"20\" x=\"467\" y=\"97\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"489\" y=\"145\"></rect></svg>",
"donutSvg": null
},
{
"name": "Hotels",
"tagline": "Rooms, guests and revenue.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "FRONT DESK",
"items": [
{
"name": "Reservations",
"count": "37"
},
{
"name": "Guests",
"count": null
},
{
"name": "Check-in and out",
"count": null
},
{
"name": "Rooms",
"count": "41"
}
]
},
{
"label": "SERVICES",
"items": [
{
"name": "Housekeeping",
"count": "28"
},
{
"name": "Guest Requests",
"count": "6"
},
{
"name": "Restaurant",
"count": null
}
]
},
{
"label": "BUSINESS",
"items": [
{
"name": "Corporate Accounts",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Reservation",
"headline": "Higher occupancy, happier guests.",
"sub": "Reservations, occupancy, room status, guest requests and revenue.",
"kpis": [
{
"label": "Occupancy",
"value": "82%",
"note": "+4% vs last week"
},
{
"label": "Arrivals",
"value": "37",
"note": "Today"
},
{
"label": "Avg rate",
"value": "$146",
"note": "Per night"
},
{
"label": "Requests",
"value": "6",
"note": "Open"
},
{
"label": "Revenue",
"value": "$24.6K",
"note": "Today"
}
],
"layout": "line",
"chartTitle": "Occupancy per day",
"legend": [
{
"name": "This week",
"color": "#2563EB"
},
{
"name": "Last week",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 217",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Bookings by source",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Direct",
"value": "38%"
},
{
"color": "#059669",
"name": "Booking sites",
"value": "34%"
},
{
"color": "#F59E0B",
"name": "Travel agents",
"value": "16%"
},
{
"color": "#7C3AED",
"name": "Corporate",
"value": "12%"
}
],
"progress": [],
"minis": [
{
"label": "HOUSEKEEPING",
"metric": "Rooms to clean",
"value": "28",
"color": "#2563EB"
},
{
"label": "VIP",
"metric": "Arrivals today",
"value": "4",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Guest rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "FH-07",
"industry": "food-hospitality",
"slug": "hotels",
"company": "Cedar Bay Hotel",
"chartSvg": "<svg aria-label=\"Occupancy per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,125 L104,133 L208,135 L312,146 L416,152 L520,131 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,144 104,163 208,158 312,162 416,173 520,144\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,125 104,133 208,135 312,146 416,152 520,131\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Bookings by source breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"37.0 63.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"33.0 67.0\" stroke-dashoffset=\"-13.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"15.0 85.0\" stroke-dashoffset=\"-47.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"11.0 89.0\" stroke-dashoffset=\"-63.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Guesthouses & Airbnb Operators",
"tagline": "Listings, stays and cleaning.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "BOOKINGS",
"items": [
{
"name": "Reservations",
"count": "46"
},
{
"name": "Guests",
"count": null
},
{
"name": "Check-ins",
"count": "7"
},
{
"name": "Messages",
"count": "12"
}
]
},
{
"label": "PROPERTIES",
"items": [
{
"name": "Listings",
"count": "18"
},
{
"name": "Cleaning",
"count": "9"
},
{
"name": "Maintenance",
"count": "3"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payouts",
"count": null
},
{
"name": "Owner Statements",
"count": null
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Reservation",
"headline": "Every listing booked, cleaned and reviewed.",
"sub": "Bookings across listings, check-ins, cleaning, payouts and reviews.",
"kpis": [
{
"label": "Occupancy",
"value": "74%",
"note": "18 listings"
},
{
"label": "Check-ins today",
"value": "7",
"note": "Self check-in: 5"
},
{
"label": "Cleanings",
"value": "9",
"note": "Scheduled"
},
{
"label": "Avg rate",
"value": "$92",
"note": "Per night"
},
{
"label": "Payouts",
"value": "$14.2K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Nights booked per week",
"legend": [
{
"name": "Booked",
"color": "#2563EB"
},
{
"name": "Blocked",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Bookings by platform",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Airbnb",
"value": "52%",
"pct": "52",
"color": "#2563EB"
},
{
"name": "Booking.com",
"value": "28%",
"pct": "28",
"color": "#059669"
},
{
"name": "Direct",
"value": "14%",
"pct": "14",
"color": "#F59E0B"
},
{
"name": "Others",
"value": "6%",
"pct": "6",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "MESSAGES",
"metric": "Unanswered",
"value": "12",
"color": "#2563EB"
},
{
"label": "MAINTENANCE",
"metric": "Open jobs",
"value": "3",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Avg rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "FH-08",
"industry": "food-hospitality",
"slug": "guesthouses-airbnb-operators",
"company": "Stay Lebanon Homes",
"chartSvg": "<svg aria-label=\"Nights booked per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"22\" x=\"13\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"39\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"88\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"113\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"22\" x=\"162\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"22\" x=\"187\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"236\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"22\" x=\"261\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"311\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"22\" x=\"336\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"385\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"22\" x=\"410\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"459\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"22\" x=\"484\" y=\"151\"></rect></svg>",
"donutSvg": null
},
{
"name": "Event Venues & Wedding Halls",
"tagline": "Dates, packages and event planning.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Inquiries",
"count": "29"
},
{
"name": "Site Visits",
"count": "8"
},
{
"name": "Bookings",
"count": "14"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "EVENTS",
"items": [
{
"name": "Calendar",
"count": null
},
{
"name": "Packages",
"count": null
},
{
"name": "Suppliers",
"count": null
},
{
"name": "Checklists",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Deposits",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Inquiry",
"headline": "Every date booked, every event perfect.",
"sub": "Date availability, inquiries, packages, deposits and event checklists.",
"kpis": [
{
"label": "Dates booked",
"value": "14",
"note": "Next 60 days"
},
{
"label": "Inquiries",
"value": "29",
"note": "This month"
},
{
"label": "Site visits",
"value": "8",
"note": "This week"
},
{
"label": "Deposits",
"value": "$46K",
"note": "Collected"
},
{
"label": "Avg event",
"value": "$18.5K",
"note": "Per booking"
}
],
"layout": "bars",
"chartTitle": "Inquiries vs bookings",
"legend": [
{
"name": "Inquiries",
"color": "#2563EB"
},
{
"name": "Bookings",
"color": "#94A3B8"
}
],
"chartTip": "Today · 427",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Upcoming events",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Saab wedding",
"value": "Sat · 420 guests",
"pct": "95",
"color": "#2563EB"
},
{
"name": "Graduation gala",
"value": "Fri · 260 guests",
"pct": "62",
"color": "#059669"
},
{
"name": "Corporate dinner",
"value": "Wed · 150",
"pct": "36",
"color": "#F59E0B"
},
{
"name": "Engagement",
"value": "Sun · 180 guests",
"pct": "44",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SUPPLIERS",
"metric": "Confirmed",
"value": "11",
"color": "#2563EB"
},
{
"label": "SATURDAYS",
"metric": "Free in 2027",
"value": "6",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "FH-09",
"industry": "food-hospitality",
"slug": "event-venues-wedding-halls",
"company": "Le Jardin Venue",
"chartSvg": "<svg aria-label=\"Inquiries vs bookings trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,106 L87,101 L173,84 L260,93 L347,80 L433,86 L520,74 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,124 87,133 173,103 260,125 347,95 433,104 520,87\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,106 87,101 173,84 260,93 347,80 433,86 520,74\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Food Manufacturers",
"tagline": "Production, batches and distributors.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "64"
},
{
"name": "Distributors",
"count": "48"
},
{
"name": "Retail Chains",
"count": null
},
{
"name": "Quotes",
"count": null
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Production Runs",
"count": null
},
{
"name": "Batches",
"count": null
},
{
"name": "Recipes",
"count": null
},
{
"name": "Quality Checks",
"count": "5"
}
]
},
{
"label": "SUPPLY",
"items": [
{
"name": "Raw Materials",
"count": "9"
},
{
"name": "Suppliers",
"count": null
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Order",
"headline": "Plan production, trace every batch, ship on time.",
"sub": "Production runs, batches and expiry, distributor orders and quality.",
"kpis": [
{
"label": "Orders",
"value": "64",
"note": "This week"
},
{
"label": "Production",
"value": "18.4 t",
"note": "This week"
},
{
"label": "Batches",
"value": "42",
"note": "Released"
},
{
"label": "Quality holds",
"value": "5",
"note": "Batches"
},
{
"label": "On-time shipping",
"value": "95%",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Output per week",
"legend": [
{
"name": "Produced",
"color": "#2563EB"
},
{
"name": "Shipped",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Sales by product line",
"listCount": "4 today",
"rows": [
{
"initial": "D",
"avatarBg": "#F472B6",
"name": "Dairy",
"meta": "$128K",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "JA",
"avatarBg": "#60A5FA",
"name": "Jams and preserves",
"meta": "$84K",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "P",
"avatarBg": "#34D399",
"name": "Pickles",
"meta": "$56K",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "S",
"avatarBg": "#FBBF24",
"name": "Spices",
"meta": "$38K",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "RAW MATERIALS",
"metric": "To reorder",
"value": "9",
"color": "#2563EB"
},
{
"label": "EXPORT",
"metric": "Containers this month",
"value": "3",
"color": "#C2410C"
},
{
"label": "AUDIT",
"metric": "Food safety score",
"value": "98%",
"color": "#047857"
}
],
"code": "FH-10",
"industry": "food-hospitality",
"slug": "food-manufacturers",
"company": "Mountain Foods SAL",
"chartSvg": "<svg aria-label=\"Output per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"49\" rx=\"3\" width=\"20\" x=\"12\" y=\"151\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"20\" x=\"34\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"20\" x=\"77\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"20\" x=\"99\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"20\" x=\"142\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"31\" rx=\"3\" width=\"20\" x=\"164\" y=\"169\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"207\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"28\" rx=\"3\" width=\"20\" x=\"229\" y=\"172\"></rect><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"20\" x=\"272\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"20\" x=\"294\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"20\" x=\"337\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"20\" x=\"359\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"402\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"20\" x=\"424\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"467\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"489\" y=\"161\"></rect></svg>",
"donutSvg": null
},
{
"name": "Beverage Distributors",
"tagline": "Outlets, routes and collections.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "286"
},
{
"name": "Outlets",
"count": "1240"
},
{
"name": "Sales Reps",
"count": null
},
{
"name": "Promotions",
"count": null
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Routes",
"count": "14"
},
{
"name": "Vans",
"count": null
},
{
"name": "Deliveries",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Collections",
"count": null
},
{
"name": "Credit Limits",
"count": "18"
}
]
}
],
"label": "FOOD & HOSPITALITY",
"newButton": "+ New Order",
"headline": "Every outlet stocked, every route on time.",
"sub": "Outlet orders, van routes, stock by warehouse and cash collection.",
"kpis": [
{
"label": "Orders today",
"value": "286",
"note": "+6% vs avg"
},
{
"label": "Cases delivered",
"value": "4,820",
"note": "Today"
},
{
"label": "Routes",
"value": "14",
"note": "On the road"
},
{
"label": "Collections",
"value": "$31K",
"note": "Today"
},
{
"label": "Overdue",
"value": "$18K",
"note": "18 outlets"
}
],
"layout": "line",
"chartTitle": "Cases per week",
"legend": [
{
"name": "Delivered",
"color": "#2563EB"
},
{
"name": "Returned",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 525",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Sales by channel",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Supermarkets",
"value": "$62K"
},
{
"color": "#059669",
"name": "Restaurants",
"value": "$41K"
},
{
"color": "#F59E0B",
"name": "Mini-markets",
"value": "$34K"
},
{
"color": "#7C3AED",
"name": "Hotels",
"value": "$22K"
}
],
"progress": [],
"minis": [
{
"label": "VANS",
"metric": "Out today",
"value": "14",
"color": "#2563EB"
},
{
"label": "EMPTIES",
"metric": "Crates returned",
"value": "920",
"color": "#C2410C"
},
{
"label": "PROMOTIONS",
"metric": "Active",
"value": "4",
"color": "#047857"
}
],
"code": "FH-11",
"industry": "food-hospitality",
"slug": "beverage-distributors",
"company": "Pure Springs Distribution",
"chartSvg": "<svg aria-label=\"Cases per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,104 L104,93 L208,72 L312,80 L416,59 L520,48 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,131 104,125 208,91 312,95 416,89 520,59\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,104 104,93 208,72 312,80 416,59 520,48\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Sales by channel breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"37.8 62.2\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"24.9 75.1\" stroke-dashoffset=\"-13.8\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"20.6 79.4\" stroke-dashoffset=\"-39.7\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"12.8 87.2\" stroke-dashoffset=\"-61.2\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Architecture Firms",
"tagline": "Projects, phases and fees.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PROJECTS",
"items": [
{
"name": "Projects",
"count": "24"
},
{
"name": "Phases",
"count": null
},
{
"name": "Drawings",
"count": "36"
},
{
"name": "Client Approvals",
"count": "7"
}
]
},
{
"label": "STUDIO",
"items": [
{
"name": "Architects",
"count": null
},
{
"name": "Timesheets",
"count": null
},
{
"name": "Site Visits",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Fee Proposals",
"count": "5"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Project",
"headline": "Every project phase on time and on fee.",
"sub": "Projects by phase, drawings, client approvals, hours and fee billing.",
"kpis": [
{
"label": "Active projects",
"value": "24",
"note": "6 in design"
},
{
"label": "Approvals",
"value": "7",
"note": "Waiting client"
},
{
"label": "Hours logged",
"value": "612",
"note": "This week"
},
{
"label": "Fees billed",
"value": "$48K",
"note": "This month"
},
{
"label": "Proposals",
"value": "5",
"note": "Out for review"
}
],
"layout": "bars",
"chartTitle": "Hours per week",
"legend": [
{
"name": "Logged",
"color": "#2563EB"
},
{
"name": "Planned",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Projects by phase",
"listCount": "4 today",
"rows": [
{
"initial": "C",
"avatarBg": "#F472B6",
"name": "Concept",
"meta": "6 projects",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "DD",
"avatarBg": "#60A5FA",
"name": "Design development",
"meta": "8 projects",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "P",
"avatarBg": "#34D399",
"name": "Permits",
"meta": "4 projects",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "CD",
"avatarBg": "#FBBF24",
"name": "Construction docs",
"meta": "6 projects",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "PERMITS",
"metric": "Pending",
"value": "4",
"color": "#2563EB"
},
{
"label": "SITE VISITS",
"metric": "This week",
"value": "6",
"color": "#C2410C"
},
{
"label": "OVERDUE",
"metric": "Invoices",
"value": "$9,400",
"color": "#047857"
}
],
"code": "CD-01",
"industry": "construction",
"slug": "architecture-firms",
"company": "Studio Arc Architects",
"chartSvg": "<svg aria-label=\"Hours per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"12\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"20\" x=\"34\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"77\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"20\" x=\"99\" y=\"137\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"20\" x=\"142\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"164\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"207\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"53\" rx=\"3\" width=\"20\" x=\"229\" y=\"147\"></rect><rect fill=\"#2563EB\" height=\"103\" rx=\"3\" width=\"20\" x=\"272\" y=\"97\"></rect><rect fill=\"#CBD5E1\" height=\"75\" rx=\"3\" width=\"20\" x=\"294\" y=\"125\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"20\" x=\"337\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"72\" rx=\"3\" width=\"20\" x=\"359\" y=\"128\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"20\" x=\"402\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"20\" x=\"424\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"20\" x=\"467\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"20\" x=\"489\" y=\"160\"></rect></svg>",
"donutSvg": null
},
{
"name": "Interior Design Firms",
"tagline": "Clients, moodboards and orders.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Leads",
"count": "18"
},
{
"name": "Clients",
"count": null
},
{
"name": "Projects",
"count": "14"
},
{
"name": "Approvals",
"count": "6"
}
]
},
{
"label": "DESIGN",
"items": [
{
"name": "Moodboards",
"count": null
},
{
"name": "Product Selections",
"count": null
},
{
"name": "Suppliers",
"count": null
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Purchase Orders",
"count": "22"
},
{
"name": "Installations",
"count": "3"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "From moodboard to the final reveal.",
"sub": "Client projects, design approvals, product orders and installation.",
"kpis": [
{
"label": "Projects",
"value": "14",
"note": "Active"
},
{
"label": "Approvals",
"value": "6",
"note": "Waiting client"
},
{
"label": "Orders",
"value": "22",
"note": "With suppliers"
},
{
"label": "Installs",
"value": "3",
"note": "This week"
},
{
"label": "Revenue",
"value": "$64K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Projects per month",
"legend": [
{
"name": "Started",
"color": "#2563EB"
},
{
"name": "Delivered",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 539",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Project stages",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Concept and moodboard",
"value": "4 projects"
},
{
"color": "#059669",
"name": "Design approved",
"value": "3 projects"
},
{
"color": "#F59E0B",
"name": "Ordering",
"value": "5 projects"
},
{
"color": "#7C3AED",
"name": "Installation",
"value": "2 projects"
}
],
"progress": [],
"minis": [
{
"label": "SAMPLES",
"metric": "Out with clients",
"value": "17",
"color": "#2563EB"
},
{
"label": "LEADS",
"metric": "New this week",
"value": "5",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "CD-02",
"industry": "construction",
"slug": "interior-design-firms",
"company": "Atelier Interiors",
"chartSvg": "<svg aria-label=\"Projects per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,104 L104,86 L208,65 L312,49 L416,48 L520,44 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,129 104,116 208,91 312,80 416,82 520,74\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,104 104,86 208,65 312,49 416,48 520,44\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Project stages breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"27.6 72.4\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"20.4 79.6\" stroke-dashoffset=\"-3.6\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"34.7 65.3\" stroke-dashoffset=\"-25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"13.3 86.7\" stroke-dashoffset=\"-60.7\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Kitchen Design Companies",
"tagline": "Measurements, quotes and installs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "26"
},
{
"name": "Measurements",
"count": "9"
},
{
"name": "3D Designs",
"count": "7"
},
{
"name": "Quotes",
"count": "14"
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Orders",
"count": null
},
{
"name": "Workshop",
"count": null
},
{
"name": "Materials",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Installations",
"count": "4"
},
{
"name": "After-sales",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "Measure, quote, produce and install on time.",
"sub": "Showroom leads, site measurements, 3D designs, quotes and installs.",
"kpis": [
{
"label": "Leads",
"value": "26",
"note": "This month"
},
{
"label": "Measurements",
"value": "9",
"note": "This week"
},
{
"label": "Quotes",
"value": "$118K",
"note": "14 open"
},
{
"label": "Won",
"value": "$42K",
"note": "This month"
},
{
"label": "Install time",
"value": "28 days",
"note": "Average"
}
],
"layout": "line",
"chartTitle": "Quotes vs orders",
"legend": [
{
"name": "Quotes",
"color": "#2563EB"
},
{
"name": "Orders",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Pipeline",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Site measured",
"value": "9 kitchens",
"pct": "55",
"color": "#2563EB"
},
{
"name": "Design sent",
"value": "7 kitchens",
"pct": "45",
"color": "#059669"
},
{
"name": "Quote sent",
"value": "14 kitchens",
"pct": "90",
"color": "#F59E0B"
},
{
"name": "In production",
"value": "6 kitchens",
"pct": "40",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "INSTALLS",
"metric": "This week",
"value": "4",
"color": "#2563EB"
},
{
"label": "WORKTOPS",
"metric": "Waiting cut",
"value": "3",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "CD-03",
"industry": "construction",
"slug": "kitchen-design-companies",
"company": "KitchenCraft Design",
"chartSvg": "<svg aria-label=\"Quotes vs orders bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"13\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"22\" x=\"39\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"22\" x=\"88\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"26\" rx=\"3\" width=\"22\" x=\"113\" y=\"174\"></rect><rect fill=\"#2563EB\" height=\"48\" rx=\"3\" width=\"22\" x=\"162\" y=\"152\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"22\" x=\"187\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"44\" rx=\"3\" width=\"22\" x=\"236\" y=\"156\"></rect><rect fill=\"#CBD5E1\" height=\"28\" rx=\"3\" width=\"22\" x=\"261\" y=\"172\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"311\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"336\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"385\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"22\" x=\"410\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"22\" x=\"459\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"484\" y=\"155\"></rect></svg>",
"donutSvg": null
},
{
"name": "Bathroom & Sanitary Showrooms",
"tagline": "Projects, quotes and deliveries.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "31"
},
{
"name": "Quotes",
"count": "24"
},
{
"name": "Orders",
"count": "12"
},
{
"name": "Contractors",
"count": "86"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Brands",
"count": null
},
{
"name": "Stock Levels",
"count": "14"
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Deliveries",
"count": "9"
},
{
"name": "Back Orders",
"count": "5"
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "Win more bathroom projects and deliver complete.",
"sub": "Contractor and home-owner quotes, orders, stock and deliveries.",
"kpis": [
{
"label": "Quotes",
"value": "24",
"note": "$96K value"
},
{
"label": "Orders",
"value": "12",
"note": "This month"
},
{
"label": "Contractors",
"value": "86",
"note": "Active accounts"
},
{
"label": "Back orders",
"value": "5",
"note": "Waiting supplier"
},
{
"label": "Deliveries",
"value": "9",
"note": "This week"
}
],
"layout": "bars",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Projects",
"color": "#2563EB"
},
{
"name": "Walk-in",
"color": "#94A3B8"
}
],
"chartTip": "Today · 392",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by category",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Tiles",
"value": "$38K",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Sanitary ware",
"value": "$29K",
"pct": "70",
"color": "#059669"
},
{
"name": "Mixers and showers",
"value": "$21K",
"pct": "50",
"color": "#F59E0B"
},
{
"name": "Furniture",
"value": "$12K",
"pct": "28",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "CONTRACTORS",
"metric": "Credit due",
"value": "$14K",
"color": "#2563EB"
},
{
"label": "SAMPLES",
"metric": "Tiles out",
"value": "46",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "CD-04",
"industry": "construction",
"slug": "bathroom-sanitary-showrooms",
"company": "AquaLine Sanitary",
"chartSvg": "<svg aria-label=\"Sales per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,141 L87,144 L173,137 L260,116 L347,101 L433,97 L520,84 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,156 87,158 173,150 260,141 347,135 433,129 520,108\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,141 87,144 173,137 260,116 347,101 433,97 520,84\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Contractors",
"tagline": "Sites, budgets and subcontractors.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PROJECTS",
"items": [
{
"name": "Projects",
"count": "12"
},
{
"name": "Sites",
"count": null
},
{
"name": "Site Reports",
"count": "5"
},
{
"name": "Tasks",
"count": null
}
]
},
{
"label": "COMMERCIAL",
"items": [
{
"name": "Tenders",
"count": "3"
},
{
"name": "BOQ",
"count": null
},
{
"name": "Change Orders",
"count": "4"
},
{
"name": "Invoices",
"count": null
}
]
},
{
"label": "RESOURCES",
"items": [
{
"name": "Subcontractors",
"count": null
},
{
"name": "Equipment",
"count": null
},
{
"name": "Materials",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Project",
"headline": "Every site on schedule and on budget.",
"sub": "Projects, site progress, budgets, subcontractors and payments.",
"kpis": [
{
"label": "Active projects",
"value": "12",
"note": "3 near handover"
},
{
"label": "Budget used",
"value": "64%",
"note": "$8.2M of $12.8M"
},
{
"label": "Behind",
"value": "2",
"note": "Projects"
},
{
"label": "Workers",
"value": "186",
"note": "On site today"
},
{
"label": "Payments due",
"value": "$412K",
"note": "5 invoices"
}
],
"layout": "bars",
"chartTitle": "Progress per week",
"legend": [
{
"name": "Actual",
"color": "#2563EB"
},
{
"name": "Planned",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Projects at a glance",
"listCount": "4 today",
"rows": [
{
"initial": "TB",
"avatarBg": "#F472B6",
"name": "Tower B, Achrafieh",
"meta": "72% · on track",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "VB",
"avatarBg": "#60A5FA",
"name": "Villas, Broummana",
"meta": "48% · 9 days late",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "OH",
"avatarBg": "#34D399",
"name": "Office, Hamra",
"meta": "90% · on track",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "SJ",
"avatarBg": "#FBBF24",
"name": "School, Jounieh",
"meta": "25% · starting",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "SAFETY",
"metric": "Days without incident",
"value": "41",
"color": "#2563EB"
},
{
"label": "MATERIALS",
"metric": "Deliveries today",
"value": "7",
"color": "#C2410C"
},
{
"label": "CHANGE ORDERS",
"metric": "Pending",
"value": "4",
"color": "#047857"
}
],
"code": "CD-05",
"industry": "construction",
"slug": "contractors",
"company": "BuildRight Contracting",
"chartSvg": "<svg aria-label=\"Progress per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"20\" x=\"12\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"34\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"20\" x=\"77\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"20\" x=\"99\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"20\" x=\"142\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"20\" x=\"164\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"207\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"20\" x=\"229\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"272\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"20\" x=\"294\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"20\" x=\"337\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"359\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"20\" x=\"402\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"20\" x=\"424\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"20\" x=\"467\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"74\" rx=\"3\" width=\"20\" x=\"489\" y=\"126\"></rect></svg>",
"donutSvg": null
},
{
"name": "Engineering Consultancies",
"tagline": "Projects, hours and deliverables.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PROJECTS",
"items": [
{
"name": "Projects",
"count": "31"
},
{
"name": "Deliverables",
"count": "44"
},
{
"name": "Site Supervision",
"count": null
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "TEAM",
"items": [
{
"name": "Engineers",
"count": null
},
{
"name": "Timesheets",
"count": null
},
{
"name": "Resources",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Proposals",
"count": "6"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Project",
"headline": "Deliver every study on time and on budget.",
"sub": "Projects, deliverables, engineer hours, site supervision and fees.",
"kpis": [
{
"label": "Projects",
"value": "31",
"note": "Active"
},
{
"label": "Deliverables",
"value": "44",
"note": "Due this month"
},
{
"label": "Utilization",
"value": "81%",
"note": "Engineers"
},
{
"label": "Proposals",
"value": "6",
"note": "$210K value"
},
{
"label": "Billed",
"value": "$96K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Hours per week",
"legend": [
{
"name": "Billable",
"color": "#2563EB"
},
{
"name": "Internal",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 406",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Deliverables by discipline",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Structural",
"value": "14 due"
},
{
"color": "#059669",
"name": "MEP",
"value": "12 due"
},
{
"color": "#F59E0B",
"name": "Civil",
"value": "10 due"
},
{
"color": "#7C3AED",
"name": "Environmental",
"value": "8 due"
}
],
"progress": [],
"minis": [
{
"label": "SUPERVISION",
"metric": "Site visits",
"value": "12",
"color": "#2563EB"
},
{
"label": "OVERDUE",
"metric": "Deliverables",
"value": "3",
"color": "#C2410C"
},
{
"label": "COLLECTIONS",
"metric": "Due",
"value": "$38K",
"color": "#047857"
}
],
"code": "CD-06",
"industry": "construction",
"slug": "engineering-consultancies",
"company": "Meridian Engineering",
"chartSvg": "<svg aria-label=\"Hours per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,114 L104,99 L208,99 L312,84 L416,76 L520,80 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,127 104,125 208,125 312,104 416,95 520,104\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,114 104,99 208,99 312,84 416,76 520,80\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Deliverables by discipline breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"30.8 69.2\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"26.3 73.7\" stroke-dashoffset=\"-6.8\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.7 78.3\" stroke-dashoffset=\"-34.1\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"17.2 82.8\" stroke-dashoffset=\"-56.8\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "MEP Companies",
"tagline": "Projects, technicians and maintenance.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PROJECTS",
"items": [
{
"name": "Projects",
"count": "16"
},
{
"name": "Installations",
"count": null
},
{
"name": "Material Requests",
"count": "8"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Maintenance Contracts",
"count": "42"
},
{
"name": "Tickets",
"count": "13"
},
{
"name": "Technicians",
"count": null
}
]
},
{
"label": "COMMERCIAL",
"items": [
{
"name": "Quotes",
"count": "11"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Project",
"headline": "Install it right, maintain it on time.",
"sub": "Electrical, plumbing and HVAC projects, technicians, AMCs and tickets.",
"kpis": [
{
"label": "Projects",
"value": "16",
"note": "Active"
},
{
"label": "Service tickets",
"value": "13",
"note": "Open"
},
{
"label": "Contracts",
"value": "42",
"note": "Annual maintenance"
},
{
"label": "Quotes",
"value": "11",
"note": "$184K value"
},
{
"label": "Response time",
"value": "3.2h",
"note": "Average"
}
],
"layout": "line",
"chartTitle": "Jobs per week",
"legend": [
{
"name": "Projects",
"color": "#2563EB"
},
{
"name": "Service",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Work by trade",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Electrical",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "HVAC",
"value": "34%",
"pct": "34",
"color": "#059669"
},
{
"name": "Plumbing",
"value": "18%",
"pct": "18",
"color": "#F59E0B"
},
{
"name": "Fire fighting",
"value": "10%",
"pct": "10",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "TECHNICIANS",
"metric": "On site today",
"value": "28",
"color": "#2563EB"
},
{
"label": "MATERIALS",
"metric": "Requests pending",
"value": "8",
"color": "#C2410C"
},
{
"label": "RENEWALS",
"metric": "Contracts due",
"value": "6",
"color": "#047857"
}
],
"code": "CD-07",
"industry": "construction",
"slug": "mep-companies",
"company": "PowerFlow MEP",
"chartSvg": "<svg aria-label=\"Jobs per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"22\" x=\"13\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"39\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"22\" x=\"88\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"113\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"162\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"22\" x=\"187\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"236\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"261\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"22\" x=\"311\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"68\" rx=\"3\" width=\"22\" x=\"336\" y=\"132\"></rect><rect fill=\"#2563EB\" height=\"118\" rx=\"3\" width=\"22\" x=\"385\" y=\"82\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"22\" x=\"410\" y=\"144\"></rect><rect fill=\"#2563EB\" height=\"133\" rx=\"3\" width=\"22\" x=\"459\" y=\"67\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"22\" x=\"484\" y=\"137\"></rect></svg>",
"donutSvg": null
},
{
"name": "Landscaping Companies",
"tagline": "Projects, crews and garden care.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PROJECTS",
"items": [
{
"name": "Leads",
"count": "14"
},
{
"name": "Projects",
"count": "9"
},
{
"name": "Designs",
"count": null
},
{
"name": "Quotes",
"count": "7"
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Maintenance Visits",
"count": "36"
},
{
"name": "Crews",
"count": null
},
{
"name": "Plants and Materials",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Contracts",
"count": "58"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "Beautiful gardens, built and kept on schedule.",
"sub": "Design projects, crew schedules, maintenance visits and plant stock.",
"kpis": [
{
"label": "Projects",
"value": "9",
"note": "In progress"
},
{
"label": "Garden visits",
"value": "36",
"note": "This week"
},
{
"label": "Contracts",
"value": "58",
"note": "Monthly care"
},
{
"label": "Quotes",
"value": "7",
"note": "$62K value"
},
{
"label": "Revenue",
"value": "$27K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Visits per week",
"legend": [
{
"name": "Maintenance",
"color": "#2563EB"
},
{
"name": "Projects",
"color": "#94A3B8"
}
],
"chartTip": "Today · 413",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Crews this week",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Crew A",
"value": "Villas, Rabieh · 12 visits",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Crew B",
"value": "Hotel garden · 8 visits",
"pct": "62",
"color": "#059669"
},
{
"name": "Crew C",
"value": "Irrigation jobs · 9",
"pct": "70",
"color": "#F59E0B"
},
{
"name": "Crew D",
"value": "New project · 4",
"pct": "32",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "IRRIGATION",
"metric": "Systems serviced",
"value": "14",
"color": "#2563EB"
},
{
"label": "NURSERY",
"metric": "Plants in stock",
"value": "2,300",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "CD-08",
"industry": "construction",
"slug": "landscaping-companies",
"company": "GreenLeaf Landscaping",
"chartSvg": "<svg aria-label=\"Visits per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,122 L87,106 L173,101 L260,112 L347,116 L433,99 L520,78 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,146 87,129 173,122 260,135 347,148 433,116 520,93\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,122 87,106 173,101 260,112 347,116 433,99 520,78\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Building Materials Suppliers",
"tagline": "Contractors, orders and deliveries.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "94"
},
{
"name": "Contractors",
"count": "320"
},
{
"name": "Quotes",
"count": "18"
},
{
"name": "Price Lists",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Yards",
"count": null
},
{
"name": "Stock Levels",
"count": "9"
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Trucks",
"count": null
},
{
"name": "Deliveries",
"count": "41"
},
{
"name": "Collections",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Order",
"headline": "Supply every site on time, collect every invoice.",
"sub": "Contractor orders, truck deliveries, stock by yard and credit control.",
"kpis": [
{
"label": "Orders today",
"value": "94",
"note": "$62K value"
},
{
"label": "Deliveries",
"value": "41",
"note": "Trucks out: 12"
},
{
"label": "Credit due",
"value": "$186K",
"note": "Contractors"
},
{
"label": "Overdue",
"value": "$48K",
"note": "22 accounts"
},
{
"label": "Low stock",
"value": "9",
"note": "Items"
}
],
"layout": "bars",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Delivered",
"color": "#2563EB"
},
{
"name": "Pickup",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Sales by product",
"listCount": "4 today",
"rows": [
{
"initial": "C",
"avatarBg": "#F472B6",
"name": "Cement",
"meta": "$84K",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "SR",
"avatarBg": "#60A5FA",
"name": "Steel rebar",
"meta": "$71K",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "B",
"avatarBg": "#34D399",
"name": "Blocks",
"meta": "$38K",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "SA",
"avatarBg": "#FBBF24",
"name": "Sand and gravel",
"meta": "$29K",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "TRUCKS",
"metric": "On the road",
"value": "12",
"color": "#2563EB"
},
{
"label": "QUOTES",
"metric": "Open",
"value": "18",
"color": "#C2410C"
},
{
"label": "PRICE",
"metric": "Steel per ton",
"value": "$640",
"color": "#047857"
}
],
"code": "CD-09",
"industry": "construction",
"slug": "building-materials-suppliers",
"company": "Solid Base Materials",
"chartSvg": "<svg aria-label=\"Sales per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"20\" x=\"12\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"31\" rx=\"3\" width=\"20\" x=\"34\" y=\"169\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"77\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"20\" x=\"99\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"49\" rx=\"3\" width=\"20\" x=\"142\" y=\"151\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"20\" x=\"164\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"46\" rx=\"3\" width=\"20\" x=\"207\" y=\"154\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"20\" x=\"229\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"44\" rx=\"3\" width=\"20\" x=\"272\" y=\"156\"></rect><rect fill=\"#CBD5E1\" height=\"27\" rx=\"3\" width=\"20\" x=\"294\" y=\"173\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"20\" x=\"337\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"20\" x=\"359\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"20\" x=\"402\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"20\" x=\"424\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"20\" x=\"467\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"27\" rx=\"3\" width=\"20\" x=\"489\" y=\"173\"></rect></svg>",
"donutSvg": null
},
{
"name": "Aluminum & Glass Workshops",
"tagline": "Measurements, orders and installs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "22"
},
{
"name": "Measurements",
"count": "11"
},
{
"name": "Quotes",
"count": "16"
},
{
"name": "Orders",
"count": null
}
]
},
{
"label": "WORKSHOP",
"items": [
{
"name": "Production",
"count": "14"
},
{
"name": "Profiles and Glass",
"count": null
},
{
"name": "Cutting Lists",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Installations",
"count": "6"
},
{
"name": "Repairs",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "Measure, cut and install without delays.",
"sub": "Site measurements, quotes, workshop production and installation.",
"kpis": [
{
"label": "Quotes",
"value": "16",
"note": "$74K value"
},
{
"label": "In production",
"value": "14",
"note": "Orders"
},
{
"label": "Installs",
"value": "6",
"note": "This week"
},
{
"label": "Glass orders",
"value": "8",
"note": "With supplier"
},
{
"label": "Lead time",
"value": "18 days",
"note": "Average"
}
],
"layout": "line",
"chartTitle": "Orders per month",
"legend": [
{
"name": "Windows",
"color": "#2563EB"
},
{
"name": "Facades",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 294",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Workshop queue",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Villa windows, Baabda",
"value": "Cutting"
},
{
"color": "#059669",
"name": "Shop front, Jal el Dib",
"value": "Assembly"
},
{
"color": "#F59E0B",
"name": "Shower glass, Dbayeh",
"value": "Glass ordered"
},
{
"color": "#7C3AED",
"name": "Office partitions",
"value": "Ready"
}
],
"progress": [],
"minis": [
{
"label": "MEASUREMENTS",
"metric": "This week",
"value": "11",
"color": "#2563EB"
},
{
"label": "PROFILES",
"metric": "Low stock",
"value": "5",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "CD-10",
"industry": "construction",
"slug": "aluminum-glass-workshops",
"company": "ClearFrame Aluminum",
"chartSvg": "<svg aria-label=\"Orders per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,141 L104,127 L208,120 L312,103 L416,104 L520,110 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,156 104,144 208,133 312,137 416,129 520,122\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,141 104,127 208,120 312,103 416,104 520,110\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Workshop queue breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"23.1 76.9\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"28.3 71.7\" stroke-dashoffset=\"0.9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"12.8 87.2\" stroke-dashoffset=\"-28.4\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"31.8 68.2\" stroke-dashoffset=\"-42.2\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Carpentry & Woodwork",
"tagline": "Orders, workshop and installs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "17"
},
{
"name": "Quotes",
"count": "12"
},
{
"name": "Orders",
"count": "19"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "WORKSHOP",
"items": [
{
"name": "Production",
"count": null
},
{
"name": "Wood and Materials",
"count": null
},
{
"name": "Machines",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Installations",
"count": "5"
},
{
"name": "After-sales",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "Every custom piece made and fitted on time.",
"sub": "Custom orders, workshop production, materials and installations.",
"kpis": [
{
"label": "Orders",
"value": "19",
"note": "In progress"
},
{
"label": "Quotes",
"value": "12",
"note": "$58K value"
},
{
"label": "Installs",
"value": "5",
"note": "This week"
},
{
"label": "Wood stock",
"value": "14 m³",
"note": "In workshop"
},
{
"label": "Lead time",
"value": "21 days",
"note": "Average"
}
],
"layout": "line",
"chartTitle": "Orders per month",
"legend": [
{
"name": "Kitchens",
"color": "#2563EB"
},
{
"name": "Doors and closets",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Production stage",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Cutting",
"value": "6 orders",
"pct": "45",
"color": "#2563EB"
},
{
"name": "Assembly",
"value": "7 orders",
"pct": "55",
"color": "#059669"
},
{
"name": "Painting",
"value": "4 orders",
"pct": "30",
"color": "#F59E0B"
},
{
"name": "Ready to install",
"value": "2 orders",
"pct": "15",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "MACHINES",
"metric": "Service due",
"value": "1",
"color": "#2563EB"
},
{
"label": "MATERIALS",
"metric": "To order",
"value": "6",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "CD-11",
"industry": "construction",
"slug": "carpentry-woodwork",
"company": "Oak & Grain Woodwork",
"chartSvg": "<svg aria-label=\"Orders per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"13\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"22\" x=\"39\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"88\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"113\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"162\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"67\" rx=\"3\" width=\"22\" x=\"187\" y=\"133\"></rect><rect fill=\"#2563EB\" height=\"108\" rx=\"3\" width=\"22\" x=\"236\" y=\"92\"></rect><rect fill=\"#CBD5E1\" height=\"73\" rx=\"3\" width=\"22\" x=\"261\" y=\"127\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"22\" x=\"311\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"22\" x=\"336\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"120\" rx=\"3\" width=\"22\" x=\"385\" y=\"80\"></rect><rect fill=\"#CBD5E1\" height=\"67\" rx=\"3\" width=\"22\" x=\"410\" y=\"133\"></rect><rect fill=\"#2563EB\" height=\"133\" rx=\"3\" width=\"22\" x=\"459\" y=\"67\"></rect><rect fill=\"#CBD5E1\" height=\"89\" rx=\"3\" width=\"22\" x=\"484\" y=\"111\"></rect></svg>",
"donutSvg": null
},
{
"name": "Marble & Stone Companies",
"tagline": "Slabs, projects and cutting.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Projects",
"count": "21"
},
{
"name": "Quotes",
"count": "15"
},
{
"name": "Orders",
"count": null
},
{
"name": "Contractors",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Slabs",
"count": "640"
},
{
"name": "Blocks",
"count": null
},
{
"name": "Stone Types",
"count": null
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Cutting Jobs",
"count": "12"
},
{
"name": "Installations",
"count": "4"
},
{
"name": "Exports",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Project",
"headline": "Track every slab from block to project.",
"sub": "Slab stock, project quotes, cutting jobs, installation and export.",
"kpis": [
{
"label": "Slabs in stock",
"value": "640",
"note": "18 stone types"
},
{
"label": "Quotes",
"value": "15",
"note": "$136K value"
},
{
"label": "Cutting jobs",
"value": "12",
"note": "In workshop"
},
{
"label": "Installs",
"value": "4",
"note": "This week"
},
{
"label": "Exports",
"value": "2",
"note": "Containers"
}
],
"layout": "bars",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Local",
"color": "#2563EB"
},
{
"name": "Export",
"color": "#94A3B8"
}
],
"chartTip": "Today · 413",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by stone",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Marble",
"value": "$64K",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Granite",
"value": "$41K",
"pct": "60",
"color": "#059669"
},
{
"name": "Quartz",
"value": "$29K",
"pct": "42",
"color": "#F59E0B"
},
{
"name": "Travertine",
"value": "$14K",
"pct": "20",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SLABS",
"metric": "Reserved for projects",
"value": "96",
"color": "#2563EB"
},
{
"label": "SAMPLES",
"metric": "Out",
"value": "22",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "CD-12",
"industry": "construction",
"slug": "marble-stone-companies",
"company": "Stone Masters",
"chartSvg": "<svg aria-label=\"Sales per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,104 L87,116 L173,97 L260,86 L347,95 L433,86 L520,78 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,133 87,137 173,108 260,110 347,129 433,106 520,91\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,104 87,116 173,97 260,86 347,95 433,86 520,78\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Paint Suppliers",
"tagline": "Shops, color mixes and painters.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "156"
},
{
"name": "Dealers",
"count": "74"
},
{
"name": "Painters",
"count": "420"
},
{
"name": "Projects",
"count": null
}
]
},
{
"label": "PRODUCTS",
"items": [
{
"name": "Colors",
"count": null
},
{
"name": "Tinting",
"count": null
},
{
"name": "Stock Levels",
"count": "12"
}
]
},
{
"label": "MARKETING",
"items": [
{
"name": "Loyalty",
"count": null
},
{
"name": "Promotions",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Sale",
"headline": "More painters, more mixes, more repeat orders.",
"sub": "Store and dealer sales, tinting, painter loyalty and stock.",
"kpis": [
{
"label": "Sales today",
"value": "$7,840",
"note": "156 receipts"
},
{
"label": "Liters tinted",
"value": "1,260",
"note": "Today"
},
{
"label": "Dealer orders",
"value": "$22K",
"note": "This week"
},
{
"label": "Painter points",
"value": "8,400",
"note": "Redeemed"
},
{
"label": "Low stock",
"value": "12",
"note": "Products"
}
],
"layout": "bars",
"chartTitle": "Liters per week",
"legend": [
{
"name": "Interior",
"color": "#2563EB"
},
{
"name": "Exterior",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Sales by type",
"listCount": "4 today",
"rows": [
{
"initial": "IP",
"avatarBg": "#F472B6",
"name": "Interior paint",
"meta": "46%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "EP",
"avatarBg": "#60A5FA",
"name": "Exterior paint",
"meta": "28%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "W",
"avatarBg": "#34D399",
"name": "Waterproofing",
"meta": "16%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "WA",
"avatarBg": "#FBBF24",
"name": "Wood and metal",
"meta": "10%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "PAINTERS",
"metric": "Active this month",
"value": "212",
"color": "#2563EB"
},
{
"label": "COLOR CARDS",
"metric": "Requests",
"value": "48",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Dealer rating",
"value": "4.6",
"color": "#047857"
}
],
"code": "CD-13",
"industry": "construction",
"slug": "paint-suppliers",
"company": "ColorPro Paints",
"chartSvg": "<svg aria-label=\"Liters per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"20\" x=\"12\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"20\" x=\"34\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"20\" x=\"77\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"20\" x=\"99\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"142\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"20\" x=\"164\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"207\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"229\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"272\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"20\" x=\"294\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"20\" x=\"337\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"69\" rx=\"3\" width=\"20\" x=\"359\" y=\"131\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"402\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"64\" rx=\"3\" width=\"20\" x=\"424\" y=\"136\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"467\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"20\" x=\"489\" y=\"158\"></rect></svg>",
"donutSvg": null
},
{
"name": "Elevator Companies",
"tagline": "Installs, contracts and breakdowns.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "12"
},
{
"name": "Quotes",
"count": "8"
},
{
"name": "Projects",
"count": "14"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Maintenance Contracts",
"count": "386"
},
{
"name": "Breakdown Calls",
"count": "7"
},
{
"name": "Technicians",
"count": null
},
{
"name": "Inspections",
"count": "21"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Spare Parts",
"count": null
},
{
"name": "Purchase Orders",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "Every lift installed, serviced and running.",
"sub": "New installations, maintenance contracts, breakdown calls and parts.",
"kpis": [
{
"label": "Contracts",
"value": "386",
"note": "Elevators serviced"
},
{
"label": "Breakdowns",
"value": "7",
"note": "Open now"
},
{
"label": "Response",
"value": "42 min",
"note": "Average"
},
{
"label": "Installs",
"value": "14",
"note": "In progress"
},
{
"label": "Inspections",
"value": "21",
"note": "Due this month"
}
],
"layout": "line",
"chartTitle": "Calls per week",
"legend": [
{
"name": "Breakdowns",
"color": "#2563EB"
},
{
"name": "Planned visits",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 273",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Installations",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Tower A, Dbayeh",
"value": "Rails installed"
},
{
"color": "#059669",
"name": "Hotel, Achrafieh",
"value": "Testing"
},
{
"color": "#F59E0B",
"name": "Hospital, Jbeil",
"value": "Cabin fitting"
},
{
"color": "#7C3AED",
"name": "Residential, Aley",
"value": "Starting"
}
],
"progress": [],
"minis": [
{
"label": "PARTS",
"metric": "Low stock",
"value": "6",
"color": "#2563EB"
},
{
"label": "RENEWALS",
"metric": "Contracts due",
"value": "18",
"color": "#C2410C"
},
{
"label": "UPTIME",
"metric": "Elevators running",
"value": "99.1%",
"color": "#047857"
}
],
"code": "CD-14",
"industry": "construction",
"slug": "elevator-companies",
"company": "LiftTech Elevators",
"chartSvg": "<svg aria-label=\"Calls per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,137 L104,148 L208,142 L312,122 L416,129 L520,116 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,165 104,163 208,165 312,150 416,142 520,142\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,137 104,148 208,142 312,122 416,129 520,116\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Installations breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"23.5 76.5\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"35.7 64.3\" stroke-dashoffset=\"0.5\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"29.6 70.4\" stroke-dashoffset=\"-36.2\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"7.2 92.8\" stroke-dashoffset=\"-66.8\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Solar Energy Installers",
"tagline": "Site surveys, installs and service.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "48"
},
{
"name": "Site Surveys",
"count": "12"
},
{
"name": "Quotes",
"count": "19"
},
{
"name": "Financing",
"count": null
}
]
},
{
"label": "PROJECTS",
"items": [
{
"name": "Installations",
"count": "8"
},
{
"name": "Panels and Inverters",
"count": null
},
{
"name": "Batteries",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Monitoring",
"count": null
},
{
"name": "Service Tickets",
"count": "6"
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "From roof survey to a running solar system.",
"sub": "Leads, site surveys, system sizing quotes, installs and monitoring.",
"kpis": [
{
"label": "Leads",
"value": "48",
"note": "This month"
},
{
"label": "Quotes",
"value": "19",
"note": "$142K value"
},
{
"label": "Installs",
"value": "8",
"note": "This month"
},
{
"label": "kW installed",
"value": "186 kW",
"note": "This year"
},
{
"label": "Tickets",
"value": "6",
"note": "Open"
}
],
"layout": "line",
"chartTitle": "Installs per month",
"legend": [
{
"name": "Residential",
"color": "#2563EB"
},
{
"name": "Commercial",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Pipeline",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Site survey",
"value": "12 leads",
"pct": "55",
"color": "#2563EB"
},
{
"name": "Quote sent",
"value": "19 leads",
"pct": "90",
"color": "#059669"
},
{
"name": "Deposit paid",
"value": "7 projects",
"pct": "33",
"color": "#F59E0B"
},
{
"name": "Installed",
"value": "8 projects",
"pct": "38",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "STOCK",
"metric": "Panels in stock",
"value": "420",
"color": "#2563EB"
},
{
"label": "MONITORING",
"metric": "Systems online",
"value": "96%",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "CD-15",
"industry": "construction",
"slug": "solar-energy-installers",
"company": "SunPower Solutions",
"chartSvg": "<svg aria-label=\"Installs per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"48\" rx=\"3\" width=\"22\" x=\"13\" y=\"152\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"39\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"44\" rx=\"3\" width=\"22\" x=\"88\" y=\"156\"></rect><rect fill=\"#CBD5E1\" height=\"22\" rx=\"3\" width=\"22\" x=\"113\" y=\"178\"></rect><rect fill=\"#2563EB\" height=\"42\" rx=\"3\" width=\"22\" x=\"162\" y=\"158\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"22\" x=\"187\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"42\" rx=\"3\" width=\"22\" x=\"236\" y=\"158\"></rect><rect fill=\"#CBD5E1\" height=\"21\" rx=\"3\" width=\"22\" x=\"261\" y=\"179\"></rect><rect fill=\"#2563EB\" height=\"42\" rx=\"3\" width=\"22\" x=\"311\" y=\"158\"></rect><rect fill=\"#CBD5E1\" height=\"22\" rx=\"3\" width=\"22\" x=\"336\" y=\"178\"></rect><rect fill=\"#2563EB\" height=\"36\" rx=\"3\" width=\"22\" x=\"385\" y=\"164\"></rect><rect fill=\"#CBD5E1\" height=\"22\" rx=\"3\" width=\"22\" x=\"410\" y=\"178\"></rect><rect fill=\"#2563EB\" height=\"32\" rx=\"3\" width=\"22\" x=\"459\" y=\"168\"></rect><rect fill=\"#CBD5E1\" height=\"23\" rx=\"3\" width=\"22\" x=\"484\" y=\"177\"></rect></svg>",
"donutSvg": null
},
{
"name": "Fireplace & Stove Suppliers",
"tagline": "Showroom, installs and the season.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "34"
},
{
"name": "Site Visits",
"count": "11"
},
{
"name": "Quotes",
"count": "21"
},
{
"name": "Orders",
"count": null
}
]
},
{
"label": "PRODUCTS",
"items": [
{
"name": "Fireplaces",
"count": null
},
{
"name": "Stoves",
"count": null
},
{
"name": "BBQ",
"count": null
},
{
"name": "Stock",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Installations",
"count": "9"
},
{
"name": "Chimney Service",
"count": "14"
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "Sell and install every fireplace before winter.",
"sub": "Showroom leads, site visits, quotes, installations and service.",
"kpis": [
{
"label": "Leads",
"value": "34",
"note": "This month"
},
{
"label": "Quotes",
"value": "21",
"note": "$68K value"
},
{
"label": "Installs",
"value": "9",
"note": "Waiting list"
},
{
"label": "Winter sales",
"value": "+38%",
"note": "vs last season"
},
{
"label": "Service calls",
"value": "14",
"note": "Chimney cleaning"
}
],
"layout": "bars",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Fireplaces",
"color": "#2563EB"
},
{
"name": "Stoves",
"color": "#94A3B8"
}
],
"chartTip": "Today · 294",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by product",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Wood fireplaces",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "Pellet stoves",
"value": "26%",
"pct": "26",
"color": "#059669"
},
{
"name": "Gas fireplaces",
"value": "22%",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "BBQ",
"value": "14%",
"pct": "14",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "INSTALLS",
"metric": "Lead time",
"value": "12 days",
"color": "#2563EB"
},
{
"label": "STOCK",
"metric": "Models available",
"value": "24",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "CD-16",
"industry": "construction",
"slug": "fireplace-stove-suppliers",
"company": "Hearth & Home Fireplaces",
"chartSvg": "<svg aria-label=\"Sales per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,124 L87,120 L173,110 L260,103 L347,101 L433,103 L520,110 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,141 87,131 173,144 260,125 347,116 433,114 520,133\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,124 87,120 173,110 260,103 347,101 433,103 520,110\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Swimming Pool Contractors",
"tagline": "Pool builds and maintenance.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PROJECTS",
"items": [
{
"name": "Leads",
"count": "16"
},
{
"name": "Quotes",
"count": "9"
},
{
"name": "Pool Builds",
"count": "6"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Maintenance Contracts",
"count": "84"
},
{
"name": "Visits",
"count": "52"
},
{
"name": "Service Calls",
"count": "5"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Chemicals",
"count": null
},
{
"name": "Pumps and Filters",
"count": null
}
]
}
],
"label": "CONSTRUCTION",
"newButton": "+ New Lead",
"headline": "Build pools on time and keep them sparkling.",
"sub": "Pool projects, maintenance routes, chemicals stock and service calls.",
"kpis": [
{
"label": "Pool builds",
"value": "6",
"note": "In progress"
},
{
"label": "Contracts",
"value": "84",
"note": "Weekly service"
},
{
"label": "Visits",
"value": "52",
"note": "This week"
},
{
"label": "Quotes",
"value": "9",
"note": "$146K value"
},
{
"label": "Calls",
"value": "5",
"note": "Open"
}
],
"layout": "bars",
"chartTitle": "Visits per week",
"legend": [
{
"name": "Maintenance",
"color": "#2563EB"
},
{
"name": "Repairs",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Builds in progress",
"listCount": "4 today",
"rows": [
{
"initial": "VF",
"avatarBg": "#F472B6",
"name": "Villa, Faqra",
"meta": "Tiling",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "HB",
"avatarBg": "#60A5FA",
"name": "Hotel, Batroun",
"meta": "Excavation",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "VR",
"avatarBg": "#34D399",
"name": "Villa, Rabieh",
"meta": "Plumbing",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "CJ",
"avatarBg": "#FBBF24",
"name": "Chalet, Jounieh",
"meta": "Handover",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "CHEMICALS",
"metric": "Days of stock",
"value": "18",
"color": "#2563EB"
},
{
"label": "RENEWALS",
"metric": "Season contracts",
"value": "22",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "CD-17",
"industry": "construction",
"slug": "swimming-pool-contractors",
"company": "BlueWave Pools",
"chartSvg": "<svg aria-label=\"Visits per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"12\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"34\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"77\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"99\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"142\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"20\" x=\"164\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"207\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"53\" rx=\"3\" width=\"20\" x=\"229\" y=\"147\"></rect><rect fill=\"#2563EB\" height=\"116\" rx=\"3\" width=\"20\" x=\"272\" y=\"84\"></rect><rect fill=\"#CBD5E1\" height=\"77\" rx=\"3\" width=\"20\" x=\"294\" y=\"123\"></rect><rect fill=\"#2563EB\" height=\"122\" rx=\"3\" width=\"20\" x=\"337\" y=\"78\"></rect><rect fill=\"#CBD5E1\" height=\"67\" rx=\"3\" width=\"20\" x=\"359\" y=\"133\"></rect><rect fill=\"#2563EB\" height=\"114\" rx=\"3\" width=\"20\" x=\"402\" y=\"86\"></rect><rect fill=\"#CBD5E1\" height=\"79\" rx=\"3\" width=\"20\" x=\"424\" y=\"121\"></rect><rect fill=\"#2563EB\" height=\"104\" rx=\"3\" width=\"20\" x=\"467\" y=\"96\"></rect><rect fill=\"#CBD5E1\" height=\"75\" rx=\"3\" width=\"20\" x=\"489\" y=\"125\"></rect></svg>",
"donutSvg": null
},
{
"name": "Real Estate Agencies",
"tagline": "Leads, viewings and deals.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "42"
},
{
"name": "Buyers",
"count": null
},
{
"name": "Viewings",
"count": "16"
},
{
"name": "Offers",
"count": "9"
},
{
"name": "Deals",
"count": null
}
]
},
{
"label": "PROPERTIES",
"items": [
{
"name": "Listings",
"count": "186"
},
{
"name": "Owners",
"count": null
},
{
"name": "Open Houses",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Commissions",
"count": null
},
{
"name": "Payment Plans",
"count": null
}
]
}
],
"label": "REAL ESTATE",
"newButton": "+ New Lead",
"headline": "Match the right buyer to the right property.",
"sub": "Leads, listings, viewings, offers and agent commissions.",
"kpis": [
{
"label": "Leads",
"value": "42",
"note": "This week"
},
{
"label": "Listings",
"value": "186",
"note": "Active"
},
{
"label": "Viewings",
"value": "16",
"note": "This week"
},
{
"label": "Offers",
"value": "9",
"note": "Under review"
},
{
"label": "Commission",
"value": "$38K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Leads per week",
"legend": [
{
"name": "Leads",
"color": "#2563EB"
},
{
"name": "Viewings",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 301",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Agents this week",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Rania Haddad",
"value": "6 viewings · 2 offers"
},
{
"color": "#059669",
"name": "Marc Nassar",
"value": "5 viewings · 1 offer"
},
{
"color": "#F59E0B",
"name": "Joy Khalil",
"value": "3 viewings · 3 offers"
},
{
"color": "#7C3AED",
"name": "Elie Saade",
"value": "2 viewings"
}
],
"progress": [],
"minis": [
{
"label": "PORTALS",
"metric": "Listings published",
"value": "164",
"color": "#2563EB"
},
{
"label": "FOLLOW-UPS",
"metric": "Due today",
"value": "23",
"color": "#C2410C"
},
{
"label": "CLOSED",
"metric": "Deals this month",
"value": "4",
"color": "#047857"
}
],
"code": "RE-01",
"industry": "real-estate",
"slug": "real-estate-agencies",
"company": "Prime Homes Realty",
"chartSvg": "<svg aria-label=\"Leads per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,127 L104,114 L208,114 L312,110 L416,108 L520,108 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,162 104,139 208,129 312,135 416,122 520,125\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,127 104,114 208,114 312,110 416,108 520,108\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Agents this week breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"30.6 69.4\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"23.6 76.4\" stroke-dashoffset=\"-6.6\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"28.8 71.2\" stroke-dashoffset=\"-31.1\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"13.0 87.0\" stroke-dashoffset=\"-61.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Property Developers",
"tagline": "Projects, units and buyers.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "64"
},
{
"name": "Reservations",
"count": "12"
},
{
"name": "Contracts",
"count": "8"
},
{
"name": "Buyers",
"count": null
}
]
},
{
"label": "PROJECTS",
"items": [
{
"name": "Projects",
"count": "4"
},
{
"name": "Units",
"count": "312"
},
{
"name": "Floor Plans",
"count": null
},
{
"name": "Construction Updates",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Installments",
"count": "46"
},
{
"name": "Collections",
"count": null
}
]
}
],
"label": "REAL ESTATE",
"newButton": "+ New Lead",
"headline": "Sell out every project, collect every installment.",
"sub": "Projects, unit availability, reservations, contracts and installments.",
"kpis": [
{
"label": "Units sold",
"value": "208",
"note": "Of 312"
},
{
"label": "Reservations",
"value": "12",
"note": "This month"
},
{
"label": "Installments",
"value": "46",
"note": "Due this month"
},
{
"label": "Collected",
"value": "$1.2M",
"note": "This quarter"
},
{
"label": "Sales value",
"value": "$38M",
"note": "To date"
}
],
"layout": "line",
"chartTitle": "Units sold per month",
"legend": [
{
"name": "Reserved",
"color": "#2563EB"
},
{
"name": "Sold",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by project",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Horizon Towers",
"value": "86% sold",
"pct": "86",
"color": "#2563EB"
},
{
"name": "Garden Residences",
"value": "71% sold",
"pct": "71",
"color": "#059669"
},
{
"name": "Sea View Villas",
"value": "54% sold",
"pct": "54",
"color": "#F59E0B"
},
{
"name": "City Lofts",
"value": "32% sold",
"pct": "32",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "HANDOVER",
"metric": "Units this quarter",
"value": "24",
"color": "#2563EB"
},
{
"label": "BROKERS",
"metric": "Active partners",
"value": "18",
"color": "#C2410C"
},
{
"label": "OVERDUE",
"metric": "Installments",
"value": "$94K",
"color": "#047857"
}
],
"code": "RE-02",
"industry": "real-estate",
"slug": "property-developers",
"company": "Horizon Developments",
"chartSvg": "<svg aria-label=\"Units sold per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"13\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"22\" x=\"39\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"88\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"113\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"162\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"187\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"236\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"261\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"311\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"336\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"22\" x=\"385\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"22\" x=\"410\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"459\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"22\" x=\"484\" y=\"153\"></rect></svg>",
"donutSvg": null
},
{
"name": "Property Management Companies",
"tagline": "Tenants, rent and maintenance.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "TENANTS",
"items": [
{
"name": "Tenants",
"count": "486"
},
{
"name": "Leases",
"count": "62"
},
{
"name": "Rent Collection",
"count": null
},
{
"name": "Requests",
"count": "19"
}
]
},
{
"label": "PROPERTIES",
"items": [
{
"name": "Buildings",
"count": "24"
},
{
"name": "Units",
"count": "540"
},
{
"name": "Inspections",
"count": null
}
]
},
{
"label": "OWNERS",
"items": [
{
"name": "Owners",
"count": null
},
{
"name": "Statements",
"count": null
}
]
}
],
"label": "REAL ESTATE",
"newButton": "+ New Tenant",
"headline": "Rent collected, tenants happy, buildings maintained.",
"sub": "Units, leases, rent collection, maintenance requests and owner reports.",
"kpis": [
{
"label": "Occupancy",
"value": "90%",
"note": "540 units"
},
{
"label": "Rent collected",
"value": "$214K",
"note": "This month"
},
{
"label": "Overdue rent",
"value": "$18K",
"note": "14 tenants"
},
{
"label": "Requests",
"value": "19",
"note": "Open"
},
{
"label": "Leases expiring",
"value": "62",
"note": "Next 90 days"
}
],
"layout": "bars",
"chartTitle": "Rent per month",
"legend": [
{
"name": "Collected",
"color": "#2563EB"
},
{
"name": "Due",
"color": "#94A3B8"
}
],
"chartTip": "Today · 364",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Maintenance requests",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Plumbing",
"value": "7 open",
"pct": "70",
"color": "#2563EB"
},
{
"name": "Electrical",
"value": "5 open",
"pct": "50",
"color": "#059669"
},
{
"name": "AC and heating",
"value": "4 open",
"pct": "40",
"color": "#F59E0B"
},
{
"name": "General",
"value": "3 open",
"pct": "30",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "INSPECTIONS",
"metric": "Due this month",
"value": "12",
"color": "#2563EB"
},
{
"label": "OWNERS",
"metric": "Statements sent",
"value": "38",
"color": "#C2410C"
},
{
"label": "RENEWALS",
"metric": "Signed this month",
"value": "21",
"color": "#047857"
}
],
"code": "RE-03",
"industry": "real-estate",
"slug": "property-management-companies",
"company": "KeyStone Property Mgmt",
"chartSvg": "<svg aria-label=\"Rent per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,135 L87,125 L173,125 L260,116 L347,118 L433,103 L520,91 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,156 87,144 173,154 260,135 347,135 433,114 520,108\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,135 87,125 173,125 260,116 347,118 433,103 520,91\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Facility Management",
"tagline": "Sites, work orders and SLAs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "OPERATIONS",
"items": [
{
"name": "Work Orders",
"count": "48"
},
{
"name": "Planned Maintenance",
"count": null
},
{
"name": "Sites",
"count": "18"
},
{
"name": "Assets",
"count": null
}
]
},
{
"label": "TEAM",
"items": [
{
"name": "Technicians",
"count": null
},
{
"name": "Cleaners",
"count": null
},
{
"name": "Shifts",
"count": null
}
]
},
{
"label": "CONTRACTS",
"items": [
{
"name": "Clients",
"count": null
},
{
"name": "SLAs",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "REAL ESTATE",
"newButton": "+ New Work Order",
"headline": "Every building clean, safe and running.",
"sub": "Sites, planned maintenance, work orders, staff and SLA compliance.",
"kpis": [
{
"label": "Work orders",
"value": "48",
"note": "Open"
},
{
"label": "SLA met",
"value": "96%",
"note": "This month"
},
{
"label": "Planned jobs",
"value": "124",
"note": "This month"
},
{
"label": "Staff on shift",
"value": "86",
"note": "Today"
},
{
"label": "Sites",
"value": "18",
"note": "Under contract"
}
],
"layout": "bars",
"chartTitle": "Work orders per week",
"legend": [
{
"name": "Closed",
"color": "#2563EB"
},
{
"name": "Opened",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Work orders by type",
"listCount": "4 today",
"rows": [
{
"initial": "C",
"avatarBg": "#F472B6",
"name": "Cleaning",
"meta": "34%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "H",
"avatarBg": "#60A5FA",
"name": "HVAC",
"meta": "26%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "E",
"avatarBg": "#34D399",
"name": "Electrical",
"meta": "22%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "P",
"avatarBg": "#FBBF24",
"name": "Plumbing",
"meta": "18%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "ASSETS",
"metric": "Due for service",
"value": "27",
"color": "#2563EB"
},
{
"label": "SUPPLIES",
"metric": "To reorder",
"value": "9",
"color": "#C2410C"
},
{
"label": "CLIENT",
"metric": "Satisfaction",
"value": "4.7",
"color": "#047857"
}
],
"code": "RE-04",
"industry": "real-estate",
"slug": "facility-management",
"company": "FacilityPro Services",
"chartSvg": "<svg aria-label=\"Work orders per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"20\" x=\"12\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"34\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"20\" x=\"77\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"20\" x=\"99\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"108\" rx=\"3\" width=\"20\" x=\"142\" y=\"92\"></rect><rect fill=\"#CBD5E1\" height=\"72\" rx=\"3\" width=\"20\" x=\"164\" y=\"128\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"20\" x=\"207\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"20\" x=\"229\" y=\"139\"></rect><rect fill=\"#2563EB\" height=\"116\" rx=\"3\" width=\"20\" x=\"272\" y=\"84\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"20\" x=\"294\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"133\" rx=\"3\" width=\"20\" x=\"337\" y=\"67\"></rect><rect fill=\"#CBD5E1\" height=\"79\" rx=\"3\" width=\"20\" x=\"359\" y=\"121\"></rect><rect fill=\"#2563EB\" height=\"141\" rx=\"3\" width=\"20\" x=\"402\" y=\"59\"></rect><rect fill=\"#CBD5E1\" height=\"84\" rx=\"3\" width=\"20\" x=\"424\" y=\"116\"></rect><rect fill=\"#2563EB\" height=\"146\" rx=\"3\" width=\"20\" x=\"467\" y=\"54\"></rect><rect fill=\"#CBD5E1\" height=\"99\" rx=\"3\" width=\"20\" x=\"489\" y=\"101\"></rect></svg>",
"donutSvg": null
},
{
"name": "Co-working Spaces",
"tagline": "Members, desks and meeting rooms.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "MEMBERS",
"items": [
{
"name": "Members",
"count": "286"
},
{
"name": "Companies",
"count": null
},
{
"name": "Memberships",
"count": null
},
{
"name": "Leads",
"count": "21"
}
]
},
{
"label": "SPACE",
"items": [
{
"name": "Desks",
"count": null
},
{
"name": "Private Offices",
"count": null
},
{
"name": "Meeting Rooms",
"count": "34"
},
{
"name": "Events",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Day Passes",
"count": null
}
]
}
],
"label": "REAL ESTATE",
"newButton": "+ New Member",
"headline": "Full desks, booked rooms, renewing members.",
"sub": "Memberships, desk occupancy, meeting room bookings and billing.",
"kpis": [
{
"label": "Members",
"value": "286",
"note": "48 companies"
},
{
"label": "Desk usage",
"value": "82%",
"note": "Today"
},
{
"label": "Room bookings",
"value": "34",
"note": "Today"
},
{
"label": "Renewals",
"value": "17",
"note": "This month"
},
{
"label": "Revenue",
"value": "$46K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Check-ins per day",
"legend": [
{
"name": "Members",
"color": "#2563EB"
},
{
"name": "Day passes",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 196",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Plans",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Hot desk",
"value": "42%"
},
{
"color": "#059669",
"name": "Dedicated desk",
"value": "28%"
},
{
"color": "#F59E0B",
"name": "Private office",
"value": "22%"
},
{
"color": "#7C3AED",
"name": "Virtual office",
"value": "8%"
}
],
"progress": [],
"minis": [
{
"label": "TOURS",
"metric": "Booked this week",
"value": "9",
"color": "#2563EB"
},
{
"label": "EVENTS",
"metric": "This month",
"value": "5",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Member rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "RE-05",
"industry": "real-estate",
"slug": "co-working-spaces",
"company": "HubSpace Co-working",
"chartSvg": "<svg aria-label=\"Check-ins per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,133 L104,137 L208,144 L312,146 L416,158 L520,137 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,154 104,162 208,165 312,179 416,180 520,154\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,133 104,137 208,144 312,146 416,158 520,137\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Plans breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"41.0 59.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"27.0 73.0\" stroke-dashoffset=\"-17.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.0 79.0\" stroke-dashoffset=\"-45.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"7.0 93.0\" stroke-dashoffset=\"-67.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Warehouses",
"tagline": "Receiving, picking and stock.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "OPERATIONS",
"items": [
{
"name": "Receiving",
"count": "6"
},
{
"name": "Putaway",
"count": null
},
{
"name": "Picking",
"count": "128"
},
{
"name": "Packing",
"count": null
},
{
"name": "Shipments",
"count": "214"
}
]
},
{
"label": "INVENTORY",
"items": [
{
"name": "Items and SKUs",
"count": null
},
{
"name": "Bins and Locations",
"count": null
},
{
"name": "Cycle Counts",
"count": "3"
}
]
},
{
"label": "PARTNERS",
"items": [
{
"name": "Suppliers",
"count": null
},
{
"name": "Carriers",
"count": null
}
]
}
],
"label": "LOGISTICS",
"newButton": "+ New Receiving",
"headline": "Know what is on every shelf, ship on time.",
"sub": "Receiving, picking, shipping and live stock levels across zones.",
"kpis": [
{
"label": "Orders to pick",
"value": "128",
"note": "32 urgent"
},
{
"label": "Shipped",
"value": "214",
"note": "Today"
},
{
"label": "Accuracy",
"value": "99.2%",
"note": "Stock count"
},
{
"label": "Space used",
"value": "87%",
"note": "58 bins free"
},
{
"label": "Low stock",
"value": "17",
"note": "Items"
}
],
"layout": "line",
"chartTitle": "Orders per day",
"legend": [
{
"name": "Picked",
"color": "#2563EB"
},
{
"name": "Shipped",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Zone capacity",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Zone A · fast movers",
"value": "92% full",
"pct": "92",
"color": "#2563EB"
},
{
"name": "Zone B · bulk",
"value": "78% full",
"pct": "78",
"color": "#059669"
},
{
"name": "Zone C · cold room",
"value": "64% full",
"pct": "64",
"color": "#F59E0B"
},
{
"name": "Zone D · returns",
"value": "35% full",
"pct": "35",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "INBOUND",
"metric": "Trucks today",
"value": "6",
"color": "#2563EB"
},
{
"label": "RETURNS",
"metric": "To inspect",
"value": "11",
"color": "#C2410C"
},
{
"label": "CYCLE COUNT",
"metric": "Zones due",
"value": "3",
"color": "#047857"
}
],
"code": "LW-01",
"industry": "logistics",
"slug": "warehouses",
"company": "Main Distribution Center",
"chartSvg": "<svg aria-label=\"Orders per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"13\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"39\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"88\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"22\" x=\"113\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"22\" x=\"162\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"67\" rx=\"3\" width=\"22\" x=\"187\" y=\"133\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"22\" x=\"236\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"22\" x=\"261\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"108\" rx=\"3\" width=\"22\" x=\"311\" y=\"92\"></rect><rect fill=\"#CBD5E1\" height=\"65\" rx=\"3\" width=\"22\" x=\"336\" y=\"135\"></rect><rect fill=\"#2563EB\" height=\"103\" rx=\"3\" width=\"22\" x=\"385\" y=\"97\"></rect><rect fill=\"#CBD5E1\" height=\"75\" rx=\"3\" width=\"22\" x=\"410\" y=\"125\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"22\" x=\"459\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"64\" rx=\"3\" width=\"22\" x=\"484\" y=\"136\"></rect></svg>",
"donutSvg": null
},
{
"name": "Distribution Companies",
"tagline": "Orders, routes and collections.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "236"
},
{
"name": "Customers",
"count": "1480"
},
{
"name": "Sales Reps",
"count": null
},
{
"name": "Visits",
"count": "64"
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Routes",
"count": "12"
},
{
"name": "Vans",
"count": null
},
{
"name": "Deliveries",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Collections",
"count": null
},
{
"name": "Credit Limits",
"count": "21"
}
]
}
],
"label": "LOGISTICS",
"newButton": "+ New Order",
"headline": "Every customer stocked, every route on time.",
"sub": "Customer orders, van routes, sales reps, stock and collections.",
"kpis": [
{
"label": "Orders today",
"value": "236",
"note": "+7% vs avg"
},
{
"label": "Deliveries",
"value": "198",
"note": "Done"
},
{
"label": "Collections",
"value": "$42K",
"note": "Today"
},
{
"label": "Overdue",
"value": "$64K",
"note": "21 customers"
},
{
"label": "Rep visits",
"value": "64",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Orders per week",
"legend": [
{
"name": "Delivered",
"color": "#2563EB"
},
{
"name": "Returned",
"color": "#94A3B8"
}
],
"chartTip": "Today · 385",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by region",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Beirut",
"value": "$162K",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Mount Lebanon",
"value": "$128K",
"pct": "71",
"color": "#059669"
},
{
"name": "North",
"value": "$74K",
"pct": "41",
"color": "#F59E0B"
},
{
"name": "Bekaa",
"value": "$52K",
"pct": "29",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "VANS",
"metric": "On the road",
"value": "12",
"color": "#2563EB"
},
{
"label": "RETURNS",
"metric": "Today",
"value": "14",
"color": "#C2410C"
},
{
"label": "STOCK",
"metric": "Days of cover",
"value": "21",
"color": "#047857"
}
],
"code": "LW-02",
"industry": "logistics",
"slug": "distribution-companies",
"company": "Prime Distribution",
"chartSvg": "<svg aria-label=\"Orders per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,139 L87,122 L173,125 L260,112 L347,93 L433,103 L520,86 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,171 87,154 173,144 260,125 347,110 433,122 520,106\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,139 87,122 173,125 260,112 347,93 433,103 520,86\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Wholesalers",
"tagline": "Trade customers, price lists and credit.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "86"
},
{
"name": "Trade Customers",
"count": "640"
},
{
"name": "Quotes",
"count": "22"
},
{
"name": "Price Lists",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Warehouses",
"count": null
},
{
"name": "Stock Levels",
"count": "15"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Credit Limits",
"count": null
},
{
"name": "Collections",
"count": "31"
}
]
}
],
"label": "LOGISTICS",
"newButton": "+ New Order",
"headline": "Bigger orders, faster turns, safer credit.",
"sub": "Trade orders, price lists, stock turns, credit limits and collections.",
"kpis": [
{
"label": "Orders today",
"value": "86",
"note": "$74K value"
},
{
"label": "Avg order",
"value": "$860",
"note": "Per customer"
},
{
"label": "Credit used",
"value": "68%",
"note": "Of limits"
},
{
"label": "Overdue",
"value": "$92K",
"note": "31 customers"
},
{
"label": "Stock turns",
"value": "7.2x",
"note": "Per year"
}
],
"layout": "bars",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Orders",
"color": "#2563EB"
},
{
"name": "Returns",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Top customers",
"listCount": "4 today",
"rows": [
{
"initial": "MM",
"avatarBg": "#F472B6",
"name": "Mini Market Chain",
"meta": "$48K this month",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "HG",
"avatarBg": "#60A5FA",
"name": "Hotel Group",
"meta": "$32K this month",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "RC",
"avatarBg": "#34D399",
"name": "Restaurant Co.",
"meta": "$24K",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "PN",
"avatarBg": "#FBBF24",
"name": "Pharmacy Network",
"meta": "$19K",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "QUOTES",
"metric": "Open",
"value": "22",
"color": "#2563EB"
},
{
"label": "IMPORTS",
"metric": "Arriving",
"value": "3",
"color": "#C2410C"
},
{
"label": "LOW STOCK",
"metric": "Items",
"value": "15",
"color": "#047857"
}
],
"code": "LW-03",
"industry": "logistics",
"slug": "wholesalers",
"company": "Grand Wholesale Trading",
"chartSvg": "<svg aria-label=\"Sales per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"49\" rx=\"3\" width=\"20\" x=\"12\" y=\"151\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"20\" x=\"34\" y=\"171\"></rect><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"20\" x=\"77\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"20\" x=\"99\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"20\" x=\"142\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"20\" x=\"164\" y=\"171\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"20\" x=\"207\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"20\" x=\"229\" y=\"171\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"272\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"20\" x=\"294\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"20\" x=\"337\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"20\" x=\"359\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"402\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"20\" x=\"424\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"20\" x=\"467\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"20\" x=\"489\" y=\"155\"></rect></svg>",
"donutSvg": null
},
{
"name": "Import / Export Companies",
"tagline": "Shipments, documents and costs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "TRADE",
"items": [
{
"name": "Purchase Orders",
"count": "28"
},
{
"name": "Sales Orders",
"count": null
},
{
"name": "Shipments",
"count": "14"
},
{
"name": "Containers",
"count": null
}
]
},
{
"label": "DOCUMENTS",
"items": [
{
"name": "Letters of Credit",
"count": "5"
},
{
"name": "Customs Files",
"count": null
},
{
"name": "Certificates",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Landed Cost",
"count": null
},
{
"name": "Payments",
"count": null
}
]
}
],
"label": "LOGISTICS",
"newButton": "+ New Purchase Order",
"headline": "Every shipment tracked, every document ready.",
"sub": "Purchase orders, shipments, letters of credit, documents and landed cost.",
"kpis": [
{
"label": "Shipments",
"value": "14",
"note": "In transit"
},
{
"label": "Containers",
"value": "22",
"note": "This month"
},
{
"label": "LCs open",
"value": "5",
"note": "$640K value"
},
{
"label": "Customs files",
"value": "9",
"note": "In progress"
},
{
"label": "Avg transit",
"value": "26 days",
"note": "Sea freight"
}
],
"layout": "line",
"chartTitle": "Containers per month",
"legend": [
{
"name": "Import",
"color": "#2563EB"
},
{
"name": "Export",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 413",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Shipments by status",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "At origin port",
"value": "4 shipments"
},
{
"color": "#059669",
"name": "On the sea",
"value": "6 shipments"
},
{
"color": "#F59E0B",
"name": "At Beirut port",
"value": "3 shipments"
},
{
"color": "#7C3AED",
"name": "Delivered",
"value": "11 shipments"
}
],
"progress": [],
"minis": [
{
"label": "DOCUMENTS",
"metric": "Missing",
"value": "3",
"color": "#2563EB"
},
{
"label": "SUPPLIERS",
"metric": "Active",
"value": "38",
"color": "#C2410C"
},
{
"label": "DEMURRAGE",
"metric": "Risk",
"value": "1 container",
"color": "#047857"
}
],
"code": "LW-04",
"industry": "logistics",
"slug": "import-export-companies",
"company": "Blue Coast Trade Co.",
"chartSvg": "<svg aria-label=\"Containers per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,114 L104,99 L208,103 L312,97 L416,78 L520,78 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,137 104,122 208,122 312,112 416,95 520,112\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,114 104,99 208,103 312,97 416,78 520,78\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Shipments by status breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"15.8 84.2\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"24.1 75.9\" stroke-dashoffset=\"8.2\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"11.3 88.7\" stroke-dashoffset=\"-16.9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"44.8 55.2\" stroke-dashoffset=\"-29.2\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Freight Forwarders",
"tagline": "Quotes, bookings and tracking.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Inquiries",
"count": "36"
},
{
"name": "Quotes",
"count": "24"
},
{
"name": "Bookings",
"count": "18"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Shipments",
"count": "42"
},
{
"name": "Tracking",
"count": null
},
{
"name": "Documents",
"count": null
},
{
"name": "Carriers",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Costs",
"count": null
}
]
}
],
"label": "LOGISTICS",
"newButton": "+ New Inquiry",
"headline": "Quote fast, book right, track every box.",
"sub": "Rate quotes, bookings, shipment tracking, documents and invoices.",
"kpis": [
{
"label": "Quotes",
"value": "24",
"note": "Open"
},
{
"label": "Win rate",
"value": "38%",
"note": "Last 90 days"
},
{
"label": "Shipments",
"value": "42",
"note": "Active"
},
{
"label": "On-time",
"value": "91%",
"note": "This month"
},
{
"label": "Margin",
"value": "$28K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Bookings per week",
"legend": [
{
"name": "Sea",
"color": "#2563EB"
},
{
"name": "Air",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Shipments by mode",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Sea FCL",
"value": "46%",
"pct": "46",
"color": "#2563EB"
},
{
"name": "Sea LCL",
"value": "24%",
"pct": "24",
"color": "#059669"
},
{
"name": "Air freight",
"value": "20%",
"pct": "20",
"color": "#F59E0B"
},
{
"name": "Land",
"value": "10%",
"pct": "10",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "RATES",
"metric": "Expiring this week",
"value": "8",
"color": "#2563EB"
},
{
"label": "DOCUMENTS",
"metric": "Pending",
"value": "6",
"color": "#C2410C"
},
{
"label": "CLIENTS",
"metric": "Active",
"value": "124",
"color": "#047857"
}
],
"code": "LW-05",
"industry": "logistics",
"slug": "freight-forwarders",
"company": "OceanLink Freight",
"chartSvg": "<svg aria-label=\"Bookings per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"22\" x=\"13\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"22\" x=\"39\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"22\" x=\"88\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"25\" rx=\"3\" width=\"22\" x=\"113\" y=\"175\"></rect><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"22\" x=\"162\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"187\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"22\" x=\"236\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"22\" x=\"261\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"311\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"336\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"22\" x=\"385\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"22\" x=\"410\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"459\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"22\" x=\"484\" y=\"149\"></rect></svg>",
"donutSvg": null
},
{
"name": "Shipping & Customs Clearance",
"tagline": "Files, duties and releases.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "FILES",
"items": [
{
"name": "Clearance Files",
"count": "38"
},
{
"name": "Clients",
"count": null
},
{
"name": "Documents",
"count": "12"
},
{
"name": "Inspections",
"count": "5"
}
]
},
{
"label": "PORT",
"items": [
{
"name": "Containers",
"count": null
},
{
"name": "Duties",
"count": null
},
{
"name": "Releases",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Fees",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "LOGISTICS",
"newButton": "+ New Clearance File",
"headline": "Faster releases, fewer surprises at the port.",
"sub": "Clearance files, document checks, duty payments and releases.",
"kpis": [
{
"label": "Files open",
"value": "38",
"note": "At the port"
},
{
"label": "Released",
"value": "26",
"note": "This week"
},
{
"label": "Avg clearance",
"value": "3.4 days",
"note": "Per file"
},
{
"label": "Inspections",
"value": "5",
"note": "Scheduled"
},
{
"label": "Duties paid",
"value": "$184K",
"note": "This week"
}
],
"layout": "bars",
"chartTitle": "Files per week",
"legend": [
{
"name": "Released",
"color": "#2563EB"
},
{
"name": "Opened",
"color": "#94A3B8"
}
],
"chartTip": "Today · 301",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Files by stage",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Documents check",
"value": "12 files",
"pct": "60",
"color": "#2563EB"
},
{
"name": "Duties assessed",
"value": "9 files",
"pct": "45",
"color": "#059669"
},
{
"name": "Inspection",
"value": "5 files",
"pct": "25",
"color": "#F59E0B"
},
{
"name": "Ready for release",
"value": "12 files",
"pct": "60",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "MISSING DOCS",
"metric": "Files",
"value": "12",
"color": "#2563EB"
},
{
"label": "STORAGE",
"metric": "Fees at risk",
"value": "$3,200",
"color": "#C2410C"
},
{
"label": "CLIENTS",
"metric": "Active",
"value": "86",
"color": "#047857"
}
],
"code": "LW-06",
"industry": "logistics",
"slug": "shipping-customs-clearance",
"company": "PortGate Clearance",
"chartSvg": "<svg aria-label=\"Files per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,125 L87,110 L173,110 L260,103 L347,114 L433,97 L520,108 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,144 87,129 173,142 260,120 347,144 433,127 520,131\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,125 87,110 173,110 260,103 347,114 433,97 520,108\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Courier & Delivery Companies",
"tagline": "Parcels, drivers and cash.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SHIPMENTS",
"items": [
{
"name": "Parcels",
"count": "1860"
},
{
"name": "Pickups",
"count": "94"
},
{
"name": "Returns",
"count": "41"
},
{
"name": "Merchants",
"count": "310"
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Drivers",
"count": null
},
{
"name": "Routes",
"count": null
},
{
"name": "Zones",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Cash on Delivery",
"count": null
},
{
"name": "Merchant Payouts",
"count": null
}
]
}
],
"label": "LOGISTICS",
"newButton": "+ New Parcel",
"headline": "Every parcel delivered, every dollar collected.",
"sub": "Pickups, deliveries, driver routes, cash on delivery and returns.",
"kpis": [
{
"label": "Parcels today",
"value": "1,860",
"note": "+12% vs avg"
},
{
"label": "Delivered",
"value": "1,620",
"note": "87%"
},
{
"label": "Failed attempts",
"value": "94",
"note": "Retry tomorrow"
},
{
"label": "COD collected",
"value": "$38K",
"note": "Today"
},
{
"label": "Drivers",
"value": "64",
"note": "On the road"
}
],
"layout": "bars",
"chartTitle": "Parcels per day",
"legend": [
{
"name": "Delivered",
"color": "#2563EB"
},
{
"name": "Failed",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Parcels by zone",
"listCount": "4 today",
"rows": [
{
"initial": "B",
"avatarBg": "#F472B6",
"name": "Beirut",
"meta": "42%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "M",
"avatarBg": "#60A5FA",
"name": "Metn",
"meta": "22%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "N",
"avatarBg": "#34D399",
"name": "North",
"meta": "18%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "S",
"avatarBg": "#FBBF24",
"name": "South",
"meta": "18%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "PAYOUTS",
"metric": "Merchants this week",
"value": "$126K",
"color": "#2563EB"
},
{
"label": "RETURNS",
"metric": "To merchants",
"value": "41",
"color": "#C2410C"
},
{
"label": "RATING",
"metric": "Merchant rating",
"value": "4.6",
"color": "#047857"
}
],
"code": "LW-07",
"industry": "logistics",
"slug": "courier-delivery-companies",
"company": "FastTrack Courier",
"chartSvg": "<svg aria-label=\"Parcels per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"12\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"20\" x=\"34\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"20\" x=\"77\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"20\" x=\"99\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"142\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"20\" x=\"164\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"20\" x=\"207\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"65\" rx=\"3\" width=\"20\" x=\"229\" y=\"135\"></rect><rect fill=\"#2563EB\" height=\"118\" rx=\"3\" width=\"20\" x=\"272\" y=\"82\"></rect><rect fill=\"#CBD5E1\" height=\"78\" rx=\"3\" width=\"20\" x=\"294\" y=\"122\"></rect><rect fill=\"#2563EB\" height=\"116\" rx=\"3\" width=\"20\" x=\"337\" y=\"84\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"20\" x=\"359\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"131\" rx=\"3\" width=\"20\" x=\"402\" y=\"69\"></rect><rect fill=\"#CBD5E1\" height=\"68\" rx=\"3\" width=\"20\" x=\"424\" y=\"132\"></rect><rect fill=\"#2563EB\" height=\"122\" rx=\"3\" width=\"20\" x=\"467\" y=\"78\"></rect><rect fill=\"#CBD5E1\" height=\"74\" rx=\"3\" width=\"20\" x=\"489\" y=\"126\"></rect></svg>",
"donutSvg": null
},
{
"name": "Moving Companies",
"tagline": "Surveys, moves and crews.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Requests",
"count": "27"
},
{
"name": "Surveys",
"count": "9"
},
{
"name": "Quotes",
"count": "14"
},
{
"name": "Moves",
"count": null
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Calendar",
"count": null
},
{
"name": "Crews",
"count": null
},
{
"name": "Trucks",
"count": null
},
{
"name": "Packing Materials",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Storage",
"count": "12"
},
{
"name": "Claims",
"count": "2"
}
]
}
],
"label": "LOGISTICS",
"newButton": "+ New Request",
"headline": "Every move planned, packed and delivered safely.",
"sub": "Survey requests, quotes, move schedules, crews, trucks and claims.",
"kpis": [
{
"label": "Requests",
"value": "27",
"note": "This week"
},
{
"label": "Quotes",
"value": "14",
"note": "$38K value"
},
{
"label": "Moves",
"value": "11",
"note": "This week"
},
{
"label": "Storage units",
"value": "12",
"note": "Rented"
},
{
"label": "Claims",
"value": "2",
"note": "Open"
}
],
"layout": "line",
"chartTitle": "Moves per month",
"legend": [
{
"name": "Local",
"color": "#2563EB"
},
{
"name": "International",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 259",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Moves this week",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Haddad family",
"value": "Achrafieh to Rabieh"
},
{
"color": "#059669",
"name": "Office move",
"value": "Hamra to Dbayeh"
},
{
"color": "#F59E0B",
"name": "Nasr family",
"value": "Beirut to Dubai"
},
{
"color": "#7C3AED",
"name": "Saliba",
"value": "Jounieh to Byblos"
}
],
"progress": [],
"minis": [
{
"label": "TRUCKS",
"metric": "Booked today",
"value": "5",
"color": "#2563EB"
},
{
"label": "MATERIALS",
"metric": "Boxes in stock",
"value": "1,200",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "LW-08",
"industry": "logistics",
"slug": "moving-companies",
"company": "EasyMove Relocations",
"chartSvg": "<svg aria-label=\"Moves per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,142 L104,133 L208,131 L312,116 L416,122 L520,120 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,167 104,165 208,148 312,144 416,133 520,144\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,142 104,133 208,131 312,116 416,122 520,120\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Moves this week breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"21.6 78.4\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"33.0 67.0\" stroke-dashoffset=\"2.4\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"27.3 72.7\" stroke-dashoffset=\"-31.6\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"14.1 85.9\" stroke-dashoffset=\"-59.9\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Cold Storage",
"tagline": "Rooms, temperatures and pallets.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "STORAGE",
"items": [
{
"name": "Rooms",
"count": "8"
},
{
"name": "Pallets",
"count": "2140"
},
{
"name": "Temperature Logs",
"count": null
},
{
"name": "Alarms",
"count": "0"
}
]
},
{
"label": "MOVEMENTS",
"items": [
{
"name": "Inbound",
"count": "18"
},
{
"name": "Outbound",
"count": "24"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Storage Billing",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "LOGISTICS",
"newButton": "+ New Room",
"headline": "Every pallet safe, every degree recorded.",
"sub": "Room capacity, temperature logs, pallet in and out, and client billing.",
"kpis": [
{
"label": "Capacity used",
"value": "84%",
"note": "2,140 pallets"
},
{
"label": "Inbound",
"value": "18",
"note": "Today"
},
{
"label": "Outbound",
"value": "24",
"note": "Today"
},
{
"label": "Temp alarms",
"value": "0",
"note": "All rooms normal"
},
{
"label": "Billing",
"value": "$46K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Pallets per day",
"legend": [
{
"name": "In",
"color": "#2563EB"
},
{
"name": "Out",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Room capacity",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Freezer 1 (-18°C)",
"value": "94% full",
"pct": "94",
"color": "#2563EB"
},
{
"name": "Freezer 2 (-18°C)",
"value": "81% full",
"pct": "81",
"color": "#059669"
},
{
"name": "Chiller 1 (2°C)",
"value": "76% full",
"pct": "76",
"color": "#F59E0B"
},
{
"name": "Chiller 2 (4°C)",
"value": "58% full",
"pct": "58",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "POWER",
"metric": "Generator hours",
"value": "6",
"color": "#2563EB"
},
{
"label": "CLIENTS",
"metric": "Active",
"value": "34",
"color": "#C2410C"
},
{
"label": "AUDIT",
"metric": "Food safety",
"value": "Passed",
"color": "#047857"
}
],
"code": "LW-09",
"industry": "logistics",
"slug": "cold-storage",
"company": "ColdChain Storage",
"chartSvg": "<svg aria-label=\"Pallets per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"13\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"39\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"22\" x=\"88\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"113\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"162\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"187\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"236\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"261\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"311\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"22\" x=\"336\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"385\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"22\" x=\"410\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"459\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"484\" y=\"155\"></rect></svg>",
"donutSvg": null
},
{
"name": "Factories",
"tagline": "General manufacturing: orders and machines.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PRODUCTION",
"items": [
{
"name": "Work Orders",
"count": "7"
},
{
"name": "Production Plans",
"count": null
},
{
"name": "Machines",
"count": null
},
{
"name": "Maintenance",
"count": "2"
}
]
},
{
"label": "SUPPLY",
"items": [
{
"name": "Raw Materials",
"count": null
},
{
"name": "Suppliers",
"count": null
},
{
"name": "Purchase Orders",
"count": null
}
]
},
{
"label": "SALES",
"items": [
{
"name": "Customers",
"count": null
},
{
"name": "Quotes",
"count": "5"
},
{
"name": "Sales Orders",
"count": null
},
{
"name": "Shipments",
"count": null
}
]
}
],
"label": "INDUSTRY",
"newButton": "+ New Work Order",
"headline": "Plan, produce and ship on schedule.",
"sub": "Work orders, production output, machine uptime, quality and shipping.",
"kpis": [
{
"label": "Units produced",
"value": "3,870",
"note": "82% of target"
},
{
"label": "Work orders",
"value": "7",
"note": "1 overdue"
},
{
"label": "Uptime",
"value": "92.4%",
"note": "2 machines down"
},
{
"label": "First-pass yield",
"value": "97.9%",
"note": "Above target"
},
{
"label": "On-time",
"value": "94%",
"note": "Shipping"
}
],
"layout": "bars",
"chartTitle": "Output per day",
"legend": [
{
"name": "Actual",
"color": "#2563EB"
},
{
"name": "Target",
"color": "#94A3B8"
}
],
"chartTip": "Today · 259",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Machine status",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Press line 2",
"value": "Health 61%",
"pct": "61",
"color": "#2563EB"
},
{
"name": "CNC 4",
"value": "Health 88%",
"pct": "88",
"color": "#059669"
},
{
"name": "Packaging line",
"value": "Health 79%",
"pct": "79",
"color": "#F59E0B"
},
{
"name": "Welding cell",
"value": "Health 93%",
"pct": "93",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "ALERTS",
"metric": "Open",
"value": "2",
"color": "#2563EB"
},
{
"label": "MATERIALS",
"metric": "To reorder",
"value": "6",
"color": "#C2410C"
},
{
"label": "QUOTES",
"metric": "Open",
"value": "5",
"color": "#047857"
}
],
"code": "MI-01",
"industry": "manufacturing",
"slug": "factories",
"company": "Atlas Industries",
"chartSvg": "<svg aria-label=\"Output per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,122 L87,118 L173,124 L260,122 L347,133 L433,112 L520,120 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,156 87,152 173,146 260,135 347,152 433,144 520,131\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,122 87,118 173,124 260,122 347,133 433,112 520,120\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Printing Presses",
"tagline": "Jobs, proofs and press time.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "JOBS",
"items": [
{
"name": "Quotes",
"count": "18"
},
{
"name": "Jobs",
"count": "34"
},
{
"name": "Proofs",
"count": "9"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Press Schedule",
"count": null
},
{
"name": "Finishing",
"count": null
},
{
"name": "Paper Stock",
"count": "5"
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Deliveries",
"count": "12"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "INDUSTRY",
"newButton": "+ New Quote",
"headline": "Every job proofed, printed and delivered on time.",
"sub": "Print jobs, artwork proofs, press schedule, paper stock and delivery.",
"kpis": [
{
"label": "Jobs",
"value": "34",
"note": "In production"
},
{
"label": "Proofs",
"value": "9",
"note": "Waiting approval"
},
{
"label": "Press usage",
"value": "86%",
"note": "This week"
},
{
"label": "Quotes",
"value": "18",
"note": "$27K value"
},
{
"label": "On-time",
"value": "95%",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Jobs per week",
"legend": [
{
"name": "Offset",
"color": "#2563EB"
},
{
"name": "Digital",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Jobs by type",
"listCount": "4 today",
"rows": [
{
"initial": "P",
"avatarBg": "#F472B6",
"name": "Packaging",
"meta": "34%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "BA",
"avatarBg": "#60A5FA",
"name": "Brochures and flyers",
"meta": "28%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "B",
"avatarBg": "#34D399",
"name": "Books",
"meta": "20%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "L",
"avatarBg": "#FBBF24",
"name": "Labels",
"meta": "18%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "PAPER",
"metric": "Low stock",
"value": "5",
"color": "#2563EB"
},
{
"label": "REPRINTS",
"metric": "This month",
"value": "2",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "MI-02",
"industry": "manufacturing",
"slug": "printing-presses",
"company": "PrintHouse Lebanon",
"chartSvg": "<svg aria-label=\"Jobs per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"12\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"34\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"20\" x=\"77\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"20\" x=\"99\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"142\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"164\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"207\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"20\" x=\"229\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"272\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"20\" x=\"294\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"20\" x=\"337\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"359\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"402\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"424\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"467\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"20\" x=\"489\" y=\"158\"></rect></svg>",
"donutSvg": null
},
{
"name": "Packaging Companies",
"tagline": "Orders, dies and production.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Quotes",
"count": "22"
},
{
"name": "Orders",
"count": "31"
},
{
"name": "Customers",
"count": null
},
{
"name": "Samples",
"count": "8"
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Production Runs",
"count": null
},
{
"name": "Dies and Plates",
"count": null
},
{
"name": "Materials",
"count": null
}
]
},
{
"label": "QUALITY",
"items": [
{
"name": "Quality Checks",
"count": null
},
{
"name": "Deliveries",
"count": "14"
}
]
}
],
"label": "INDUSTRY",
"newButton": "+ New Quote",
"headline": "Quote fast and deliver every box on spec.",
"sub": "Customer orders, artwork and dies, production runs and delivery.",
"kpis": [
{
"label": "Orders",
"value": "31",
"note": "In production"
},
{
"label": "Quotes",
"value": "22",
"note": "$64K value"
},
{
"label": "Output",
"value": "186K",
"note": "Boxes this week"
},
{
"label": "Waste",
"value": "2.8%",
"note": "This week"
},
{
"label": "Deliveries",
"value": "14",
"note": "This week"
}
],
"layout": "line",
"chartTitle": "Output per week",
"legend": [
{
"name": "Boxes",
"color": "#2563EB"
},
{
"name": "Bags",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 371",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Orders by industry",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Food",
"value": "38%"
},
{
"color": "#059669",
"name": "Pharma",
"value": "24%"
},
{
"color": "#F59E0B",
"name": "Retail",
"value": "22%"
},
{
"color": "#7C3AED",
"name": "Industrial",
"value": "16%"
}
],
"progress": [],
"minis": [
{
"label": "DIES",
"metric": "New this month",
"value": "6",
"color": "#2563EB"
},
{
"label": "BOARD",
"metric": "Days of stock",
"value": "12",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "MI-03",
"industry": "manufacturing",
"slug": "packaging-companies",
"company": "BoxCraft Packaging",
"chartSvg": "<svg aria-label=\"Output per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,110 L104,104 L208,114 L312,114 L416,104 L520,89 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,137 104,133 208,135 312,146 416,124 520,116\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,110 104,104 208,114 312,114 416,104 520,89\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Orders by industry breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"37.0 63.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"23.0 77.0\" stroke-dashoffset=\"-13.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.0 79.0\" stroke-dashoffset=\"-37.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"15.0 85.0\" stroke-dashoffset=\"-59.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Textile & Garment Manufacturers",
"tagline": "Orders, cutting and sewing lines.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "ORDERS",
"items": [
{
"name": "Buyers",
"count": null
},
{
"name": "Orders",
"count": "14"
},
{
"name": "Samples",
"count": "6"
},
{
"name": "Tech Packs",
"count": null
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Cutting",
"count": null
},
{
"name": "Sewing Lines",
"count": null
},
{
"name": "Finishing",
"count": null
},
{
"name": "Quality Checks",
"count": null
}
]
},
{
"label": "SUPPLY",
"items": [
{
"name": "Fabrics",
"count": null
},
{
"name": "Trims",
"count": null
},
{
"name": "Suppliers",
"count": null
}
]
}
],
"label": "INDUSTRY",
"newButton": "+ New Buyer",
"headline": "Hit every delivery date, line by line.",
"sub": "Buyer orders, fabric stock, cutting, sewing line output and quality.",
"kpis": [
{
"label": "Orders",
"value": "14",
"note": "In production"
},
{
"label": "Pieces sewn",
"value": "8,400",
"note": "This week"
},
{
"label": "Line efficiency",
"value": "76%",
"note": "Average"
},
{
"label": "Defects",
"value": "2.1%",
"note": "This week"
},
{
"label": "On-time",
"value": "92%",
"note": "Shipments"
}
],
"layout": "line",
"chartTitle": "Pieces per day",
"legend": [
{
"name": "Sewn",
"color": "#2563EB"
},
{
"name": "Target",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sewing lines",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Line 1 · shirts",
"value": "84% efficient",
"pct": "84",
"color": "#2563EB"
},
{
"name": "Line 2 · trousers",
"value": "78% efficient",
"pct": "78",
"color": "#059669"
},
{
"name": "Line 3 · dresses",
"value": "69% efficient",
"pct": "69",
"color": "#F59E0B"
},
{
"name": "Line 4 · uniforms",
"value": "72% efficient",
"pct": "72",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "FABRIC",
"metric": "Rolls in stock",
"value": "640",
"color": "#2563EB"
},
{
"label": "SAMPLES",
"metric": "Waiting approval",
"value": "6",
"color": "#C2410C"
},
{
"label": "EXPORT",
"metric": "Shipments this month",
"value": "4",
"color": "#047857"
}
],
"code": "MI-04",
"industry": "manufacturing",
"slug": "textile-garment-manufacturers",
"company": "Thread & Loom Garments",
"chartSvg": "<svg aria-label=\"Pieces per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"13\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"22\" x=\"39\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"22\" x=\"88\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"65\" rx=\"3\" width=\"22\" x=\"113\" y=\"135\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"162\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"22\" x=\"187\" y=\"139\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"22\" x=\"236\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"22\" x=\"261\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"22\" x=\"311\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"65\" rx=\"3\" width=\"22\" x=\"336\" y=\"135\"></rect><rect fill=\"#2563EB\" height=\"120\" rx=\"3\" width=\"22\" x=\"385\" y=\"80\"></rect><rect fill=\"#CBD5E1\" height=\"78\" rx=\"3\" width=\"22\" x=\"410\" y=\"122\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"22\" x=\"459\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"22\" x=\"484\" y=\"143\"></rect></svg>",
"donutSvg": null
},
{
"name": "Chemical & Detergent Producers",
"tagline": "Batches, formulas and distributors.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "48"
},
{
"name": "Distributors",
"count": "62"
},
{
"name": "Supermarkets",
"count": null
},
{
"name": "Price Lists",
"count": null
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Batches",
"count": null
},
{
"name": "Formulas",
"count": null
},
{
"name": "Quality Tests",
"count": "4"
},
{
"name": "Safety Data Sheets",
"count": null
}
]
},
{
"label": "SUPPLY",
"items": [
{
"name": "Raw Materials",
"count": "7"
},
{
"name": "Suppliers",
"count": null
}
]
}
],
"label": "INDUSTRY",
"newButton": "+ New Order",
"headline": "Safe batches, full shelves, steady sales.",
"sub": "Production batches, formulas, quality tests, distributor orders and stock.",
"kpis": [
{
"label": "Orders",
"value": "48",
"note": "This week"
},
{
"label": "Output",
"value": "42 t",
"note": "This week"
},
{
"label": "Batches",
"value": "26",
"note": "Released"
},
{
"label": "QC holds",
"value": "4",
"note": "Batches"
},
{
"label": "Raw materials",
"value": "7",
"note": "To reorder"
}
],
"layout": "bars",
"chartTitle": "Output per week",
"legend": [
{
"name": "Produced",
"color": "#2563EB"
},
{
"name": "Shipped",
"color": "#94A3B8"
}
],
"chartTip": "Today · 434",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by product",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Dish liquid",
"value": "$46K",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Laundry detergent",
"value": "$38K",
"pct": "74",
"color": "#059669"
},
{
"name": "Floor cleaner",
"value": "$24K",
"pct": "47",
"color": "#F59E0B"
},
{
"name": "Bleach",
"value": "$18K",
"pct": "35",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SAFETY",
"metric": "Days without incident",
"value": "128",
"color": "#2563EB"
},
{
"label": "DRUMS",
"metric": "Returned this week",
"value": "210",
"color": "#C2410C"
},
{
"label": "AUDIT",
"metric": "Score",
"value": "96%",
"color": "#047857"
}
],
"code": "MI-05",
"industry": "manufacturing",
"slug": "chemical-detergent-producers",
"company": "PureClean Chemicals",
"chartSvg": "<svg aria-label=\"Output per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,133 L87,118 L173,104 L260,91 L347,72 L433,72 L520,72 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,163 87,129 173,127 260,104 347,106 433,106 520,91\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,133 87,118 173,104 260,91 347,72 433,72 520,72\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Plastic Manufacturers",
"tagline": "Molds, machines and orders.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Orders",
"count": "27"
},
{
"name": "Customers",
"count": null
},
{
"name": "Quotes",
"count": "11"
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Machines",
"count": null
},
{
"name": "Molds",
"count": null
},
{
"name": "Production Runs",
"count": null
},
{
"name": "Quality Checks",
"count": null
}
]
},
{
"label": "SUPPLY",
"items": [
{
"name": "Resin Stock",
"count": "4"
},
{
"name": "Suppliers",
"count": null
},
{
"name": "Shipments",
"count": null
}
]
}
],
"label": "INDUSTRY",
"newButton": "+ New Order",
"headline": "Keep every machine running, every order on time.",
"sub": "Customer orders, injection and blowing machines, molds, resin and quality.",
"kpis": [
{
"label": "Orders",
"value": "27",
"note": "Active"
},
{
"label": "Output",
"value": "1.2M",
"note": "Pieces this week"
},
{
"label": "Machine uptime",
"value": "89%",
"note": "18 machines"
},
{
"label": "Scrap",
"value": "3.4%",
"note": "This week"
},
{
"label": "Resin",
"value": "4 grades",
"note": "Low stock"
}
],
"layout": "bars",
"chartTitle": "Output per week",
"legend": [
{
"name": "Pieces",
"color": "#2563EB"
},
{
"name": "Target",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Machine status",
"listCount": "4 today",
"rows": [
{
"initial": "I",
"avatarBg": "#F472B6",
"name": "Injection 1-6",
"meta": "94% running",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "I",
"avatarBg": "#60A5FA",
"name": "Injection 7-12",
"meta": "81% running",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "BM",
"avatarBg": "#34D399",
"name": "Blow molding",
"meta": "76% running",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "E",
"avatarBg": "#FBBF24",
"name": "Extrusion",
"meta": "88% running",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "MOLDS",
"metric": "In repair",
"value": "2",
"color": "#2563EB"
},
{
"label": "RESIN",
"metric": "Days of stock",
"value": "9",
"color": "#C2410C"
},
{
"label": "QUOTES",
"metric": "Open",
"value": "11",
"color": "#047857"
}
],
"code": "MI-06",
"industry": "manufacturing",
"slug": "plastic-manufacturers",
"company": "PolyForm Plastics",
"chartSvg": "<svg aria-label=\"Output per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"48\" rx=\"3\" width=\"20\" x=\"12\" y=\"152\"></rect><rect fill=\"#CBD5E1\" height=\"26\" rx=\"3\" width=\"20\" x=\"34\" y=\"174\"></rect><rect fill=\"#2563EB\" height=\"46\" rx=\"3\" width=\"20\" x=\"77\" y=\"154\"></rect><rect fill=\"#CBD5E1\" height=\"23\" rx=\"3\" width=\"20\" x=\"99\" y=\"177\"></rect><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"20\" x=\"142\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"20\" x=\"164\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"207\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"20\" x=\"229\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"272\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"294\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"20\" x=\"337\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"20\" x=\"359\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"20\" x=\"402\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"424\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"20\" x=\"467\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"20\" x=\"489\" y=\"137\"></rect></svg>",
"donutSvg": null
},
{
"name": "Metal Workshops",
"tagline": "Jobs, fabrication and installs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "19"
},
{
"name": "Quotes",
"count": "15"
},
{
"name": "Jobs",
"count": "22"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "WORKSHOP",
"items": [
{
"name": "Fabrication",
"count": null
},
{
"name": "Welders",
"count": null
},
{
"name": "Steel Stock",
"count": "6"
},
{
"name": "Machines",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Installations",
"count": "5"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "INDUSTRY",
"newButton": "+ New Lead",
"headline": "Quote, fabricate and install on schedule.",
"sub": "Job quotes, fabrication stages, steel stock, welders and installation.",
"kpis": [
{
"label": "Jobs",
"value": "22",
"note": "In progress"
},
{
"label": "Quotes",
"value": "15",
"note": "$96K value"
},
{
"label": "Installs",
"value": "5",
"note": "This week"
},
{
"label": "Steel used",
"value": "18 t",
"note": "This month"
},
{
"label": "Lead time",
"value": "16 days",
"note": "Average"
}
],
"layout": "line",
"chartTitle": "Jobs per month",
"legend": [
{
"name": "Structures",
"color": "#2563EB"
},
{
"name": "Gates and railings",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 252",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Jobs by stage",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Cutting",
"value": "6 jobs"
},
{
"color": "#059669",
"name": "Welding",
"value": "8 jobs"
},
{
"color": "#F59E0B",
"name": "Painting",
"value": "5 jobs"
},
{
"color": "#7C3AED",
"name": "Ready to install",
"value": "3 jobs"
}
],
"progress": [],
"minis": [
{
"label": "STEEL",
"metric": "Low stock items",
"value": "6",
"color": "#2563EB"
},
{
"label": "SAFETY",
"metric": "Days without incident",
"value": "64",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "MI-07",
"industry": "manufacturing",
"slug": "metal-workshops",
"company": "SteelWorks Fabrication",
"chartSvg": "<svg aria-label=\"Jobs per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,127 L104,131 L208,129 L312,125 L416,118 L520,122 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,142 104,146 208,150 312,152 416,129 520,137\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,127 104,131 208,129 312,125 416,118 520,122\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Jobs by stage breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"26.3 73.7\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"35.4 64.6\" stroke-dashoffset=\"-2.3\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"22.0 78.0\" stroke-dashoffset=\"-38.6\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"12.3 87.7\" stroke-dashoffset=\"-61.7\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Car Dealerships",
"tagline": "Leads, test drives and deals.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "24"
},
{
"name": "Test Drives",
"count": "41"
},
{
"name": "Quotes",
"count": null
},
{
"name": "Deals",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Vehicles",
"count": "91"
},
{
"name": "Trade-ins",
"count": null
},
{
"name": "Arrivals",
"count": "12"
}
]
},
{
"label": "AFTER-SALES",
"items": [
{
"name": "Service Bookings",
"count": "17"
},
{
"name": "Car Loans",
"count": null
}
]
}
],
"label": "AUTOMOTIVE",
"newButton": "+ New Lead",
"headline": "Keep every car on the lot moving.",
"sub": "Leads, test drives, vehicle stock, deals, financing and after-sales.",
"kpis": [
{
"label": "Cars sold",
"value": "67",
"note": "+6.8% vs last month"
},
{
"label": "In stock",
"value": "91",
"note": "12 arriving"
},
{
"label": "Revenue",
"value": "$3.9M",
"note": "This month"
},
{
"label": "Test drives",
"value": "41",
"note": "This week"
},
{
"label": "Stock age",
"value": "34 days",
"note": "Average"
}
],
"layout": "bars",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Sold",
"color": "#2563EB"
},
{
"name": "Test drives",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Stock by type",
"listCount": "4 today",
"rows": [
{
"initial": "S",
"avatarBg": "#F472B6",
"name": "SUV",
"meta": "38 cars · $2.3M",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "S",
"avatarBg": "#60A5FA",
"name": "Sedan",
"meta": "31 cars · $1.6M",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "E",
"avatarBg": "#34D399",
"name": "Electric",
"meta": "22 cars · $1.2M",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "P",
"avatarBg": "#FBBF24",
"name": "Pickup",
"meta": "9 cars · $0.4M",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "FINANCE",
"metric": "Loan approvals",
"value": "14",
"color": "#2563EB"
},
{
"label": "TRADE-INS",
"metric": "This month",
"value": "11",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Buyer rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "AU-01",
"industry": "automotive",
"slug": "car-dealerships",
"company": "Cedar Motors",
"chartSvg": "<svg aria-label=\"Sales per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"20\" x=\"12\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"20\" x=\"34\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"77\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"20\" x=\"99\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"20\" x=\"142\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"164\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"20\" x=\"207\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"229\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"20\" x=\"272\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"65\" rx=\"3\" width=\"20\" x=\"294\" y=\"135\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"20\" x=\"337\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"20\" x=\"359\" y=\"134\"></rect><rect fill=\"#2563EB\" height=\"104\" rx=\"3\" width=\"20\" x=\"402\" y=\"96\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"20\" x=\"424\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"20\" x=\"467\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"20\" x=\"489\" y=\"152\"></rect></svg>",
"donutSvg": null
},
{
"name": "Used Car Showrooms",
"tagline": "Stock, inspections and margins.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "36"
},
{
"name": "Test Drives",
"count": "18"
},
{
"name": "Deals",
"count": null
},
{
"name": "Financing",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Vehicles",
"count": "48"
},
{
"name": "Inspections",
"count": "6"
},
{
"name": "Reconditioning",
"count": "5"
},
{
"name": "Listings",
"count": null
}
]
},
{
"label": "PURCHASES",
"items": [
{
"name": "Trade-ins",
"count": null
},
{
"name": "Car Purchases",
"count": null
}
]
}
],
"label": "AUTOMOTIVE",
"newButton": "+ New Lead",
"headline": "Buy right, inspect right, sell fast.",
"sub": "Purchases, inspections, reconditioning cost, listings and sales margin.",
"kpis": [
{
"label": "Cars sold",
"value": "19",
"note": "This month"
},
{
"label": "In stock",
"value": "48",
"note": "Avg 41 days"
},
{
"label": "Avg margin",
"value": "$1,640",
"note": "Per car"
},
{
"label": "Inspections",
"value": "6",
"note": "Pending"
},
{
"label": "Leads",
"value": "36",
"note": "From listings"
}
],
"layout": "line",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Sold",
"color": "#2563EB"
},
{
"name": "Bought",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 273",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Stock age",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Under 30 days",
"value": "21 cars"
},
{
"color": "#059669",
"name": "30-60 days",
"value": "16 cars"
},
{
"color": "#F59E0B",
"name": "60-90 days",
"value": "7 cars"
},
{
"color": "#7C3AED",
"name": "Over 90 days",
"value": "4 cars"
}
],
"progress": [],
"minis": [
{
"label": "LISTINGS",
"metric": "Online now",
"value": "48",
"color": "#2563EB"
},
{
"label": "RECON",
"metric": "Cost this month",
"value": "$7,200",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Buyer rating",
"value": "4.6",
"color": "#047857"
}
],
"code": "AU-02",
"industry": "automotive",
"slug": "used-car-showrooms",
"company": "AutoTrust Used Cars",
"chartSvg": "<svg aria-label=\"Sales per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,124 L104,129 L208,135 L312,135 L416,133 L520,116 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,158 104,148 208,146 312,146 416,154 520,131\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,124 104,129 208,135 312,135 416,133 520,116\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Stock age breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"43.0 57.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"32.0 68.0\" stroke-dashoffset=\"-19.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"14.0 86.0\" stroke-dashoffset=\"-52.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"7.0 93.0\" stroke-dashoffset=\"-67.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Car Rental Companies",
"tagline": "Fleet, bookings and returns.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "BOOKINGS",
"items": [
{
"name": "Reservations",
"count": "58"
},
{
"name": "Customers",
"count": null
},
{
"name": "Pickups",
"count": "14"
},
{
"name": "Returns",
"count": "16"
}
]
},
{
"label": "FLEET",
"items": [
{
"name": "Cars",
"count": "120"
},
{
"name": "Maintenance",
"count": "6"
},
{
"name": "Damage Reports",
"count": "3"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Deposits",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "AUTOMOTIVE",
"newButton": "+ New Reservation",
"headline": "Every car rented, returned and ready.",
"sub": "Bookings, fleet availability, pickups and returns, damage and deposits.",
"kpis": [
{
"label": "Utilization",
"value": "81%",
"note": "120 cars"
},
{
"label": "Pickups",
"value": "14",
"note": "Today"
},
{
"label": "Returns",
"value": "16",
"note": "Today"
},
{
"label": "In maintenance",
"value": "6",
"note": "Cars"
},
{
"label": "Revenue",
"value": "$46K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Rentals per day",
"legend": [
{
"name": "Daily",
"color": "#2563EB"
},
{
"name": "Monthly",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Fleet status",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Rented",
"value": "97 cars",
"pct": "81",
"color": "#2563EB"
},
{
"name": "Available",
"value": "14 cars",
"pct": "12",
"color": "#059669"
},
{
"name": "In maintenance",
"value": "6 cars",
"pct": "5",
"color": "#F59E0B"
},
{
"name": "Reserved",
"value": "3 cars",
"pct": "2",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "AIRPORT",
"metric": "Pickups today",
"value": "6",
"color": "#2563EB"
},
{
"label": "DAMAGE",
"metric": "Open reports",
"value": "3",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "AU-03",
"industry": "automotive",
"slug": "car-rental-companies",
"company": "DriveAway Rentals",
"chartSvg": "<svg aria-label=\"Rentals per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"13\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"22\" x=\"39\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"88\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"22\" x=\"113\" y=\"144\"></rect><rect fill=\"#2563EB\" height=\"103\" rx=\"3\" width=\"22\" x=\"162\" y=\"97\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"22\" x=\"187\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"236\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"22\" x=\"261\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"112\" rx=\"3\" width=\"22\" x=\"311\" y=\"88\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"22\" x=\"336\" y=\"139\"></rect><rect fill=\"#2563EB\" height=\"108\" rx=\"3\" width=\"22\" x=\"385\" y=\"92\"></rect><rect fill=\"#CBD5E1\" height=\"78\" rx=\"3\" width=\"22\" x=\"410\" y=\"122\"></rect><rect fill=\"#2563EB\" height=\"125\" rx=\"3\" width=\"22\" x=\"459\" y=\"75\"></rect><rect fill=\"#CBD5E1\" height=\"88\" rx=\"3\" width=\"22\" x=\"484\" y=\"112\"></rect></svg>",
"donutSvg": null
},
{
"name": "Auto Repair Garages",
"tagline": "Jobs, mechanics and parts.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "JOBS",
"items": [
{
"name": "Job Cards",
"count": "23"
},
{
"name": "Estimates",
"count": "7"
},
{
"name": "Customers",
"count": null
},
{
"name": "Vehicles",
"count": null
}
]
},
{
"label": "WORKSHOP",
"items": [
{
"name": "Mechanics",
"count": null
},
{
"name": "Bays",
"count": null
},
{
"name": "Parts",
"count": "9"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Payments",
"count": null
}
]
}
],
"label": "AUTOMOTIVE",
"newButton": "+ New Job Card",
"headline": "Fix it right, finish on time, bill it all.",
"sub": "Job cards, mechanic workload, parts, estimates and customer approvals.",
"kpis": [
{
"label": "Jobs open",
"value": "23",
"note": "8 ready today"
},
{
"label": "Bays used",
"value": "6 of 7",
"note": "Now"
},
{
"label": "Estimates",
"value": "7",
"note": "Waiting approval"
},
{
"label": "Avg job",
"value": "$218",
"note": "This month"
},
{
"label": "Revenue",
"value": "$21.4K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Jobs per week",
"legend": [
{
"name": "Completed",
"color": "#2563EB"
},
{
"name": "Opened",
"color": "#94A3B8"
}
],
"chartTip": "Today · 315",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Mechanics today",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Fadi",
"value": "Engine · 4 jobs",
"pct": "80",
"color": "#2563EB"
},
{
"name": "Toni",
"value": "Brakes and tyres · 6 jobs",
"pct": "95",
"color": "#059669"
},
{
"name": "Rami",
"value": "Electrical · 3 jobs",
"pct": "60",
"color": "#F59E0B"
},
{
"name": "Ali",
"value": "AC · 2 jobs",
"pct": "40",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "PARTS",
"metric": "Waiting supplier",
"value": "9",
"color": "#2563EB"
},
{
"label": "REMINDERS",
"metric": "Service due",
"value": "46",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "AU-04",
"industry": "automotive",
"slug": "auto-repair-garages",
"company": "ProFix Auto Garage",
"chartSvg": "<svg aria-label=\"Jobs per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,133 L87,124 L173,125 L260,114 L347,112 L433,124 L520,104 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,152 87,144 173,137 260,148 347,124 433,146 520,118\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,133 87,124 173,125 260,114 347,112 433,124 520,104\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Spare Parts Shops",
"tagline": "Parts, garages and fast orders.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "142"
},
{
"name": "Garages",
"count": "210"
},
{
"name": "Quotes",
"count": "17"
},
{
"name": "Returns",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Parts",
"count": null
},
{
"name": "Car Models",
"count": null
},
{
"name": "Stock Levels",
"count": "24"
}
]
},
{
"label": "PARTNERS",
"items": [
{
"name": "Suppliers",
"count": null
},
{
"name": "Purchase Orders",
"count": "6"
}
]
}
],
"label": "AUTOMOTIVE",
"newButton": "+ New Sale",
"headline": "Find the part, sell the part, restock fast.",
"sub": "Parts sales, garage accounts, stock by car model and supplier orders.",
"kpis": [
{
"label": "Sales today",
"value": "$6,420",
"note": "142 receipts"
},
{
"label": "Garage accounts",
"value": "210",
"note": "Active"
},
{
"label": "Low stock",
"value": "24",
"note": "Fast movers"
},
{
"label": "Supplier orders",
"value": "6",
"note": "Arriving"
},
{
"label": "Credit due",
"value": "$18K",
"note": "Garages"
}
],
"layout": "bars",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Garages",
"color": "#2563EB"
},
{
"name": "Walk-in",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Sales by category",
"listCount": "4 today",
"rows": [
{
"initial": "FA",
"avatarBg": "#F472B6",
"name": "Filters and oils",
"meta": "$12K",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "B",
"avatarBg": "#60A5FA",
"name": "Brakes",
"meta": "$9K",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "S",
"avatarBg": "#34D399",
"name": "Suspension",
"meta": "$7K",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "E",
"avatarBg": "#FBBF24",
"name": "Electrical",
"meta": "$5K",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "DELIVERY",
"metric": "To garages today",
"value": "31",
"color": "#2563EB"
},
{
"label": "RETURNS",
"metric": "This week",
"value": "8",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Garage rating",
"value": "4.6",
"color": "#047857"
}
],
"code": "AU-05",
"industry": "automotive",
"slug": "spare-parts-shops",
"company": "PartsPoint",
"chartSvg": "<svg aria-label=\"Sales per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"20\" x=\"12\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"20\" x=\"34\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"77\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"20\" x=\"99\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"20\" x=\"142\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"20\" x=\"164\" y=\"171\"></rect><rect fill=\"#2563EB\" height=\"46\" rx=\"3\" width=\"20\" x=\"207\" y=\"154\"></rect><rect fill=\"#CBD5E1\" height=\"26\" rx=\"3\" width=\"20\" x=\"229\" y=\"174\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"272\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"294\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"337\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"20\" x=\"359\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"402\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"20\" x=\"424\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"467\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"20\" x=\"489\" y=\"151\"></rect></svg>",
"donutSvg": null
},
{
"name": "Car Wash & Detailing",
"tagline": "Washes, bays and memberships.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CUSTOMERS",
"items": [
{
"name": "Bookings",
"count": "36"
},
{
"name": "Customers",
"count": null
},
{
"name": "Memberships",
"count": "184"
}
]
},
{
"label": "SERVICES",
"items": [
{
"name": "Washes",
"count": "126"
},
{
"name": "Detailing",
"count": "9"
},
{
"name": "Bays",
"count": null
},
{
"name": "Staff",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Gift Cards",
"count": null
}
]
}
],
"label": "AUTOMOTIVE",
"newButton": "+ New Booking",
"headline": "Fast washes, full bays, loyal members.",
"sub": "Washes by bay, detailing jobs, memberships and staff.",
"kpis": [
{
"label": "Washes today",
"value": "126",
"note": "Peak at 1 PM"
},
{
"label": "Detailing",
"value": "9",
"note": "Booked"
},
{
"label": "Members",
"value": "184",
"note": "Monthly plans"
},
{
"label": "Avg ticket",
"value": "$12",
"note": "Per wash"
},
{
"label": "Revenue",
"value": "$1,780",
"note": "Today"
}
],
"layout": "line",
"chartTitle": "Washes per day",
"legend": [
{
"name": "Members",
"color": "#2563EB"
},
{
"name": "Walk-in",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 280",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Services",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Exterior wash",
"value": "46%"
},
{
"color": "#059669",
"name": "Full wash",
"value": "32%"
},
{
"color": "#F59E0B",
"name": "Detailing",
"value": "14%"
},
{
"color": "#7C3AED",
"name": "Ceramic coating",
"value": "8%"
}
],
"progress": [],
"minis": [
{
"label": "BAYS",
"metric": "Busy now",
"value": "4 of 5",
"color": "#2563EB"
},
{
"label": "STAFF",
"metric": "On shift",
"value": "9",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "AU-06",
"industry": "automotive",
"slug": "car-wash-detailing",
"company": "Shine Car Spa",
"chartSvg": "<svg aria-label=\"Washes per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,141 L104,135 L208,116 L312,101 L416,104 L520,114 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,160 104,150 208,144 312,135 416,135 520,133\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,141 104,135 208,116 312,101 416,104 520,114\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Services breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"45.0 55.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"31.0 69.0\" stroke-dashoffset=\"-21.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"13.0 87.0\" stroke-dashoffset=\"-53.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"7.0 93.0\" stroke-dashoffset=\"-67.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Tire Shops",
"tagline": "Tires, fitting and alignment.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "48"
},
{
"name": "Customers",
"count": null
},
{
"name": "Fleet Accounts",
"count": "22"
},
{
"name": "Bookings",
"count": "17"
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Tires",
"count": null
},
{
"name": "Sizes",
"count": null
},
{
"name": "Stock Levels",
"count": "11"
},
{
"name": "Brands",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Fitting",
"count": null
},
{
"name": "Alignment",
"count": "9"
}
]
}
],
"label": "AUTOMOTIVE",
"newButton": "+ New Sale",
"headline": "Right size in stock, car out in 30 minutes.",
"sub": "Tire sales, fitting bookings, alignment jobs and stock by size.",
"kpis": [
{
"label": "Tires sold",
"value": "164",
"note": "Today"
},
{
"label": "Bookings",
"value": "17",
"note": "Fitting"
},
{
"label": "Alignment",
"value": "9",
"note": "Jobs today"
},
{
"label": "Missing sizes",
"value": "11",
"note": "Popular"
},
{
"label": "Revenue",
"value": "$9,840",
"note": "Today"
}
],
"layout": "line",
"chartTitle": "Tires per week",
"legend": [
{
"name": "Car",
"color": "#2563EB"
},
{
"name": "SUV and 4x4",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by brand",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Michelin",
"value": "31%",
"pct": "31",
"color": "#2563EB"
},
{
"name": "Bridgestone",
"value": "27%",
"pct": "27",
"color": "#059669"
},
{
"name": "Continental",
"value": "24%",
"pct": "24",
"color": "#F59E0B"
},
{
"name": "Others",
"value": "18%",
"pct": "18",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "FLEETS",
"metric": "Accounts",
"value": "22",
"color": "#2563EB"
},
{
"label": "STORAGE",
"metric": "Season sets stored",
"value": "68",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "AU-07",
"industry": "automotive",
"slug": "tire-shops",
"company": "TireMax",
"chartSvg": "<svg aria-label=\"Tires per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"13\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"22\" x=\"39\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"22\" x=\"88\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"22\" x=\"113\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"162\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"22\" x=\"187\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"236\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"22\" x=\"261\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"22\" x=\"311\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"22\" x=\"336\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"108\" rx=\"3\" width=\"22\" x=\"385\" y=\"92\"></rect><rect fill=\"#CBD5E1\" height=\"79\" rx=\"3\" width=\"22\" x=\"410\" y=\"121\"></rect><rect fill=\"#2563EB\" height=\"112\" rx=\"3\" width=\"22\" x=\"459\" y=\"88\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"22\" x=\"484\" y=\"144\"></rect></svg>",
"donutSvg": null
},
{
"name": "Fleet Management Companies",
"tagline": "Vehicles, drivers and costs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "FLEET",
"items": [
{
"name": "Vehicles",
"count": "240"
},
{
"name": "Drivers",
"count": null
},
{
"name": "GPS Tracking",
"count": null
},
{
"name": "Trips",
"count": "186"
}
]
},
{
"label": "MAINTENANCE",
"items": [
{
"name": "Service Schedule",
"count": "14"
},
{
"name": "Repairs",
"count": "6"
},
{
"name": "Tires",
"count": null
}
]
},
{
"label": "COSTS",
"items": [
{
"name": "Fuel",
"count": null
},
{
"name": "Violations",
"count": "4"
},
{
"name": "Insurance",
"count": null
}
]
}
],
"label": "AUTOMOTIVE",
"newButton": "+ New Vehicle",
"headline": "Lower cost per kilometer, zero surprises.",
"sub": "Vehicles, drivers, fuel, maintenance schedules, GPS and violations.",
"kpis": [
{
"label": "Vehicles",
"value": "240",
"note": "228 active"
},
{
"label": "Trips",
"value": "186",
"note": "Today"
},
{
"label": "Fuel",
"value": "$38K",
"note": "This month"
},
{
"label": "Service due",
"value": "14",
"note": "This week"
},
{
"label": "Cost per km",
"value": "$0.21",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Fuel per week",
"legend": [
{
"name": "Liters",
"color": "#2563EB"
},
{
"name": "Budget",
"color": "#94A3B8"
}
],
"chartTip": "Today · 287",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Cost breakdown",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Fuel",
"value": "52%",
"pct": "52",
"color": "#2563EB"
},
{
"name": "Maintenance",
"value": "24%",
"pct": "24",
"color": "#059669"
},
{
"name": "Insurance",
"value": "14%",
"pct": "14",
"color": "#F59E0B"
},
{
"name": "Tires and parts",
"value": "10%",
"pct": "10",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "DRIVERS",
"metric": "Over speed alerts",
"value": "4",
"color": "#2563EB"
},
{
"label": "IDLE",
"metric": "Hours this week",
"value": "46",
"color": "#C2410C"
},
{
"label": "LICENSES",
"metric": "Renewals due",
"value": "6",
"color": "#047857"
}
],
"code": "AU-08",
"industry": "automotive",
"slug": "fleet-management-companies",
"company": "FleetWise Management",
"chartSvg": "<svg aria-label=\"Fuel per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,135 L87,139 L173,133 L260,125 L347,124 L433,122 L520,112 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,167 87,163 173,150 260,144 347,158 433,144 520,125\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,135 87,139 173,133 260,125 347,124 433,122 520,112\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Accounting & Audit Firms",
"tagline": "Clients, deadlines and engagements.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "184"
},
{
"name": "Engagements",
"count": "46"
},
{
"name": "Documents",
"count": "28"
},
{
"name": "Deadlines",
"count": "19"
}
]
},
{
"label": "PRACTICE",
"items": [
{
"name": "Staff",
"count": null
},
{
"name": "Timesheets",
"count": null
},
{
"name": "Audit Files",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Fees",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Client",
"headline": "Never miss a client deadline again.",
"sub": "Client engagements, tax deadlines, staff hours, documents and billing.",
"kpis": [
{
"label": "Engagements",
"value": "46",
"note": "Active"
},
{
"label": "Deadlines",
"value": "19",
"note": "This month"
},
{
"label": "Documents",
"value": "28",
"note": "Waiting from clients"
},
{
"label": "Billable hours",
"value": "1,240",
"note": "This month"
},
{
"label": "Billed",
"value": "$84K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Hours per week",
"legend": [
{
"name": "Billable",
"color": "#2563EB"
},
{
"name": "Internal",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 308",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Work by service",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Audit",
"value": "34%"
},
{
"color": "#059669",
"name": "Tax filing",
"value": "28%"
},
{
"color": "#F59E0B",
"name": "Bookkeeping",
"value": "24%"
},
{
"color": "#7C3AED",
"name": "Advisory",
"value": "14%"
}
],
"progress": [],
"minis": [
{
"label": "TAX",
"metric": "VAT returns due",
"value": "23",
"color": "#2563EB"
},
{
"label": "AUDIT",
"metric": "Files in review",
"value": "7",
"color": "#C2410C"
},
{
"label": "COLLECTIONS",
"metric": "Overdue",
"value": "$19K",
"color": "#047857"
}
],
"code": "PS-01",
"industry": "professional-services",
"slug": "accounting-audit-firms",
"company": "Sader & Partners CPAs",
"chartSvg": "<svg aria-label=\"Hours per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,110 L104,103 L208,104 L312,108 L416,114 L520,106 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,127 104,133 208,135 312,124 416,137 520,118\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,110 104,103 208,104 312,108 416,114 520,106\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Work by service breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"33.0 67.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"27.0 73.0\" stroke-dashoffset=\"-9.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"23.0 77.0\" stroke-dashoffset=\"-37.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"13.0 87.0\" stroke-dashoffset=\"-61.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Law Firms",
"tagline": "Matters, hearings and billing.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "312"
},
{
"name": "Matters",
"count": "68"
},
{
"name": "Intake",
"count": "6"
}
]
},
{
"label": "PRACTICE",
"items": [
{
"name": "Hearings",
"count": "11"
},
{
"name": "Deadlines",
"count": null
},
{
"name": "Documents",
"count": null
},
{
"name": "Lawyers",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Time Entries",
"count": null
},
{
"name": "Retainers",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Client",
"headline": "Every matter, hearing and hour accounted for.",
"sub": "Matters, court hearings, deadlines, documents and billable hours.",
"kpis": [
{
"label": "Matters",
"value": "68",
"note": "Active"
},
{
"label": "Hearings",
"value": "11",
"note": "This week"
},
{
"label": "Deadlines",
"value": "7",
"note": "Within 5 days"
},
{
"label": "Billable",
"value": "920 h",
"note": "This month"
},
{
"label": "Billed",
"value": "$126K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Hours per week",
"legend": [
{
"name": "Billable",
"color": "#2563EB"
},
{
"name": "Non-billable",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Matters by practice",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Corporate",
"value": "31%",
"pct": "31",
"color": "#2563EB"
},
{
"name": "Litigation",
"value": "29%",
"pct": "29",
"color": "#059669"
},
{
"name": "Real estate",
"value": "22%",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "Family",
"value": "18%",
"pct": "18",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "INTAKE",
"metric": "New inquiries",
"value": "6",
"color": "#2563EB"
},
{
"label": "RETAINERS",
"metric": "Low balance",
"value": "5",
"color": "#C2410C"
},
{
"label": "CONFLICTS",
"metric": "Checks",
"value": "4",
"color": "#047857"
}
],
"code": "PS-02",
"industry": "professional-services",
"slug": "law-firms",
"company": "Khoury Law Partners",
"chartSvg": "<svg aria-label=\"Hours per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"13\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"39\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"88\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"22\" x=\"113\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"162\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"187\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"236\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"22\" x=\"261\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"22\" x=\"311\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"22\" x=\"336\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"22\" x=\"385\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"22\" x=\"410\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"22\" x=\"459\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"22\" x=\"484\" y=\"154\"></rect></svg>",
"donutSvg": null
},
{
"name": "Consulting Firms",
"tagline": "Projects, consultants and margin.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "22"
},
{
"name": "Proposals",
"count": "9"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Projects",
"count": "17"
},
{
"name": "Milestones",
"count": "12"
},
{
"name": "Consultants",
"count": null
},
{
"name": "Timesheets",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Expenses",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Lead",
"headline": "Deliver on time, protect the margin.",
"sub": "Proposals, projects, consultant utilization, milestones and billing.",
"kpis": [
{
"label": "Projects",
"value": "17",
"note": "Active"
},
{
"label": "Utilization",
"value": "78%",
"note": "Consultants"
},
{
"label": "Proposals",
"value": "9",
"note": "$420K value"
},
{
"label": "Milestones",
"value": "12",
"note": "Due this month"
},
{
"label": "Margin",
"value": "38%",
"note": "This quarter"
}
],
"layout": "bars",
"chartTitle": "Hours per week",
"legend": [
{
"name": "Billable",
"color": "#2563EB"
},
{
"name": "Capacity",
"color": "#94A3B8"
}
],
"chartTip": "Today · 441",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Projects by health",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "On track",
"value": "11 projects",
"pct": "65",
"color": "#2563EB"
},
{
"name": "At risk",
"value": "4 projects",
"pct": "24",
"color": "#059669"
},
{
"name": "Delayed",
"value": "2 projects",
"pct": "12",
"color": "#F59E0B"
},
{
"name": "Closing",
"value": "3 projects",
"pct": "18",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "PIPELINE",
"metric": "Win rate",
"value": "41%",
"color": "#2563EB"
},
{
"label": "EXPENSES",
"metric": "To approve",
"value": "14",
"color": "#C2410C"
},
{
"label": "COLLECTIONS",
"metric": "Due",
"value": "$64K",
"color": "#047857"
}
],
"code": "PS-03",
"industry": "professional-services",
"slug": "consulting-firms",
"company": "Vantage Consulting",
"chartSvg": "<svg aria-label=\"Hours per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,122 L87,104 L173,87 L260,93 L347,76 L433,80 L520,70 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,144 87,131 173,101 260,118 347,95 433,106 520,82\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,122 87,104 173,87 260,93 347,76 433,80 520,70\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "HR & Recruitment Agencies",
"tagline": "Jobs, candidates and placements.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "RECRUITMENT",
"items": [
{
"name": "Jobs",
"count": "34"
},
{
"name": "Candidates",
"count": "2840"
},
{
"name": "Interviews",
"count": "26"
},
{
"name": "Shortlists",
"count": null
}
]
},
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "58"
},
{
"name": "Contracts",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Placement Fees",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Job",
"headline": "Fill every role with the right person, faster.",
"sub": "Client jobs, candidate pipeline, interviews, placements and fees.",
"kpis": [
{
"label": "Open jobs",
"value": "34",
"note": "For 21 clients"
},
{
"label": "Interviews",
"value": "26",
"note": "This week"
},
{
"label": "Placements",
"value": "9",
"note": "This month"
},
{
"label": "Time to hire",
"value": "24 days",
"note": "Average"
},
{
"label": "Fees",
"value": "$41K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Candidates per week",
"legend": [
{
"name": "Applied",
"color": "#2563EB"
},
{
"name": "Shortlisted",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Candidate pipeline",
"listCount": "4 today",
"rows": [
{
"initial": "A",
"avatarBg": "#F472B6",
"name": "Applied",
"meta": "184 candidates",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "S",
"avatarBg": "#60A5FA",
"name": "Screened",
"meta": "72 candidates",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "I",
"avatarBg": "#34D399",
"name": "Interview",
"meta": "26 candidates",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "O",
"avatarBg": "#FBBF24",
"name": "Offer",
"meta": "9 candidates",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "CVS",
"metric": "New this week",
"value": "312",
"color": "#2563EB"
},
{
"label": "GUARANTEE",
"metric": "Replacements due",
"value": "1",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "PS-04",
"industry": "professional-services",
"slug": "hr-recruitment-agencies",
"company": "TalentBridge Recruitment",
"chartSvg": "<svg aria-label=\"Candidates per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"20\" x=\"12\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"34\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"77\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"99\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"20\" x=\"142\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"20\" x=\"164\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"20\" x=\"207\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"70\" rx=\"3\" width=\"20\" x=\"229\" y=\"130\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"20\" x=\"272\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"77\" rx=\"3\" width=\"20\" x=\"294\" y=\"123\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"20\" x=\"337\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"79\" rx=\"3\" width=\"20\" x=\"359\" y=\"121\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"20\" x=\"402\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"70\" rx=\"3\" width=\"20\" x=\"424\" y=\"130\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"20\" x=\"467\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"489\" y=\"149\"></rect></svg>",
"donutSvg": null
},
{
"name": "Marketing & Advertising Agencies",
"tagline": "Clients, campaigns and retainers.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "28"
},
{
"name": "Retainers",
"count": "19"
},
{
"name": "Briefs",
"count": "6"
}
]
},
{
"label": "WORK",
"items": [
{
"name": "Campaigns",
"count": "14"
},
{
"name": "Tasks",
"count": "86"
},
{
"name": "Approvals",
"count": "9"
},
{
"name": "Team",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Media Spend",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Client",
"headline": "Deliver great campaigns and bill every hour.",
"sub": "Client retainers, campaign status, creative tasks, approvals and billing.",
"kpis": [
{
"label": "Campaigns",
"value": "14",
"note": "Live"
},
{
"label": "Tasks",
"value": "86",
"note": "Open"
},
{
"label": "Approvals",
"value": "9",
"note": "Waiting client"
},
{
"label": "Retainers",
"value": "$62K",
"note": "Per month"
},
{
"label": "Media spend",
"value": "$184K",
"note": "Managed"
}
],
"layout": "line",
"chartTitle": "Hours per week",
"legend": [
{
"name": "Billable",
"color": "#2563EB"
},
{
"name": "Over budget",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 497",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Campaigns by client",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Bank launch",
"value": "Live · day 9 of 30"
},
{
"color": "#059669",
"name": "FMCG summer",
"value": "Live · day 21 of 28"
},
{
"color": "#F59E0B",
"name": "Telecom promo",
"value": "Planning"
},
{
"color": "#7C3AED",
"name": "Mall Christmas",
"value": "Live · day 12 of 20"
}
],
"progress": [],
"minis": [
{
"label": "BRIEFS",
"metric": "New this week",
"value": "6",
"color": "#2563EB"
},
{
"label": "OVERDUE",
"metric": "Tasks",
"value": "11",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "PS-05",
"industry": "professional-services",
"slug": "marketing-advertising-agencies",
"company": "Spark Agency",
"chartSvg": "<svg aria-label=\"Hours per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,106 L104,95 L208,97 L312,82 L416,74 L520,55 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,124 104,108 208,116 312,101 416,95 520,70\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,106 104,95 208,97 312,82 416,74 520,55\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Campaigns by client breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"15.7 84.3\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"40.7 59.3\" stroke-dashoffset=\"8.3\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"7.3 92.7\" stroke-dashoffset=\"-33.3\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"32.3 67.7\" stroke-dashoffset=\"-41.7\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Digital & Social Media Agencies",
"tagline": "Posts, ads and client results.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "36"
},
{
"name": "Retainers",
"count": null
},
{
"name": "Reports",
"count": "12"
}
]
},
{
"label": "CONTENT",
"items": [
{
"name": "Content Calendar",
"count": null
},
{
"name": "Posts",
"count": "148"
},
{
"name": "Approvals",
"count": "17"
},
{
"name": "Creatives",
"count": null
}
]
},
{
"label": "ADS",
"items": [
{
"name": "Ad Campaigns",
"count": "22"
},
{
"name": "Leads",
"count": null
},
{
"name": "Budgets",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Client",
"headline": "Content on time, ads that perform, happy clients.",
"sub": "Content calendar, approvals, ad spend, leads and client reporting.",
"kpis": [
{
"label": "Posts",
"value": "148",
"note": "Scheduled this month"
},
{
"label": "Approvals",
"value": "17",
"note": "Waiting client"
},
{
"label": "Ad campaigns",
"value": "22",
"note": "Live"
},
{
"label": "Leads",
"value": "1,240",
"note": "For clients"
},
{
"label": "Cost per lead",
"value": "$3.40",
"note": "Average"
}
],
"layout": "line",
"chartTitle": "Leads per week",
"legend": [
{
"name": "Meta",
"color": "#2563EB"
},
{
"name": "Google",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Results by client",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Clinic chain",
"value": "412 leads",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Real estate",
"value": "286 leads",
"pct": "64",
"color": "#059669"
},
{
"name": "Restaurant",
"value": "198 leads",
"pct": "44",
"color": "#F59E0B"
},
{
"name": "Fashion store",
"value": "164 leads",
"pct": "36",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "REPORTS",
"metric": "Due this week",
"value": "12",
"color": "#2563EB"
},
{
"label": "REELS",
"metric": "In editing",
"value": "9",
"color": "#C2410C"
},
{
"label": "RETAINERS",
"metric": "Renewals",
"value": "3",
"color": "#047857"
}
],
"code": "PS-06",
"industry": "professional-services",
"slug": "digital-social-media-agencies",
"company": "Pixel Social",
"chartSvg": "<svg aria-label=\"Leads per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"13\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"22\" x=\"39\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"88\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"113\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"162\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"187\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"22\" x=\"236\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"22\" x=\"261\" y=\"144\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"22\" x=\"311\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"22\" x=\"336\" y=\"137\"></rect><rect fill=\"#2563EB\" height=\"108\" rx=\"3\" width=\"22\" x=\"385\" y=\"92\"></rect><rect fill=\"#CBD5E1\" height=\"53\" rx=\"3\" width=\"22\" x=\"410\" y=\"147\"></rect><rect fill=\"#2563EB\" height=\"125\" rx=\"3\" width=\"22\" x=\"459\" y=\"75\"></rect><rect fill=\"#CBD5E1\" height=\"69\" rx=\"3\" width=\"22\" x=\"484\" y=\"131\"></rect></svg>",
"donutSvg": null
},
{
"name": "PR Agencies",
"tagline": "Media, coverage and events.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "18"
},
{
"name": "Retainers",
"count": null
},
{
"name": "Reports",
"count": "6"
}
]
},
{
"label": "MEDIA",
"items": [
{
"name": "Media Contacts",
"count": "640"
},
{
"name": "Press Releases",
"count": "9"
},
{
"name": "Coverage",
"count": "84"
},
{
"name": "Interviews",
"count": null
}
]
},
{
"label": "EVENTS",
"items": [
{
"name": "Events",
"count": null
},
{
"name": "Invitations",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Client",
"headline": "Get clients in the news, and prove it.",
"sub": "Press releases, media contacts, coverage tracking, events and reports.",
"kpis": [
{
"label": "Coverage",
"value": "84",
"note": "Articles this month"
},
{
"label": "Reach",
"value": "3.2M",
"note": "Estimated"
},
{
"label": "Releases",
"value": "9",
"note": "Sent"
},
{
"label": "Interviews",
"value": "7",
"note": "Booked"
},
{
"label": "Events",
"value": "3",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Coverage per week",
"legend": [
{
"name": "Online",
"color": "#2563EB"
},
{
"name": "Print and TV",
"color": "#94A3B8"
}
],
"chartTip": "Today · 329",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Coverage by client",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Tech startup",
"value": "26 articles",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Hotel group",
"value": "21 articles",
"pct": "72",
"color": "#059669"
},
{
"name": "Bank",
"value": "19 articles",
"pct": "66",
"color": "#F59E0B"
},
{
"name": "NGO",
"value": "18 articles",
"pct": "62",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "MEDIA",
"metric": "New contacts",
"value": "24",
"color": "#2563EB"
},
{
"label": "EVENTS",
"metric": "RSVPs",
"value": "186",
"color": "#C2410C"
},
{
"label": "REPORTS",
"metric": "Due",
"value": "6",
"color": "#047857"
}
],
"code": "PS-07",
"industry": "professional-services",
"slug": "pr-agencies",
"company": "Voice PR",
"chartSvg": "<svg aria-label=\"Coverage per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,135 L87,137 L173,137 L260,139 L347,118 L433,112 L520,101 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,156 87,169 173,163 260,152 347,133 433,139 520,133\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,135 87,137 173,137 260,139 347,118 433,112 520,101\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Translation Offices",
"tagline": "Documents, translators and deadlines.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "ORDERS",
"items": [
{
"name": "Orders",
"count": "64"
},
{
"name": "Clients",
"count": null
},
{
"name": "Quotes",
"count": "11"
},
{
"name": "Urgent",
"count": "8"
}
]
},
{
"label": "WORK",
"items": [
{
"name": "Documents",
"count": null
},
{
"name": "Translators",
"count": null
},
{
"name": "Proofreading",
"count": null
},
{
"name": "Certified Copies",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Payments",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Order",
"headline": "Accurate translations, delivered on time.",
"sub": "Orders, documents, translator workload, certifications and delivery.",
"kpis": [
{
"label": "Orders",
"value": "64",
"note": "In progress"
},
{
"label": "Urgent",
"value": "8",
"note": "Due today"
},
{
"label": "Pages",
"value": "1,860",
"note": "This month"
},
{
"label": "On-time",
"value": "97%",
"note": "This month"
},
{
"label": "Revenue",
"value": "$14.6K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Pages per week",
"legend": [
{
"name": "Translated",
"color": "#2563EB"
},
{
"name": "Proofread",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Language pairs",
"listCount": "4 today",
"rows": [
{
"initial": "AT",
"avatarBg": "#F472B6",
"name": "Arabic to English",
"meta": "38%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "ET",
"avatarBg": "#60A5FA",
"name": "English to Arabic",
"meta": "26%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "FT",
"avatarBg": "#34D399",
"name": "French to English",
"meta": "22%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "O",
"avatarBg": "#FBBF24",
"name": "Other",
"meta": "14%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "CERTIFIED",
"metric": "Stamps today",
"value": "21",
"color": "#2563EB"
},
{
"label": "TRANSLATORS",
"metric": "Available",
"value": "9",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "PS-08",
"industry": "professional-services",
"slug": "translation-offices",
"company": "Lingua Pro Translations",
"chartSvg": "<svg aria-label=\"Pages per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"12\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"20\" x=\"34\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"77\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"20\" x=\"99\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"112\" rx=\"3\" width=\"20\" x=\"142\" y=\"88\"></rect><rect fill=\"#CBD5E1\" height=\"67\" rx=\"3\" width=\"20\" x=\"164\" y=\"133\"></rect><rect fill=\"#2563EB\" height=\"118\" rx=\"3\" width=\"20\" x=\"207\" y=\"82\"></rect><rect fill=\"#CBD5E1\" height=\"84\" rx=\"3\" width=\"20\" x=\"229\" y=\"116\"></rect><rect fill=\"#2563EB\" height=\"127\" rx=\"3\" width=\"20\" x=\"272\" y=\"73\"></rect><rect fill=\"#CBD5E1\" height=\"88\" rx=\"3\" width=\"20\" x=\"294\" y=\"112\"></rect><rect fill=\"#2563EB\" height=\"129\" rx=\"3\" width=\"20\" x=\"337\" y=\"71\"></rect><rect fill=\"#CBD5E1\" height=\"95\" rx=\"3\" width=\"20\" x=\"359\" y=\"105\"></rect><rect fill=\"#2563EB\" height=\"139\" rx=\"3\" width=\"20\" x=\"402\" y=\"61\"></rect><rect fill=\"#CBD5E1\" height=\"74\" rx=\"3\" width=\"20\" x=\"424\" y=\"126\"></rect><rect fill=\"#2563EB\" height=\"150\" rx=\"3\" width=\"20\" x=\"467\" y=\"50\"></rect><rect fill=\"#CBD5E1\" height=\"76\" rx=\"3\" width=\"20\" x=\"489\" y=\"124\"></rect></svg>",
"donutSvg": null
},
{
"name": "Notaries",
"tagline": "Appointments, deeds and fees.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Appointments",
"count": "22"
},
{
"name": "Clients",
"count": null
},
{
"name": "Inquiries",
"count": "5"
}
]
},
{
"label": "DEEDS",
"items": [
{
"name": "Deeds",
"count": "38"
},
{
"name": "Power of Attorney",
"count": null
},
{
"name": "Contracts",
"count": null
},
{
"name": "Archive",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Fees",
"count": null
},
{
"name": "Receipts",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Appointment",
"headline": "Every deed prepared, signed and filed.",
"sub": "Appointments, deeds and contracts, signatures, filing and fees.",
"kpis": [
{
"label": "Appointments",
"value": "22",
"note": "This week"
},
{
"label": "Deeds",
"value": "38",
"note": "This month"
},
{
"label": "Waiting signature",
"value": "6",
"note": "Deeds"
},
{
"label": "Archive",
"value": "12,400",
"note": "Records"
},
{
"label": "Fees",
"value": "$11.2K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Deeds per week",
"legend": [
{
"name": "Signed",
"color": "#2563EB"
},
{
"name": "Prepared",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 217",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Deeds by type",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Power of attorney",
"value": "36%"
},
{
"color": "#059669",
"name": "Sale contracts",
"value": "28%"
},
{
"color": "#F59E0B",
"name": "Company documents",
"value": "22%"
},
{
"color": "#7C3AED",
"name": "Other",
"value": "14%"
}
],
"progress": [],
"minis": [
{
"label": "ARCHIVE",
"metric": "Copies requested",
"value": "9",
"color": "#2563EB"
},
{
"label": "REMINDERS",
"metric": "Sent today",
"value": "14",
"color": "#C2410C"
},
{
"label": "WAIT",
"metric": "Avg time",
"value": "12 min",
"color": "#047857"
}
],
"code": "PS-09",
"industry": "professional-services",
"slug": "notaries",
"company": "Sample Notary Office",
"chartSvg": "<svg aria-label=\"Deeds per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,141 L104,131 L208,133 L312,127 L416,125 L520,131 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,165 104,162 208,152 312,160 416,150 520,156\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,141 104,131 208,133 312,127 416,125 520,131\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Deeds by type breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"35.0 65.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"27.0 73.0\" stroke-dashoffset=\"-11.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.0 79.0\" stroke-dashoffset=\"-39.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"13.0 87.0\" stroke-dashoffset=\"-61.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Insurance Brokers",
"tagline": "Policies, renewals and claims.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "38"
},
{
"name": "Quotes",
"count": "24"
},
{
"name": "Policies",
"count": "1460"
},
{
"name": "Renewals",
"count": "86"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Claims",
"count": "17"
},
{
"name": "Insurers",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Premiums",
"count": null
},
{
"name": "Commissions",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Lead",
"headline": "Renew on time, sell more cover, settle claims fast.",
"sub": "Leads, quotes across insurers, policies, renewals, claims and commission.",
"kpis": [
{
"label": "Policies",
"value": "1,460",
"note": "Active"
},
{
"label": "Renewals",
"value": "86",
"note": "Next 30 days"
},
{
"label": "Quotes",
"value": "24",
"note": "Open"
},
{
"label": "Claims",
"value": "17",
"note": "In progress"
},
{
"label": "Commission",
"value": "$28K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Premiums per month",
"legend": [
{
"name": "New",
"color": "#2563EB"
},
{
"name": "Renewals",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Policies by line",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Motor",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "Medical",
"value": "31%",
"pct": "31",
"color": "#059669"
},
{
"name": "Property",
"value": "19%",
"pct": "19",
"color": "#F59E0B"
},
{
"name": "Life",
"value": "12%",
"pct": "12",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "RENEWAL RATE",
"metric": "Last quarter",
"value": "89%",
"color": "#2563EB"
},
{
"label": "CLAIMS",
"metric": "Avg settle",
"value": "11 days",
"color": "#C2410C"
},
{
"label": "LEADS",
"metric": "From website",
"value": "14",
"color": "#047857"
}
],
"code": "PS-10",
"industry": "professional-services",
"slug": "insurance-brokers",
"company": "SecureLine Brokers",
"chartSvg": "<svg aria-label=\"Premiums per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"13\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"39\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"22\" x=\"88\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"22\" x=\"113\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"162\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"22\" x=\"187\" y=\"137\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"236\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"261\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"311\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"22\" x=\"336\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"57\" rx=\"3\" width=\"22\" x=\"385\" y=\"143\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"410\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"22\" x=\"459\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"484\" y=\"168\"></rect></svg>",
"donutSvg": null
},
{
"name": "Business Setup Services",
"tagline": "Company files, permits and fees.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Leads",
"count": "26"
},
{
"name": "Clients",
"count": null
},
{
"name": "Quotes",
"count": "9"
}
]
},
{
"label": "FILES",
"items": [
{
"name": "Company Files",
"count": "34"
},
{
"name": "Registration Steps",
"count": null
},
{
"name": "Permits",
"count": "12"
},
{
"name": "Documents",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Fees",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "PROFESSIONAL SERVICES",
"newButton": "+ New Lead",
"headline": "Every new company registered without delays.",
"sub": "Client files, registration steps, government approvals and fees.",
"kpis": [
{
"label": "Files",
"value": "34",
"note": "In progress"
},
{
"label": "Registered",
"value": "11",
"note": "This month"
},
{
"label": "Permits",
"value": "12",
"note": "Waiting approval"
},
{
"label": "Avg time",
"value": "18 days",
"note": "Per company"
},
{
"label": "Fees",
"value": "$24K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Files per month",
"legend": [
{
"name": "Opened",
"color": "#2563EB"
},
{
"name": "Completed",
"color": "#94A3B8"
}
],
"chartTip": "Today · 301",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Files by stage",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Name reservation",
"value": "6 files",
"pct": "30",
"color": "#2563EB"
},
{
"name": "Documents",
"value": "9 files",
"pct": "45",
"color": "#059669"
},
{
"name": "Registration",
"value": "12 files",
"pct": "60",
"color": "#F59E0B"
},
{
"name": "Permits",
"value": "7 files",
"pct": "35",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "DOCUMENTS",
"metric": "Missing",
"value": "8",
"color": "#2563EB"
},
{
"label": "RENEWALS",
"metric": "Licenses due",
"value": "14",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "PS-11",
"industry": "professional-services",
"slug": "business-setup-services",
"company": "StartRight Business Setup",
"chartSvg": "<svg aria-label=\"Files per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,137 L87,131 L173,122 L260,108 L347,116 L433,118 L520,108 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,154 87,154 173,146 260,127 347,137 433,131 520,125\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,137 87,131 173,122 260,108 347,116 433,118 520,108\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Software Companies",
"tagline": "Deals, subscriptions and support.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "64"
},
{
"name": "Demos",
"count": "18"
},
{
"name": "Deals",
"count": "22"
},
{
"name": "Partners",
"count": null
}
]
},
{
"label": "CUSTOMERS",
"items": [
{
"name": "Accounts",
"count": "420"
},
{
"name": "Subscriptions",
"count": null
},
{
"name": "Onboarding",
"count": "9"
},
{
"name": "Renewals",
"count": "31"
}
]
},
{
"label": "SUPPORT",
"items": [
{
"name": "Tickets",
"count": "46"
},
{
"name": "Knowledge Base",
"count": null
}
]
}
],
"label": "TECHNOLOGY",
"newButton": "+ New Lead",
"headline": "Grow recurring revenue and keep customers.",
"sub": "Pipeline, subscriptions, renewals, onboarding and support tickets.",
"kpis": [
{
"label": "MRR",
"value": "$84.2K",
"note": "+4.6% this month"
},
{
"label": "New deals",
"value": "22",
"note": "$46K ARR"
},
{
"label": "Churn",
"value": "1.8%",
"note": "Monthly"
},
{
"label": "Tickets",
"value": "46",
"note": "Open"
},
{
"label": "Renewals",
"value": "31",
"note": "Next 60 days"
}
],
"layout": "line",
"chartTitle": "MRR per month",
"legend": [
{
"name": "MRR",
"color": "#2563EB"
},
{
"name": "Last year",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Pipeline by stage",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Demo booked",
"value": "18 deals",
"pct": "55",
"color": "#2563EB"
},
{
"name": "Proposal",
"value": "12 deals",
"pct": "36",
"color": "#059669"
},
{
"name": "Negotiation",
"value": "7 deals",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "Won",
"value": "22 deals",
"pct": "66",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "ONBOARDING",
"metric": "In progress",
"value": "9",
"color": "#2563EB"
},
{
"label": "NPS",
"metric": "Score",
"value": "52",
"color": "#C2410C"
},
{
"label": "TRIALS",
"metric": "Active",
"value": "37",
"color": "#047857"
}
],
"code": "TE-01",
"industry": "technology",
"slug": "software-companies",
"company": "Nimbus Software",
"chartSvg": "<svg aria-label=\"MRR per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"13\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"22\" x=\"39\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"88\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"22\" x=\"113\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"162\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"22\" x=\"187\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"22\" x=\"236\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"22\" x=\"261\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"22\" x=\"311\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"336\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"385\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"22\" x=\"410\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"459\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"22\" x=\"484\" y=\"142\"></rect></svg>",
"donutSvg": null
},
{
"name": "IT Services & Support",
"tagline": "Tickets, SLAs and contracts.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SUPPORT",
"items": [
{
"name": "Tickets",
"count": "38"
},
{
"name": "SLAs",
"count": null
},
{
"name": "Remote Sessions",
"count": "12"
}
]
},
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "64"
},
{
"name": "Contracts",
"count": "48"
},
{
"name": "Assets",
"count": "1240"
}
]
},
{
"label": "TEAM",
"items": [
{
"name": "Engineers",
"count": null
},
{
"name": "Site Visits",
"count": "7"
},
{
"name": "Timesheets",
"count": null
}
]
}
],
"label": "TECHNOLOGY",
"newButton": "+ New Ticket",
"headline": "Every ticket fixed, every SLA met.",
"sub": "Support tickets, SLA times, managed clients, assets and contracts.",
"kpis": [
{
"label": "Tickets",
"value": "38",
"note": "Open"
},
{
"label": "SLA met",
"value": "95%",
"note": "This month"
},
{
"label": "First response",
"value": "18 min",
"note": "Average"
},
{
"label": "Site visits",
"value": "7",
"note": "Today"
},
{
"label": "Contracts",
"value": "$31K",
"note": "Monthly"
}
],
"layout": "bars",
"chartTitle": "Tickets per week",
"legend": [
{
"name": "Opened",
"color": "#2563EB"
},
{
"name": "Closed",
"color": "#94A3B8"
}
],
"chartTip": "Today · 462",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Tickets by type",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Network",
"value": "29%",
"pct": "29",
"color": "#2563EB"
},
{
"name": "Email and Microsoft 365",
"value": "26%",
"pct": "26",
"color": "#059669"
},
{
"name": "Hardware",
"value": "24%",
"pct": "24",
"color": "#F59E0B"
},
{
"name": "Security",
"value": "21%",
"pct": "21",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "ASSETS",
"metric": "Warranty expiring",
"value": "18",
"color": "#2563EB"
},
{
"label": "RENEWALS",
"metric": "Contracts due",
"value": "5",
"color": "#C2410C"
},
{
"label": "CSAT",
"metric": "Score",
"value": "4.8",
"color": "#047857"
}
],
"code": "TE-02",
"industry": "technology",
"slug": "it-services-support",
"company": "TechCare IT Services",
"chartSvg": "<svg aria-label=\"Tickets per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,110 L87,93 L173,87 L260,91 L347,87 L433,86 L520,65 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,135 87,124 173,104 260,116 347,99 433,110 520,78\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,110 87,93 173,87 260,91 347,87 433,86 520,65\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Web Design Agencies",
"tagline": "Projects, sprints and hosting.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "21"
},
{
"name": "Proposals",
"count": "8"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "PROJECTS",
"items": [
{
"name": "Projects",
"count": "12"
},
{
"name": "Tasks",
"count": "74"
},
{
"name": "Feedback Rounds",
"count": "5"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Hosting",
"count": "86"
},
{
"name": "Domains",
"count": null
},
{
"name": "Support Tickets",
"count": "9"
}
]
}
],
"label": "TECHNOLOGY",
"newButton": "+ New Lead",
"headline": "Launch sites on time and keep clients for years.",
"sub": "Leads, proposals, website projects, hosting renewals and support.",
"kpis": [
{
"label": "Projects",
"value": "12",
"note": "In progress"
},
{
"label": "Launches",
"value": "3",
"note": "This month"
},
{
"label": "Proposals",
"value": "8",
"note": "$38K value"
},
{
"label": "Hosting",
"value": "86",
"note": "Active sites"
},
{
"label": "Tickets",
"value": "9",
"note": "Open"
}
],
"layout": "bars",
"chartTitle": "Hours per week",
"legend": [
{
"name": "Billable",
"color": "#2563EB"
},
{
"name": "Internal",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Projects by stage",
"listCount": "4 today",
"rows": [
{
"initial": "D",
"avatarBg": "#F472B6",
"name": "Design",
"meta": "4 projects",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "D",
"avatarBg": "#60A5FA",
"name": "Development",
"meta": "5 projects",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "CA",
"avatarBg": "#34D399",
"name": "Content and QA",
"meta": "2 projects",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "L",
"avatarBg": "#FBBF24",
"name": "Launch",
"meta": "1 project",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "DOMAINS",
"metric": "Expiring",
"value": "7",
"color": "#2563EB"
},
{
"label": "UPTIME",
"metric": "All sites",
"value": "99.9%",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "TE-03",
"industry": "technology",
"slug": "web-design-agencies",
"company": "Craft Web Studio",
"chartSvg": "<svg aria-label=\"Hours per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"20\" x=\"12\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"20\" x=\"34\" y=\"141\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"77\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"99\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"20\" x=\"142\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"20\" x=\"164\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"103\" rx=\"3\" width=\"20\" x=\"207\" y=\"97\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"20\" x=\"229\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"272\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"294\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"337\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"359\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"112\" rx=\"3\" width=\"20\" x=\"402\" y=\"88\"></rect><rect fill=\"#CBD5E1\" height=\"83\" rx=\"3\" width=\"20\" x=\"424\" y=\"117\"></rect><rect fill=\"#2563EB\" height=\"114\" rx=\"3\" width=\"20\" x=\"467\" y=\"86\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"20\" x=\"489\" y=\"134\"></rect></svg>",
"donutSvg": null
},
{
"name": "Telecom Companies",
"tagline": "Subscribers, orders and network issues.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CUSTOMERS",
"items": [
{
"name": "Subscribers",
"count": "18400"
},
{
"name": "Leads",
"count": "142"
},
{
"name": "Orders",
"count": "64"
},
{
"name": "Churn Risk",
"count": "38"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Installations",
"count": "28"
},
{
"name": "Tickets",
"count": "96"
},
{
"name": "Network Incidents",
"count": "2"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Billing",
"count": null
},
{
"name": "Collections",
"count": null
}
]
}
],
"label": "TECHNOLOGY",
"newButton": "+ New Subscriber",
"headline": "More subscribers, fewer outages, faster installs.",
"sub": "Subscriber growth, installation orders, tickets, network incidents and billing.",
"kpis": [
{
"label": "Subscribers",
"value": "18,400",
"note": "+312 this month"
},
{
"label": "Installs",
"value": "28",
"note": "Today"
},
{
"label": "Tickets",
"value": "96",
"note": "Open"
},
{
"label": "Incidents",
"value": "2",
"note": "Active"
},
{
"label": "Revenue",
"value": "$612K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Subscribers per month",
"legend": [
{
"name": "New",
"color": "#2563EB"
},
{
"name": "Lost",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 259",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Plans",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Fiber home",
"value": "46%"
},
{
"color": "#059669",
"name": "Business",
"value": "24%"
},
{
"color": "#F59E0B",
"name": "Wireless",
"value": "18%"
},
{
"color": "#7C3AED",
"name": "Mobile data",
"value": "12%"
}
],
"progress": [],
"minis": [
{
"label": "NETWORK",
"metric": "Uptime",
"value": "99.7%",
"color": "#2563EB"
},
{
"label": "COLLECTIONS",
"metric": "Overdue",
"value": "$41K",
"color": "#C2410C"
},
{
"label": "NPS",
"metric": "Score",
"value": "38",
"color": "#047857"
}
],
"code": "TE-04",
"industry": "technology",
"slug": "telecom-companies",
"company": "LinkNet Telecom",
"chartSvg": "<svg aria-label=\"Subscribers per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,133 L104,131 L208,142 L312,141 L416,131 L520,120 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,148 104,150 208,160 312,167 416,150 520,152\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,133 104,131 208,142 312,141 416,131 520,120\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Plans breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"45.0 55.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"23.0 77.0\" stroke-dashoffset=\"-21.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"17.0 83.0\" stroke-dashoffset=\"-45.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"11.0 89.0\" stroke-dashoffset=\"-63.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "CCTV & Security Systems",
"tagline": "Surveys, installs and maintenance.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "28"
},
{
"name": "Site Surveys",
"count": "9"
},
{
"name": "Quotes",
"count": "14"
}
]
},
{
"label": "PROJECTS",
"items": [
{
"name": "Installations",
"count": "7"
},
{
"name": "Equipment",
"count": null
},
{
"name": "Technicians",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Maintenance Contracts",
"count": "112"
},
{
"name": "Service Calls",
"count": "8"
}
]
}
],
"label": "TECHNOLOGY",
"newButton": "+ New Lead",
"headline": "Every site secured, every camera online.",
"sub": "Site surveys, quotes, installations, AMC visits and service calls.",
"kpis": [
{
"label": "Quotes",
"value": "14",
"note": "$58K value"
},
{
"label": "Installs",
"value": "7",
"note": "This week"
},
{
"label": "Contracts",
"value": "112",
"note": "Annual maintenance"
},
{
"label": "Service calls",
"value": "8",
"note": "Open"
},
{
"label": "Cameras online",
"value": "98.6%",
"note": "Monitored sites"
}
],
"layout": "line",
"chartTitle": "Jobs per week",
"legend": [
{
"name": "Installs",
"color": "#2563EB"
},
{
"name": "Service",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Jobs by type",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "CCTV",
"value": "46%",
"pct": "46",
"color": "#2563EB"
},
{
"name": "Access control",
"value": "24%",
"pct": "24",
"color": "#059669"
},
{
"name": "Alarm systems",
"value": "18%",
"pct": "18",
"color": "#F59E0B"
},
{
"name": "Intercom",
"value": "12%",
"pct": "12",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "STOCK",
"metric": "Cameras in stock",
"value": "240",
"color": "#2563EB"
},
{
"label": "RENEWALS",
"metric": "Contracts due",
"value": "9",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "TE-05",
"industry": "technology",
"slug": "cctv-security-systems",
"company": "SecureVision Systems",
"chartSvg": "<svg aria-label=\"Jobs per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"22\" x=\"13\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"24\" rx=\"3\" width=\"22\" x=\"39\" y=\"176\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"88\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"22\" x=\"113\" y=\"164\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"22\" x=\"162\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"64\" rx=\"3\" width=\"22\" x=\"187\" y=\"136\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"236\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"261\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"311\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"336\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"22\" x=\"385\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"22\" x=\"410\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"459\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"22\" x=\"484\" y=\"150\"></rect></svg>",
"donutSvg": null
},
{
"name": "Computer & Networking Shops",
"tagline": "Sales, repairs and B2B orders.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "58"
},
{
"name": "Business Orders",
"count": "12"
},
{
"name": "Quotes",
"count": "16"
},
{
"name": "Customers",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Products",
"count": null
},
{
"name": "Stock Levels",
"count": "14"
},
{
"name": "Serial Numbers",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Repairs",
"count": "21"
},
{
"name": "Warranty",
"count": "5"
}
]
}
],
"label": "TECHNOLOGY",
"newButton": "+ New Sale",
"headline": "Sell, build and fix, all in one place.",
"sub": "Store sales, business orders, repairs, warranty and stock.",
"kpis": [
{
"label": "Sales today",
"value": "$8,460",
"note": "58 receipts"
},
{
"label": "Business orders",
"value": "12",
"note": "$34K value"
},
{
"label": "Repairs",
"value": "21",
"note": "In workshop"
},
{
"label": "Warranty",
"value": "5",
"note": "Claims"
},
{
"label": "Low stock",
"value": "14",
"note": "Items"
}
],
"layout": "bars",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Retail",
"color": "#2563EB"
},
{
"name": "Business",
"color": "#94A3B8"
}
],
"chartTip": "Today · 476",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sales by category",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Laptops",
"value": "$21K",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Networking",
"value": "$12K",
"pct": "52",
"color": "#059669"
},
{
"name": "Components",
"value": "$9K",
"pct": "38",
"color": "#F59E0B"
},
{
"name": "Accessories",
"value": "$6K",
"pct": "26",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "REPAIRS",
"metric": "Ready to collect",
"value": "8",
"color": "#2563EB"
},
{
"label": "QUOTES",
"metric": "Open",
"value": "16",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "TE-06",
"industry": "technology",
"slug": "computer-networking-shops",
"company": "ByteZone Computers",
"chartSvg": "<svg aria-label=\"Sales per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,116 L87,125 L173,106 L260,103 L347,87 L433,76 L520,61 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,144 87,158 173,125 260,118 347,112 433,110 520,76\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,116 87,125 173,106 260,103 347,87 433,76 520,61\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Banks",
"tagline": "Leads, accounts and relationship managers.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "186"
},
{
"name": "Opportunities",
"count": "64"
},
{
"name": "Campaigns",
"count": null
}
]
},
{
"label": "CLIENTS",
"items": [
{
"name": "Customers",
"count": null
},
{
"name": "Accounts",
"count": null
},
{
"name": "KYC Reviews",
"count": "42"
},
{
"name": "Cases",
"count": "28"
}
]
},
{
"label": "TEAM",
"items": [
{
"name": "Branches",
"count": null
},
{
"name": "Relationship Managers",
"count": null
}
]
}
],
"label": "FINANCE",
"newButton": "+ New Lead",
"headline": "Every lead followed, every client served.",
"sub": "Leads by product, account openings, RM portfolios, cases and KYC.",
"kpis": [
{
"label": "New accounts",
"value": "212",
"note": "This month"
},
{
"label": "Leads",
"value": "186",
"note": "Open"
},
{
"label": "Loan pipeline",
"value": "$4.6M",
"note": "64 opportunities"
},
{
"label": "KYC reviews",
"value": "42",
"note": "Due"
},
{
"label": "Cases",
"value": "28",
"note": "Open"
}
],
"layout": "bars",
"chartTitle": "Accounts per month",
"legend": [
{
"name": "Opened",
"color": "#2563EB"
},
{
"name": "Closed",
"color": "#94A3B8"
}
],
"chartTip": "Today · 539",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Pipeline by product",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Personal loans",
"value": "$1.8M",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Housing loans",
"value": "$1.4M",
"pct": "70",
"color": "#059669"
},
{
"name": "SME loans",
"value": "$0.9M",
"pct": "45",
"color": "#F59E0B"
},
{
"name": "Cards",
"value": "$0.5M",
"pct": "25",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "CASES",
"metric": "SLA met",
"value": "94%",
"color": "#2563EB"
},
{
"label": "BRANCHES",
"metric": "Top branch",
"value": "Hamra",
"color": "#C2410C"
},
{
"label": "NPS",
"metric": "Score",
"value": "46",
"color": "#047857"
}
],
"code": "FI-01",
"industry": "finance",
"slug": "banks",
"company": "Blue Coast Commercial Bank",
"chartSvg": "<svg aria-label=\"Accounts per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,106 L87,106 L173,91 L260,89 L347,86 L433,65 L520,44 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,124 87,124 173,106 260,110 347,110 433,80 520,70\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,106 87,106 173,91 260,89 347,86 433,65 520,44\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Payment Companies",
"tagline": "Merchants, terminals and volume.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "MERCHANTS",
"items": [
{
"name": "Leads",
"count": "48"
},
{
"name": "Onboarding",
"count": "17"
},
{
"name": "Merchants",
"count": "1240"
},
{
"name": "Risk Reviews",
"count": "6"
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Terminals",
"count": "2860"
},
{
"name": "Disputes",
"count": "11"
},
{
"name": "Tickets",
"count": "24"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Settlements",
"count": null
},
{
"name": "Fees",
"count": null
}
]
}
],
"label": "FINANCE",
"newButton": "+ New Lead",
"headline": "Onboard merchants fast, keep volume growing.",
"sub": "Merchant onboarding, terminals, transaction volume, disputes and support.",
"kpis": [
{
"label": "Volume",
"value": "$18.4M",
"note": "This month"
},
{
"label": "Merchants",
"value": "1,240",
"note": "+38 this month"
},
{
"label": "Onboarding",
"value": "17",
"note": "In progress"
},
{
"label": "Disputes",
"value": "11",
"note": "Open"
},
{
"label": "Approval rate",
"value": "96.8%",
"note": "Transactions"
}
],
"layout": "bars",
"chartTitle": "Volume per week",
"legend": [
{
"name": "Cards",
"color": "#2563EB"
},
{
"name": "Wallets",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Volume by sector",
"listCount": "4 today",
"rows": [
{
"initial": "R",
"avatarBg": "#F472B6",
"name": "Retail",
"meta": "34%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "R",
"avatarBg": "#60A5FA",
"name": "Restaurants",
"meta": "26%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "O",
"avatarBg": "#34D399",
"name": "Online",
"meta": "24%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "S",
"avatarBg": "#FBBF24",
"name": "Services",
"meta": "16%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "TERMINALS",
"metric": "Inactive",
"value": "48",
"color": "#2563EB"
},
{
"label": "SETTLEMENT",
"metric": "On time",
"value": "99.8%",
"color": "#C2410C"
},
{
"label": "RISK",
"metric": "Reviews",
"value": "6",
"color": "#047857"
}
],
"code": "FI-02",
"industry": "finance",
"slug": "payment-companies",
"company": "PayFlow Payments",
"chartSvg": "<svg aria-label=\"Volume per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"20\" x=\"12\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"26\" rx=\"3\" width=\"20\" x=\"34\" y=\"174\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"77\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"20\" x=\"99\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"142\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"31\" rx=\"3\" width=\"20\" x=\"164\" y=\"169\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"207\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"20\" x=\"229\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"272\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"20\" x=\"294\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"337\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"20\" x=\"359\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"402\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"424\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"20\" x=\"467\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"20\" x=\"489\" y=\"164\"></rect></svg>",
"donutSvg": null
},
{
"name": "Microfinance Institutions",
"tagline": "Loans, officers and repayments.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "BORROWERS",
"items": [
{
"name": "Applications",
"count": "64"
},
{
"name": "Borrowers",
"count": "3240"
},
{
"name": "Field Visits",
"count": "38"
}
]
},
{
"label": "LOANS",
"items": [
{
"name": "Loans",
"count": null
},
{
"name": "Disbursements",
"count": null
},
{
"name": "Repayments",
"count": null
},
{
"name": "Arrears",
"count": "46"
}
]
},
{
"label": "TEAM",
"items": [
{
"name": "Loan Officers",
"count": null
},
{
"name": "Branches",
"count": null
}
]
}
],
"label": "FINANCE",
"newButton": "+ New Application",
"headline": "Reach more borrowers, keep repayments on track.",
"sub": "Loan applications, field officers, disbursements, repayments and arrears.",
"kpis": [
{
"label": "Portfolio",
"value": "$2.4M",
"note": "3,240 borrowers"
},
{
"label": "Applications",
"value": "64",
"note": "This week"
},
{
"label": "Disbursed",
"value": "$186K",
"note": "This month"
},
{
"label": "Repayment",
"value": "97.2%",
"note": "On time"
},
{
"label": "Arrears",
"value": "46",
"note": "Loans"
}
],
"layout": "line",
"chartTitle": "Repayments per month",
"legend": [
{
"name": "Collected",
"color": "#2563EB"
},
{
"name": "Due",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 308",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Loans by purpose",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Small trade",
"value": "42%"
},
{
"color": "#059669",
"name": "Agriculture",
"value": "24%"
},
{
"color": "#F59E0B",
"name": "Services",
"value": "20%"
},
{
"color": "#7C3AED",
"name": "Home improvement",
"value": "14%"
}
],
"progress": [],
"minis": [
{
"label": "FIELD",
"metric": "Visits today",
"value": "38",
"color": "#2563EB"
},
{
"label": "WOMEN",
"metric": "Share of borrowers",
"value": "61%",
"color": "#C2410C"
},
{
"label": "PAR 30",
"metric": "Rate",
"value": "2.1%",
"color": "#047857"
}
],
"code": "FI-03",
"industry": "finance",
"slug": "microfinance-institutions",
"company": "Hope Microfinance",
"chartSvg": "<svg aria-label=\"Repayments per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,104 L104,112 L208,110 L312,95 L416,106 L520,106 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,127 104,141 208,129 312,110 416,129 520,118\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,104 104,112 208,110 312,95 416,106 520,106\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Loans by purpose breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"41.0 59.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"23.0 77.0\" stroke-dashoffset=\"-17.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"19.0 81.0\" stroke-dashoffset=\"-41.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"13.0 87.0\" stroke-dashoffset=\"-61.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Money Transfer & Exchange",
"tagline": "Transfers, rates and compliance.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CUSTOMERS",
"items": [
{
"name": "Customers",
"count": "8400"
},
{
"name": "KYC",
"count": "14"
},
{
"name": "Beneficiaries",
"count": null
}
]
},
{
"label": "TRANSACTIONS",
"items": [
{
"name": "Transfers",
"count": "412"
},
{
"name": "Exchange",
"count": "286"
},
{
"name": "Rates",
"count": null
},
{
"name": "Agents",
"count": null
}
]
},
{
"label": "COMPLIANCE",
"items": [
{
"name": "AML Alerts",
"count": "3"
},
{
"name": "Reports",
"count": null
}
]
}
],
"label": "FINANCE",
"newButton": "+ New Customer",
"headline": "Fast transfers, fair rates, clean compliance.",
"sub": "Transfers in and out, currency exchange, rates, KYC and branch cash.",
"kpis": [
{
"label": "Transfers today",
"value": "412",
"note": "+8% vs avg"
},
{
"label": "Exchange",
"value": "286",
"note": "Today"
},
{
"label": "Volume",
"value": "$1.2M",
"note": "Today"
},
{
"label": "AML alerts",
"value": "3",
"note": "To review"
},
{
"label": "KYC pending",
"value": "14",
"note": "Customers"
}
],
"layout": "line",
"chartTitle": "Transfers per day",
"legend": [
{
"name": "Received",
"color": "#2563EB"
},
{
"name": "Sent",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Transfers by country",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Gulf",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "Europe",
"value": "26%",
"pct": "26",
"color": "#059669"
},
{
"name": "Africa",
"value": "21%",
"pct": "21",
"color": "#F59E0B"
},
{
"name": "Americas",
"value": "15%",
"pct": "15",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "CASH",
"metric": "Branch float",
"value": "OK",
"color": "#2563EB"
},
{
"label": "RATES",
"metric": "Updated",
"value": "09:00",
"color": "#C2410C"
},
{
"label": "BRANCHES",
"metric": "Open today",
"value": "12",
"color": "#047857"
}
],
"code": "FI-04",
"industry": "finance",
"slug": "money-transfer-exchange",
"company": "QuickSend Exchange",
"chartSvg": "<svg aria-label=\"Transfers per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"22\" x=\"13\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"22\" x=\"39\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"88\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"113\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"162\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"22\" x=\"187\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"22\" x=\"236\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"22\" x=\"261\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"311\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"336\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"22\" x=\"385\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"22\" x=\"410\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"459\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"22\" x=\"484\" y=\"151\"></rect></svg>",
"donutSvg": null
},
{
"name": "Investment Firms",
"tagline": "Clients, portfolios and pipeline.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "286"
},
{
"name": "Prospects",
"count": "34"
},
{
"name": "Meetings",
"count": "18"
},
{
"name": "Onboarding",
"count": "5"
}
]
},
{
"label": "PORTFOLIOS",
"items": [
{
"name": "Portfolios",
"count": null
},
{
"name": "AUM",
"count": null
},
{
"name": "Reports",
"count": "12"
},
{
"name": "Rebalancing",
"count": null
}
]
},
{
"label": "COMPLIANCE",
"items": [
{
"name": "KYC",
"count": null
},
{
"name": "Suitability",
"count": null
}
]
}
],
"label": "FINANCE",
"newButton": "+ New Client",
"headline": "Grow assets and keep every client informed.",
"sub": "Client relationships, portfolios, AUM, meetings, reports and compliance.",
"kpis": [
{
"label": "AUM",
"value": "$412M",
"note": "+2.1% this month"
},
{
"label": "Net inflows",
"value": "$6.8M",
"note": "This month"
},
{
"label": "Meetings",
"value": "18",
"note": "This week"
},
{
"label": "Prospects",
"value": "34",
"note": "In pipeline"
},
{
"label": "Reports",
"value": "12",
"note": "Due"
}
],
"layout": "bars",
"chartTitle": "AUM per month",
"legend": [
{
"name": "AUM",
"color": "#2563EB"
},
{
"name": "Benchmark",
"color": "#94A3B8"
}
],
"chartTip": "Today · 406",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Assets by class",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Equities",
"value": "44%",
"pct": "44",
"color": "#2563EB"
},
{
"name": "Fixed income",
"value": "31%",
"pct": "31",
"color": "#059669"
},
{
"name": "Alternatives",
"value": "15%",
"pct": "15",
"color": "#F59E0B"
},
{
"name": "Cash",
"value": "10%",
"pct": "10",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "REVIEWS",
"metric": "Annual due",
"value": "22",
"color": "#2563EB"
},
{
"label": "KYC",
"metric": "Refresh due",
"value": "9",
"color": "#C2410C"
},
{
"label": "CLIENT",
"metric": "Satisfaction",
"value": "4.8",
"color": "#047857"
}
],
"code": "FI-05",
"industry": "finance",
"slug": "investment-firms",
"company": "Summit Capital",
"chartSvg": "<svg aria-label=\"AUM per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,127 L87,110 L173,110 L260,99 L347,82 L433,70 L520,80 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,160 87,125 173,127 260,125 347,112 433,103 520,91\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,127 87,110 173,110 260,99 347,82 433,70 520,80\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Insurance Companies",
"tagline": "Policies, claims and agents.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Quotes",
"count": "124"
},
{
"name": "Policies",
"count": "24600"
},
{
"name": "Renewals",
"count": "640"
},
{
"name": "Agents and Brokers",
"count": null
}
]
},
{
"label": "CLAIMS",
"items": [
{
"name": "Claims",
"count": "186"
},
{
"name": "Surveyors",
"count": null
},
{
"name": "Approvals",
"count": "24"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Premiums",
"count": null
},
{
"name": "Collections",
"count": null
}
]
}
],
"label": "FINANCE",
"newButton": "+ New Quote",
"headline": "Write more policies, settle claims faster.",
"sub": "Quotes, policies, renewals, claims, agents and broker production.",
"kpis": [
{
"label": "Premiums",
"value": "$3.8M",
"note": "This month"
},
{
"label": "New policies",
"value": "1,240",
"note": "This month"
},
{
"label": "Claims",
"value": "186",
"note": "Open"
},
{
"label": "Avg settle",
"value": "9 days",
"note": "This month"
},
{
"label": "Renewal rate",
"value": "88%",
"note": "Last quarter"
}
],
"layout": "bars",
"chartTitle": "Premiums per month",
"legend": [
{
"name": "New",
"color": "#2563EB"
},
{
"name": "Renewals",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Premiums by line",
"listCount": "4 today",
"rows": [
{
"initial": "M",
"avatarBg": "#F472B6",
"name": "Motor",
"meta": "36%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "M",
"avatarBg": "#60A5FA",
"name": "Medical",
"meta": "34%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "P",
"avatarBg": "#34D399",
"name": "Property",
"meta": "18%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "L",
"avatarBg": "#FBBF24",
"name": "Life",
"meta": "12%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "APPROVALS",
"metric": "Waiting",
"value": "24",
"color": "#2563EB"
},
{
"label": "LOSS RATIO",
"metric": "This year",
"value": "61%",
"color": "#C2410C"
},
{
"label": "BROKERS",
"metric": "Active",
"value": "84",
"color": "#047857"
}
],
"code": "FI-06",
"industry": "finance",
"slug": "insurance-companies",
"company": "Shield Insurance",
"chartSvg": "<svg aria-label=\"Premiums per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"12\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"33\" rx=\"3\" width=\"20\" x=\"34\" y=\"167\"></rect><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"77\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"20\" x=\"99\" y=\"144\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"142\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"60\" rx=\"3\" width=\"20\" x=\"164\" y=\"140\"></rect><rect fill=\"#2563EB\" height=\"116\" rx=\"3\" width=\"20\" x=\"207\" y=\"84\"></rect><rect fill=\"#CBD5E1\" height=\"77\" rx=\"3\" width=\"20\" x=\"229\" y=\"123\"></rect><rect fill=\"#2563EB\" height=\"104\" rx=\"3\" width=\"20\" x=\"272\" y=\"96\"></rect><rect fill=\"#CBD5E1\" height=\"75\" rx=\"3\" width=\"20\" x=\"294\" y=\"125\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"20\" x=\"337\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"359\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"120\" rx=\"3\" width=\"20\" x=\"402\" y=\"80\"></rect><rect fill=\"#CBD5E1\" height=\"85\" rx=\"3\" width=\"20\" x=\"424\" y=\"115\"></rect><rect fill=\"#2563EB\" height=\"129\" rx=\"3\" width=\"20\" x=\"467\" y=\"71\"></rect><rect fill=\"#CBD5E1\" height=\"68\" rx=\"3\" width=\"20\" x=\"489\" y=\"132\"></rect></svg>",
"donutSvg": null
},
{
"name": "Schools",
"tagline": "Admissions, students and fees.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "ADMISSIONS",
"items": [
{
"name": "Inquiries",
"count": "42"
},
{
"name": "Applicants",
"count": "96"
},
{
"name": "Interviews",
"count": "11"
},
{
"name": "Offers",
"count": null
}
]
},
{
"label": "ACADEMICS",
"items": [
{
"name": "Students",
"count": null
},
{
"name": "Classes",
"count": null
},
{
"name": "Teachers",
"count": null
},
{
"name": "Attendance",
"count": null
},
{
"name": "Grades",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Tuition Fees",
"count": "14"
},
{
"name": "Scholarships",
"count": null
}
]
}
],
"label": "EDUCATION",
"newButton": "+ New Inquiry",
"headline": "Keep strong applicants moving forward.",
"sub": "Admissions, enrollment, attendance, grades, fees and parent messages.",
"kpis": [
{
"label": "Students",
"value": "1,240",
"note": "K to Grade 12"
},
{
"label": "Applicants",
"value": "96",
"note": "Fall intake"
},
{
"label": "Attendance",
"value": "95.6%",
"note": "This week"
},
{
"label": "Fees due",
"value": "$186K",
"note": "14 families late"
},
{
"label": "Offers",
"value": "9",
"note": "Sent this week"
}
],
"layout": "bars",
"chartTitle": "Applications per week",
"legend": [
{
"name": "Applied",
"color": "#2563EB"
},
{
"name": "Admitted",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Applicant pipeline",
"listCount": "4 today",
"rows": [
{
"initial": "N",
"avatarBg": "#F472B6",
"name": "New",
"meta": "34 applicants",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "IR",
"avatarBg": "#60A5FA",
"name": "In review",
"meta": "18 applicants",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "I",
"avatarBg": "#34D399",
"name": "Interview",
"meta": "11 applicants",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "A",
"avatarBg": "#FBBF24",
"name": "Admitted",
"meta": "9 applicants",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "PARENTS",
"metric": "Messages today",
"value": "128",
"color": "#2563EB"
},
{
"label": "BUS",
"metric": "Routes running",
"value": "14",
"color": "#C2410C"
},
{
"label": "EVENTS",
"metric": "Open day RSVPs",
"value": "86",
"color": "#047857"
}
],
"code": "ED-01",
"industry": "education",
"slug": "schools",
"company": "Cedar International School",
"chartSvg": "<svg aria-label=\"Applications per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"20\" x=\"12\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"20\" x=\"34\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"77\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"20\" x=\"99\" y=\"171\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"20\" x=\"142\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"28\" rx=\"3\" width=\"20\" x=\"164\" y=\"172\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"207\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"229\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"20\" x=\"272\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"20\" x=\"294\" y=\"141\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"20\" x=\"337\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"77\" rx=\"3\" width=\"20\" x=\"359\" y=\"123\"></rect><rect fill=\"#2563EB\" height=\"127\" rx=\"3\" width=\"20\" x=\"402\" y=\"73\"></rect><rect fill=\"#CBD5E1\" height=\"74\" rx=\"3\" width=\"20\" x=\"424\" y=\"126\"></rect><rect fill=\"#2563EB\" height=\"148\" rx=\"3\" width=\"20\" x=\"467\" y=\"52\"></rect><rect fill=\"#CBD5E1\" height=\"98\" rx=\"3\" width=\"20\" x=\"489\" y=\"102\"></rect></svg>",
"donutSvg": null
},
{
"name": "Universities",
"tagline": "Recruitment, enrollment and alumni.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "RECRUITMENT",
"items": [
{
"name": "Prospects",
"count": "2140"
},
{
"name": "Applications",
"count": "486"
},
{
"name": "Events",
"count": null
},
{
"name": "Scholarships",
"count": "38"
}
]
},
{
"label": "STUDENTS",
"items": [
{
"name": "Students",
"count": null
},
{
"name": "Enrollment",
"count": null
},
{
"name": "Advising",
"count": "24"
},
{
"name": "Cases",
"count": null
}
]
},
{
"label": "ALUMNI",
"items": [
{
"name": "Alumni",
"count": null
},
{
"name": "Donations",
"count": null
}
]
}
],
"label": "EDUCATION",
"newButton": "+ New Prospect",
"headline": "Recruit, enroll and support every student.",
"sub": "Prospects, applications, enrollment by faculty, advising and alumni.",
"kpis": [
{
"label": "Applications",
"value": "486",
"note": "Spring term"
},
{
"label": "Admitted",
"value": "312",
"note": "64% rate"
},
{
"label": "Enrolled",
"value": "228",
"note": "Confirmed"
},
{
"label": "Scholarships",
"value": "38",
"note": "Under review"
},
{
"label": "Advising",
"value": "24",
"note": "Open cases"
}
],
"layout": "line",
"chartTitle": "Applications per week",
"legend": [
{
"name": "Applied",
"color": "#2563EB"
},
{
"name": "Admitted",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 329",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Applications by faculty",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Business",
"value": "128 applications"
},
{
"color": "#059669",
"name": "Engineering",
"value": "114 applications"
},
{
"color": "#F59E0B",
"name": "Health sciences",
"value": "96 applications"
},
{
"color": "#7C3AED",
"name": "Arts",
"value": "62 applications"
}
],
"progress": [],
"minis": [
{
"label": "EVENTS",
"metric": "Open days",
"value": "3",
"color": "#2563EB"
},
{
"label": "ALUMNI",
"metric": "Donations this month",
"value": "$24K",
"color": "#C2410C"
},
{
"label": "HOUSING",
"metric": "Beds left",
"value": "46",
"color": "#047857"
}
],
"code": "ED-02",
"industry": "education",
"slug": "universities",
"company": "Mediterranean University",
"chartSvg": "<svg aria-label=\"Applications per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,139 L104,125 L208,114 L312,93 L416,91 L520,101 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,167 104,137 208,133 312,104 416,122 520,125\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,139 104,125 208,114 312,93 416,91 520,101\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Applications by faculty breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"30.9 69.1\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"27.4 72.6\" stroke-dashoffset=\"-6.9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"23.1 76.9\" stroke-dashoffset=\"-35.3\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"14.6 85.4\" stroke-dashoffset=\"-59.4\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Nurseries & Daycare",
"tagline": "Children, attendance and parents.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "FAMILIES",
"items": [
{
"name": "Inquiries",
"count": "14"
},
{
"name": "Children",
"count": "86"
},
{
"name": "Parents",
"count": null
},
{
"name": "Waiting List",
"count": "9"
}
]
},
{
"label": "DAILY",
"items": [
{
"name": "Attendance",
"count": null
},
{
"name": "Daily Reports",
"count": null
},
{
"name": "Meals",
"count": null
},
{
"name": "Staff",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Monthly Fees",
"count": "6"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "EDUCATION",
"newButton": "+ New Inquiry",
"headline": "Happy kids, informed parents, full classes.",
"sub": "Enrollment, daily attendance, parent updates, meals and fees.",
"kpis": [
{
"label": "Children",
"value": "86",
"note": "Enrolled"
},
{
"label": "Present today",
"value": "79",
"note": "92%"
},
{
"label": "Waiting list",
"value": "9",
"note": "Children"
},
{
"label": "Fees due",
"value": "6",
"note": "Families"
},
{
"label": "Parent updates",
"value": "82",
"note": "Sent today"
}
],
"layout": "line",
"chartTitle": "Attendance per day",
"legend": [
{
"name": "Present",
"color": "#2563EB"
},
{
"name": "Absent",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Classes",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Babies",
"value": "14 of 16",
"pct": "88",
"color": "#2563EB"
},
{
"name": "Toddlers",
"value": "24 of 26",
"pct": "92",
"color": "#059669"
},
{
"name": "Pre-K 1",
"value": "26 of 30",
"pct": "86",
"color": "#F59E0B"
},
{
"name": "Pre-K 2",
"value": "22 of 28",
"pct": "78",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "TOURS",
"metric": "Booked this week",
"value": "6",
"color": "#2563EB"
},
{
"label": "STAFF",
"metric": "Ratio today",
"value": "1:6",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Parent rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "ED-03",
"industry": "education",
"slug": "nurseries-daycare",
"company": "Little Stars Nursery",
"chartSvg": "<svg aria-label=\"Attendance per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"13\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"22\" x=\"39\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"22\" x=\"88\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"22\" x=\"113\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"162\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"22\" x=\"187\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"236\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"60\" rx=\"3\" width=\"22\" x=\"261\" y=\"140\"></rect><rect fill=\"#2563EB\" height=\"104\" rx=\"3\" width=\"22\" x=\"311\" y=\"96\"></rect><rect fill=\"#CBD5E1\" height=\"74\" rx=\"3\" width=\"22\" x=\"336\" y=\"126\"></rect><rect fill=\"#2563EB\" height=\"108\" rx=\"3\" width=\"22\" x=\"385\" y=\"92\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"22\" x=\"410\" y=\"139\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"22\" x=\"459\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"22\" x=\"484\" y=\"138\"></rect></svg>",
"donutSvg": null
},
{
"name": "Training Centers",
"tagline": "Courses, trainees and certificates.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "58"
},
{
"name": "Corporate Clients",
"count": "24"
},
{
"name": "Quotes",
"count": "7"
}
]
},
{
"label": "COURSES",
"items": [
{
"name": "Courses",
"count": null
},
{
"name": "Sessions",
"count": "18"
},
{
"name": "Trainers",
"count": null
},
{
"name": "Enrollments",
"count": "146"
}
]
},
{
"label": "RESULTS",
"items": [
{
"name": "Attendance",
"count": null
},
{
"name": "Certificates",
"count": "42"
},
{
"name": "Feedback",
"count": null
}
]
}
],
"label": "EDUCATION",
"newButton": "+ New Lead",
"headline": "Full classes, finished courses, happy trainees.",
"sub": "Course schedule, enrollments, corporate clients, attendance and certificates.",
"kpis": [
{
"label": "Enrollments",
"value": "146",
"note": "This month"
},
{
"label": "Sessions",
"value": "18",
"note": "This week"
},
{
"label": "Corporate",
"value": "24",
"note": "Clients"
},
{
"label": "Certificates",
"value": "42",
"note": "Issued"
},
{
"label": "Revenue",
"value": "$38K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Enrollments per month",
"legend": [
{
"name": "Individual",
"color": "#2563EB"
},
{
"name": "Corporate",
"color": "#94A3B8"
}
],
"chartTip": "Today · 308",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Top courses",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Project management",
"value": "38 trainees",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Excel and data",
"value": "32 trainees",
"pct": "76",
"color": "#059669"
},
{
"name": "Digital marketing",
"value": "26 trainees",
"pct": "62",
"color": "#F59E0B"
},
{
"name": "HR essentials",
"value": "18 trainees",
"pct": "43",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "FEEDBACK",
"metric": "Avg score",
"value": "4.7",
"color": "#2563EB"
},
{
"label": "QUOTES",
"metric": "Corporate open",
"value": "7",
"color": "#C2410C"
},
{
"label": "CLASSROOMS",
"metric": "Booked",
"value": "86%",
"color": "#047857"
}
],
"code": "ED-04",
"industry": "education",
"slug": "training-centers",
"company": "SkillUp Training Center",
"chartSvg": "<svg aria-label=\"Enrollments per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,137 L87,146 L173,133 L260,133 L347,122 L433,127 L520,106 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,158 87,177 173,154 260,158 347,150 433,150 520,139\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,137 87,146 173,133 260,133 347,122 433,127 520,106\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Language Institutes",
"tagline": "Levels, classes and placement tests.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "STUDENTS",
"items": [
{
"name": "Leads",
"count": "36"
},
{
"name": "Placement Tests",
"count": "12"
},
{
"name": "Students",
"count": "420"
},
{
"name": "Renewals",
"count": "38"
}
]
},
{
"label": "CLASSES",
"items": [
{
"name": "Classes",
"count": null
},
{
"name": "Levels",
"count": null
},
{
"name": "Teachers",
"count": null
},
{
"name": "Attendance",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "EDUCATION",
"newButton": "+ New Lead",
"headline": "Right level, full class, steady progress.",
"sub": "Placement tests, class levels, attendance, progress and renewals.",
"kpis": [
{
"label": "Students",
"value": "420",
"note": "Active"
},
{
"label": "Placement tests",
"value": "12",
"note": "This week"
},
{
"label": "Class fill",
"value": "84%",
"note": "Average"
},
{
"label": "Renewals",
"value": "38",
"note": "This month"
},
{
"label": "Revenue",
"value": "$31K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Students per term",
"legend": [
{
"name": "New",
"color": "#2563EB"
},
{
"name": "Renewed",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Students by language",
"listCount": "4 today",
"rows": [
{
"initial": "E",
"avatarBg": "#F472B6",
"name": "English",
"meta": "46%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "F",
"avatarBg": "#60A5FA",
"name": "French",
"meta": "24%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "G",
"avatarBg": "#34D399",
"name": "German",
"meta": "16%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "AF",
"avatarBg": "#FBBF24",
"name": "Arabic for foreigners",
"meta": "14%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "ONLINE",
"metric": "Classes live",
"value": "11",
"color": "#2563EB"
},
{
"label": "EXAMS",
"metric": "IELTS candidates",
"value": "18",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Student rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "ED-05",
"industry": "education",
"slug": "language-institutes",
"company": "Lingo Language Institute",
"chartSvg": "<svg aria-label=\"Students per term bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"20\" x=\"12\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"20\" x=\"34\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"20\" x=\"77\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"99\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"142\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"164\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"207\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"229\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"272\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"20\" x=\"294\" y=\"137\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"337\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"20\" x=\"359\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"402\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"20\" x=\"424\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"108\" rx=\"3\" width=\"20\" x=\"467\" y=\"92\"></rect><rect fill=\"#CBD5E1\" height=\"70\" rx=\"3\" width=\"20\" x=\"489\" y=\"130\"></rect></svg>",
"donutSvg": null
},
{
"name": "Tutoring Centers",
"tagline": "Students, tutors and sessions.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "STUDENTS",
"items": [
{
"name": "Students",
"count": "186"
},
{
"name": "Parents",
"count": null
},
{
"name": "Sessions",
"count": "124"
},
{
"name": "Progress Reports",
"count": "16"
}
]
},
{
"label": "TUTORS",
"items": [
{
"name": "Tutors",
"count": null
},
{
"name": "Subjects",
"count": null
},
{
"name": "Availability",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Packages",
"count": null
},
{
"name": "Payments",
"count": null
}
]
}
],
"label": "EDUCATION",
"newButton": "+ New Student",
"headline": "Better grades, booked tutors, happy parents.",
"sub": "Session bookings, tutor schedules, student progress and parent updates.",
"kpis": [
{
"label": "Sessions",
"value": "124",
"note": "This week"
},
{
"label": "Students",
"value": "186",
"note": "Active"
},
{
"label": "Tutors",
"value": "22",
"note": "Available today"
},
{
"label": "Grade gain",
"value": "+14%",
"note": "Average"
},
{
"label": "Packages",
"value": "27",
"note": "Ending soon"
}
],
"layout": "line",
"chartTitle": "Sessions per week",
"legend": [
{
"name": "In center",
"color": "#2563EB"
},
{
"name": "Online",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 322",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Sessions by subject",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Math",
"value": "34%"
},
{
"color": "#059669",
"name": "Sciences",
"value": "26%"
},
{
"color": "#F59E0B",
"name": "English",
"value": "22%"
},
{
"color": "#7C3AED",
"name": "French",
"value": "18%"
}
],
"progress": [],
"minis": [
{
"label": "REPORTS",
"metric": "To send parents",
"value": "16",
"color": "#2563EB"
},
{
"label": "EXAMS",
"metric": "Official exams prep",
"value": "48",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Parent rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "ED-06",
"industry": "education",
"slug": "tutoring-centers",
"company": "BrightMinds Tutoring",
"chartSvg": "<svg aria-label=\"Sessions per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,110 L104,93 L208,87 L312,89 L416,97 L520,103 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,133 104,110 208,110 312,110 416,125 520,114\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,110 104,93 208,87 312,89 416,97 520,103\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Sessions by subject breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"33.0 67.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"25.0 75.0\" stroke-dashoffset=\"-9.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.0 79.0\" stroke-dashoffset=\"-35.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"17.0 83.0\" stroke-dashoffset=\"-57.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Driving Schools",
"tagline": "Lessons, instructors and test dates.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "STUDENTS",
"items": [
{
"name": "Students",
"count": "164"
},
{
"name": "Lessons",
"count": "96"
},
{
"name": "Theory Classes",
"count": null
},
{
"name": "Tests",
"count": "14"
}
]
},
{
"label": "SCHOOL",
"items": [
{
"name": "Instructors",
"count": null
},
{
"name": "Cars",
"count": null
},
{
"name": "Routes",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Packages",
"count": null
},
{
"name": "Payments",
"count": null
}
]
}
],
"label": "EDUCATION",
"newButton": "+ New Student",
"headline": "From first lesson to driving license.",
"sub": "Lesson bookings, instructor schedules, cars, theory and test dates.",
"kpis": [
{
"label": "Lessons",
"value": "96",
"note": "This week"
},
{
"label": "Students",
"value": "164",
"note": "Active"
},
{
"label": "Tests",
"value": "14",
"note": "This month"
},
{
"label": "Pass rate",
"value": "86%",
"note": "First attempt"
},
{
"label": "Cars",
"value": "8",
"note": "On the road"
}
],
"layout": "line",
"chartTitle": "Lessons per week",
"legend": [
{
"name": "Booked",
"color": "#2563EB"
},
{
"name": "Completed",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Instructors this week",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Georges",
"value": "Manual · 24 lessons",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Nadia",
"value": "Automatic · 21 lessons",
"pct": "80",
"color": "#059669"
},
{
"name": "Samer",
"value": "Manual · 18 lessons",
"pct": "68",
"color": "#F59E0B"
},
{
"name": "Joelle",
"value": "Automatic · 15 lessons",
"pct": "56",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "CARS",
"metric": "Service due",
"value": "1",
"color": "#2563EB"
},
{
"label": "THEORY",
"metric": "Next class",
"value": "Sat",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Student rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "ED-07",
"industry": "education",
"slug": "driving-schools",
"company": "RoadReady Driving School",
"chartSvg": "<svg aria-label=\"Lessons per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"13\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"22\" x=\"39\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"51\" rx=\"3\" width=\"22\" x=\"88\" y=\"149\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"113\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"22\" x=\"162\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"25\" rx=\"3\" width=\"22\" x=\"187\" y=\"175\"></rect><rect fill=\"#2563EB\" height=\"57\" rx=\"3\" width=\"22\" x=\"236\" y=\"143\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"22\" x=\"261\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"311\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"336\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"22\" x=\"385\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"22\" x=\"410\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"459\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"36\" rx=\"3\" width=\"22\" x=\"484\" y=\"164\"></rect></svg>",
"donutSvg": null
},
{
"name": "Music & Art Schools",
"tagline": "Lessons, recitals and students.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "STUDENTS",
"items": [
{
"name": "Students",
"count": "238"
},
{
"name": "Lessons",
"count": "186"
},
{
"name": "Trial Lessons",
"count": "9"
}
]
},
{
"label": "SCHOOL",
"items": [
{
"name": "Teachers",
"count": null
},
{
"name": "Rooms",
"count": null
},
{
"name": "Instruments",
"count": null
},
{
"name": "Recitals",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Monthly Fees",
"count": "12"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "EDUCATION",
"newButton": "+ New Student",
"headline": "Every lesson booked, every recital ready.",
"sub": "Private and group lessons, teacher schedules, recitals and fees.",
"kpis": [
{
"label": "Lessons",
"value": "186",
"note": "This week"
},
{
"label": "Students",
"value": "238",
"note": "Active"
},
{
"label": "Trials",
"value": "9",
"note": "Booked"
},
{
"label": "Fees due",
"value": "12",
"note": "Families"
},
{
"label": "Recital",
"value": "Dec 21",
"note": "42 performers"
}
],
"layout": "bars",
"chartTitle": "Lessons per week",
"legend": [
{
"name": "Private",
"color": "#2563EB"
},
{
"name": "Group",
"color": "#94A3B8"
}
],
"chartTip": "Today · 364",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Students by program",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Piano",
"value": "32%",
"pct": "32",
"color": "#2563EB"
},
{
"name": "Guitar",
"value": "24%",
"pct": "24",
"color": "#059669"
},
{
"name": "Painting and drawing",
"value": "26%",
"pct": "26",
"color": "#F59E0B"
},
{
"name": "Violin",
"value": "18%",
"pct": "18",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "ROOMS",
"metric": "Usage",
"value": "82%",
"color": "#2563EB"
},
{
"label": "INSTRUMENTS",
"metric": "Rented",
"value": "14",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Parent rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "ED-08",
"industry": "education",
"slug": "music-art-schools",
"company": "Harmony Arts Academy",
"chartSvg": "<svg aria-label=\"Lessons per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,124 L87,116 L173,127 L260,112 L347,108 L433,110 L520,91 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,152 87,150 173,162 260,124 347,142 433,124 520,116\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,124 87,116 173,127 260,112 347,108 433,110 520,91\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Online Course Creators",
"tagline": "Students, sales and completion.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "640"
},
{
"name": "Sales",
"count": "86"
},
{
"name": "Funnels",
"count": null
},
{
"name": "Coupons",
"count": null
}
]
},
{
"label": "COURSES",
"items": [
{
"name": "Courses",
"count": null
},
{
"name": "Students",
"count": "2140"
},
{
"name": "Lessons",
"count": null
},
{
"name": "Live Sessions",
"count": "3"
}
]
},
{
"label": "COMMUNITY",
"items": [
{
"name": "Questions",
"count": "24"
},
{
"name": "Reviews",
"count": null
}
]
}
],
"label": "EDUCATION",
"newButton": "+ New Lead",
"headline": "Sell more courses, help students finish.",
"sub": "Course sales, students, completion rates, live sessions and email funnels.",
"kpis": [
{
"label": "Sales",
"value": "86",
"note": "This month"
},
{
"label": "Revenue",
"value": "$11.4K",
"note": "This month"
},
{
"label": "Students",
"value": "2,140",
"note": "Total"
},
{
"label": "Completion",
"value": "58%",
"note": "Average"
},
{
"label": "Questions",
"value": "24",
"note": "Unanswered"
}
],
"layout": "bars",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Course",
"color": "#2563EB"
},
{
"name": "Bundles",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Sales by course",
"listCount": "4 today",
"rows": [
{
"initial": "SM",
"avatarBg": "#F472B6",
"name": "Social media mastery",
"meta": "38 sales",
"status": "High",
"statusFg": "#B91C1C",
"statusBg": "#FEE2E2"
},
{
"initial": "CF",
"avatarBg": "#60A5FA",
"name": "Canva for business",
"meta": "24 sales",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "PB",
"avatarBg": "#34D399",
"name": "Personal branding",
"meta": "16 sales",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "FS",
"avatarBg": "#FBBF24",
"name": "Freelance starter",
"meta": "8 sales",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "EMAILS",
"metric": "Open rate",
"value": "41%",
"color": "#2563EB"
},
{
"label": "LIVE",
"metric": "Next session",
"value": "Thu",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Course rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "ED-09",
"industry": "education",
"slug": "online-course-creators",
"company": "Masterclass by Rima",
"chartSvg": "<svg aria-label=\"Sales per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"12\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"20\" x=\"34\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"77\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"99\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"20\" x=\"142\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"20\" x=\"164\" y=\"144\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"207\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"20\" x=\"229\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"20\" x=\"272\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"20\" x=\"294\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"20\" x=\"337\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"64\" rx=\"3\" width=\"20\" x=\"359\" y=\"136\"></rect><rect fill=\"#2563EB\" height=\"116\" rx=\"3\" width=\"20\" x=\"402\" y=\"84\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"20\" x=\"424\" y=\"141\"></rect><rect fill=\"#2563EB\" height=\"127\" rx=\"3\" width=\"20\" x=\"467\" y=\"73\"></rect><rect fill=\"#CBD5E1\" height=\"82\" rx=\"3\" width=\"20\" x=\"489\" y=\"118\"></rect></svg>",
"donutSvg": null
},
{
"name": "Travel Agencies",
"tagline": "Bookings, visas and payments.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Inquiries",
"count": "31"
},
{
"name": "Bookings",
"count": "186"
},
{
"name": "Travelers",
"count": null
},
{
"name": "Packages",
"count": null
},
{
"name": "Quotes",
"count": null
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Itineraries",
"count": null
},
{
"name": "Flights",
"count": "23"
},
{
"name": "Hotels",
"count": null
},
{
"name": "Visas",
"count": "9"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Suppliers",
"count": null
}
]
}
],
"label": "TRAVEL",
"newButton": "+ New Inquiry",
"headline": "Fill every seat and keep every traveler happy.",
"sub": "Bookings, departures, visas and payments for every trip in one view.",
"kpis": [
{
"label": "Bookings",
"value": "186",
"note": "This month"
},
{
"label": "Departures",
"value": "23",
"note": "Next 7 days"
},
{
"label": "Revenue",
"value": "$214K",
"note": "+11% vs last month"
},
{
"label": "Avg trip",
"value": "$1,153",
"note": "Per traveler"
},
{
"label": "Visa files",
"value": "9",
"note": "Pending"
}
],
"layout": "line",
"chartTitle": "Bookings per week",
"legend": [
{
"name": "Packages",
"color": "#2563EB"
},
{
"name": "Flights only",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 301",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Top destinations",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Istanbul",
"value": "42 travelers"
},
{
"color": "#059669",
"name": "Dubai",
"value": "35 travelers"
},
{
"color": "#F59E0B",
"name": "Paris",
"value": "21 travelers"
},
{
"color": "#7C3AED",
"name": "Maldives",
"value": "14 travelers"
}
],
"progress": [],
"minis": [
{
"label": "DEPARTING",
"metric": "Groups today",
"value": "4",
"color": "#2563EB"
},
{
"label": "PAYMENTS",
"metric": "Due this week",
"value": "$18,300",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Traveler rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "TT-01",
"industry": "travel",
"slug": "travel-agencies",
"company": "Cedar Travel",
"chartSvg": "<svg aria-label=\"Bookings per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,127 L104,114 L208,114 L312,110 L416,108 L520,108 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,162 104,139 208,129 312,135 416,122 520,125\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,127 104,114 208,114 312,110 416,108 520,108\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Top destinations breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"36.5 63.5\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"30.2 69.8\" stroke-dashoffset=\"-12.5\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"17.8 82.2\" stroke-dashoffset=\"-43.8\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"11.5 88.5\" stroke-dashoffset=\"-62.5\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Tour Operators",
"tagline": "Tours, guides and seats.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Bookings",
"count": "312"
},
{
"name": "Agents",
"count": "46"
},
{
"name": "Groups",
"count": "14"
}
]
},
{
"label": "TOURS",
"items": [
{
"name": "Tours",
"count": null
},
{
"name": "Departures",
"count": "28"
},
{
"name": "Guides",
"count": null
},
{
"name": "Buses",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Supplier Costs",
"count": null
}
]
}
],
"label": "TRAVEL",
"newButton": "+ New Booking",
"headline": "Every tour full, every guide booked.",
"sub": "Tour departures, seat availability, guides, buses and partner agents.",
"kpis": [
{
"label": "Travelers",
"value": "312",
"note": "This month"
},
{
"label": "Departures",
"value": "28",
"note": "This month"
},
{
"label": "Seat fill",
"value": "86%",
"note": "Average"
},
{
"label": "Guides",
"value": "14",
"note": "On tour"
},
{
"label": "Margin",
"value": "24%",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Travelers per week",
"legend": [
{
"name": "Booked",
"color": "#2563EB"
},
{
"name": "Capacity",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Tours this week",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Byblos and Jeita",
"value": "46 of 50 seats",
"pct": "92",
"color": "#2563EB"
},
{
"name": "Baalbek day trip",
"value": "38 of 50",
"pct": "76",
"color": "#059669"
},
{
"name": "Cedars and Bcharre",
"value": "31 of 40",
"pct": "78",
"color": "#F59E0B"
},
{
"name": "Saida and Tyre",
"value": "22 of 40",
"pct": "55",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "AGENTS",
"metric": "Bookings via agents",
"value": "58%",
"color": "#2563EB"
},
{
"label": "BUSES",
"metric": "Booked",
"value": "9",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Tour rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "TT-02",
"industry": "travel",
"slug": "tour-operators",
"company": "Phoenicia Tours",
"chartSvg": "<svg aria-label=\"Travelers per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"13\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"22\" x=\"39\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"22\" x=\"88\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"22\" x=\"113\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"162\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"22\" x=\"187\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"236\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"261\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"103\" rx=\"3\" width=\"22\" x=\"311\" y=\"97\"></rect><rect fill=\"#CBD5E1\" height=\"70\" rx=\"3\" width=\"22\" x=\"336\" y=\"130\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"385\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"22\" x=\"410\" y=\"134\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"459\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"22\" x=\"484\" y=\"134\"></rect></svg>",
"donutSvg": null
},
{
"name": "Concierge Services",
"tagline": "Requests, members and partners.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "MEMBERS",
"items": [
{
"name": "Members",
"count": "148"
},
{
"name": "Requests",
"count": "37"
},
{
"name": "VIP",
"count": null
},
{
"name": "Preferences",
"count": null
}
]
},
{
"label": "SERVICES",
"items": [
{
"name": "Bookings",
"count": null
},
{
"name": "Partners",
"count": "96"
},
{
"name": "Drivers",
"count": null
},
{
"name": "Events",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Memberships",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "TRAVEL",
"newButton": "+ New Member",
"headline": "Every request handled, every member impressed.",
"sub": "Member requests, bookings with partners, VIP services and billing.",
"kpis": [
{
"label": "Requests",
"value": "37",
"note": "Open"
},
{
"label": "Done today",
"value": "21",
"note": "Avg 2.4h"
},
{
"label": "Members",
"value": "148",
"note": "Active"
},
{
"label": "Partner bookings",
"value": "64",
"note": "This week"
},
{
"label": "Revenue",
"value": "$42K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Requests per day",
"legend": [
{
"name": "Done",
"color": "#2563EB"
},
{
"name": "New",
"color": "#94A3B8"
}
],
"chartTip": "Today · 420",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Requests by type",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Restaurants",
"value": "32%",
"pct": "32",
"color": "#2563EB"
},
{
"name": "Travel and hotels",
"value": "26%",
"pct": "26",
"color": "#059669"
},
{
"name": "Chauffeur",
"value": "22%",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "Events and tickets",
"value": "20%",
"pct": "20",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "VIP",
"metric": "Arrivals this week",
"value": "6",
"color": "#2563EB"
},
{
"label": "RENEWALS",
"metric": "Members due",
"value": "9",
"color": "#C2410C"
},
{
"label": "SATISFACTION",
"metric": "Score",
"value": "4.9",
"color": "#047857"
}
],
"code": "TT-03",
"industry": "travel",
"slug": "concierge-services",
"company": "Elite Concierge",
"chartSvg": "<svg aria-label=\"Requests per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,118 L87,114 L173,99 L260,95 L347,78 L433,89 L520,76 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,135 87,131 173,114 260,118 347,91 433,120 520,101\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,118 87,114 173,99 260,95 347,78 433,89 520,76\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Airline Service Agents",
"tagline": "Tickets, changes and groups.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Requests",
"count": "64"
},
{
"name": "Tickets",
"count": "412"
},
{
"name": "Group Bookings",
"count": "8"
},
{
"name": "Corporate Accounts",
"count": "36"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Changes",
"count": "27"
},
{
"name": "Refunds",
"count": "11"
},
{
"name": "Airlines",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Payments",
"count": null
},
{
"name": "Commissions",
"count": null
}
]
}
],
"label": "TRAVEL",
"newButton": "+ New Request",
"headline": "Issue faster, handle every change, track every fare.",
"sub": "Ticket issuance, changes and refunds, group bookings and commissions.",
"kpis": [
{
"label": "Tickets",
"value": "412",
"note": "This month"
},
{
"label": "Changes",
"value": "27",
"note": "Open"
},
{
"label": "Refunds",
"value": "11",
"note": "In progress"
},
{
"label": "Groups",
"value": "8",
"note": "Pending names"
},
{
"label": "Commission",
"value": "$12.6K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Tickets per week",
"legend": [
{
"name": "Issued",
"color": "#2563EB"
},
{
"name": "Changed",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Tickets by airline",
"listCount": "4 today",
"rows": [
{
"initial": "ME",
"avatarBg": "#F472B6",
"name": "Middle East Airlines",
"meta": "46%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "TA",
"avatarBg": "#60A5FA",
"name": "Turkish Airlines",
"meta": "22%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "EA",
"avatarBg": "#34D399",
"name": "Emirates and Qatar",
"meta": "20%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "O",
"avatarBg": "#FBBF24",
"name": "Others",
"meta": "12%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "TIME LIMITS",
"metric": "Expiring today",
"value": "6",
"color": "#2563EB"
},
{
"label": "CORPORATE",
"metric": "Accounts",
"value": "36",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "TT-04",
"industry": "travel",
"slug": "airline-service-agents",
"company": "SkyLink Ticketing",
"chartSvg": "<svg aria-label=\"Tickets per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"20\" x=\"12\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"20\" x=\"34\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"77\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"20\" x=\"99\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"20\" x=\"142\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"20\" x=\"164\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"20\" x=\"207\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"20\" x=\"229\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"272\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"294\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"337\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"20\" x=\"359\" y=\"137\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"402\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"20\" x=\"424\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"20\" x=\"467\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"75\" rx=\"3\" width=\"20\" x=\"489\" y=\"125\"></rect></svg>",
"donutSvg": null
},
{
"name": "Visa Services",
"tagline": "Applications, appointments and documents.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "APPLICANTS",
"items": [
{
"name": "Applications",
"count": "94"
},
{
"name": "Applicants",
"count": null
},
{
"name": "Documents",
"count": "21"
},
{
"name": "Appointments",
"count": "16"
}
]
},
{
"label": "COUNTRIES",
"items": [
{
"name": "Countries",
"count": null
},
{
"name": "Embassies",
"count": null
},
{
"name": "Requirements",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Fees",
"count": null
},
{
"name": "Payments",
"count": null
}
]
}
],
"label": "TRAVEL",
"newButton": "+ New Application",
"headline": "Every file complete, every appointment kept.",
"sub": "Visa applications, document checklists, embassy appointments and results.",
"kpis": [
{
"label": "Applications",
"value": "94",
"note": "In progress"
},
{
"label": "Appointments",
"value": "16",
"note": "This week"
},
{
"label": "Missing docs",
"value": "21",
"note": "Files"
},
{
"label": "Approval rate",
"value": "91%",
"note": "Last 90 days"
},
{
"label": "Fees",
"value": "$18K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Applications per week",
"legend": [
{
"name": "Submitted",
"color": "#2563EB"
},
{
"name": "Approved",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 217",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Applications by country",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Schengen",
"value": "42%"
},
{
"color": "#059669",
"name": "UK",
"value": "24%"
},
{
"color": "#F59E0B",
"name": "USA",
"value": "18%"
},
{
"color": "#7C3AED",
"name": "Canada",
"value": "16%"
}
],
"progress": [],
"minis": [
{
"label": "PASSPORTS",
"metric": "Ready to collect",
"value": "12",
"color": "#2563EB"
},
{
"label": "REMINDERS",
"metric": "Sent today",
"value": "38",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "TT-05",
"industry": "travel",
"slug": "visa-services",
"company": "VisaPro Services",
"chartSvg": "<svg aria-label=\"Applications per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,124 L104,124 L208,135 L312,142 L416,135 L520,131 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,137 104,158 208,148 312,163 416,158 520,162\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,124 104,124 208,135 312,142 416,135 520,131\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Applications by country breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"41.0 59.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"23.0 77.0\" stroke-dashoffset=\"-17.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"17.0 83.0\" stroke-dashoffset=\"-41.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"15.0 85.0\" stroke-dashoffset=\"-59.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Event & Wedding Planners",
"tagline": "Events, suppliers and budgets.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Inquiries",
"count": "24"
},
{
"name": "Clients",
"count": null
},
{
"name": "Proposals",
"count": "7"
}
]
},
{
"label": "EVENTS",
"items": [
{
"name": "Events",
"count": "16"
},
{
"name": "Timelines",
"count": null
},
{
"name": "Checklists",
"count": null
},
{
"name": "Suppliers",
"count": "58"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Budgets",
"count": null
},
{
"name": "Payments",
"count": null
}
]
}
],
"label": "TRAVEL",
"newButton": "+ New Inquiry",
"headline": "Every detail planned, every budget on track.",
"sub": "Event pipeline, timelines, suppliers, client budgets and payments.",
"kpis": [
{
"label": "Events",
"value": "16",
"note": "Next 90 days"
},
{
"label": "Inquiries",
"value": "24",
"note": "This month"
},
{
"label": "Proposals",
"value": "7",
"note": "Out"
},
{
"label": "Budget managed",
"value": "$612K",
"note": "Upcoming"
},
{
"label": "Deposits",
"value": "$46K",
"note": "Collected"
}
],
"layout": "line",
"chartTitle": "Events per month",
"legend": [
{
"name": "Weddings",
"color": "#2563EB"
},
{
"name": "Corporate",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Upcoming events",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Nassar wedding",
"value": "Sat · checklist 92%",
"pct": "92",
"color": "#2563EB"
},
{
"name": "Bank gala",
"value": "Thu · checklist 78%",
"pct": "78",
"color": "#059669"
},
{
"name": "Engagement",
"value": "Sun · checklist 64%",
"pct": "64",
"color": "#F59E0B"
},
{
"name": "Baby shower",
"value": "Fri · checklist 45%",
"pct": "45",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SUPPLIERS",
"metric": "Confirmed this week",
"value": "14",
"color": "#2563EB"
},
{
"label": "TASKS",
"metric": "Due this week",
"value": "36",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "5.0",
"color": "#047857"
}
],
"code": "TT-06",
"industry": "travel",
"slug": "event-wedding-planners",
"company": "Ever After Events",
"chartSvg": "<svg aria-label=\"Events per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"13\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"22\" x=\"39\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"88\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"31\" rx=\"3\" width=\"22\" x=\"113\" y=\"169\"></rect><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"22\" x=\"162\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"22\" x=\"187\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"236\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"22\" x=\"261\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"22\" x=\"311\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"54\" rx=\"3\" width=\"22\" x=\"336\" y=\"146\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"22\" x=\"385\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"22\" x=\"410\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"104\" rx=\"3\" width=\"22\" x=\"459\" y=\"96\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"484\" y=\"152\"></rect></svg>",
"donutSvg": null
},
{
"name": "Photography Studios",
"tagline": "Shoots, edits and galleries.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Inquiries",
"count": "19"
},
{
"name": "Bookings",
"count": "14"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "WORK",
"items": [
{
"name": "Shoots",
"count": null
},
{
"name": "Editing Queue",
"count": "11"
},
{
"name": "Galleries",
"count": null
},
{
"name": "Albums",
"count": "4"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Packages",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "MEDIA",
"newButton": "+ New Inquiry",
"headline": "Book more shoots, deliver galleries faster.",
"sub": "Shoot bookings, editing queue, client galleries, packages and payments.",
"kpis": [
{
"label": "Shoots",
"value": "14",
"note": "This month"
},
{
"label": "Editing",
"value": "11",
"note": "In queue"
},
{
"label": "Galleries",
"value": "9",
"note": "Delivered"
},
{
"label": "Avg delivery",
"value": "6 days",
"note": "Per shoot"
},
{
"label": "Revenue",
"value": "$12.8K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Shoots per month",
"legend": [
{
"name": "Weddings",
"color": "#2563EB"
},
{
"name": "Commercial",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Shoots by type",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Weddings",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "Products",
"value": "26%",
"pct": "26",
"color": "#059669"
},
{
"name": "Portraits",
"value": "20%",
"pct": "20",
"color": "#F59E0B"
},
{
"name": "Events",
"value": "16%",
"pct": "16",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "ALBUMS",
"metric": "At printer",
"value": "4",
"color": "#2563EB"
},
{
"label": "STORAGE",
"metric": "Used",
"value": "72%",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "5.0",
"color": "#047857"
}
],
"code": "MC-01",
"industry": "media",
"slug": "photography-studios",
"company": "Lens & Light Studio",
"chartSvg": "<svg aria-label=\"Shoots per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"13\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"22\" x=\"39\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"88\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"113\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"162\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"53\" rx=\"3\" width=\"22\" x=\"187\" y=\"147\"></rect><rect fill=\"#2563EB\" height=\"63\" rx=\"3\" width=\"22\" x=\"236\" y=\"137\"></rect><rect fill=\"#CBD5E1\" height=\"28\" rx=\"3\" width=\"22\" x=\"261\" y=\"172\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"311\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"336\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"22\" x=\"385\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"41\" rx=\"3\" width=\"22\" x=\"410\" y=\"159\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"459\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"484\" y=\"152\"></rect></svg>",
"donutSvg": null
},
{
"name": "Video Production Companies",
"tagline": "Projects, crews and post-production.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Briefs",
"count": "8"
},
{
"name": "Quotes",
"count": "6"
},
{
"name": "Clients",
"count": null
}
]
},
{
"label": "PROJECTS",
"items": [
{
"name": "Projects",
"count": "12"
},
{
"name": "Shoot Days",
"count": null
},
{
"name": "Crew",
"count": null
},
{
"name": "Equipment",
"count": null
}
]
},
{
"label": "POST",
"items": [
{
"name": "Edits",
"count": "9"
},
{
"name": "Revisions",
"count": "5"
},
{
"name": "Deliveries",
"count": null
}
]
}
],
"label": "MEDIA",
"newButton": "+ New Brief",
"headline": "On time, on budget, on brief.",
"sub": "Projects from brief to delivery, crews, equipment, edits and approvals.",
"kpis": [
{
"label": "Projects",
"value": "12",
"note": "In progress"
},
{
"label": "Shoot days",
"value": "7",
"note": "This month"
},
{
"label": "Edits",
"value": "9",
"note": "In post"
},
{
"label": "Revisions",
"value": "5",
"note": "Waiting client"
},
{
"label": "Billed",
"value": "$54K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Projects per month",
"legend": [
{
"name": "Commercials",
"color": "#2563EB"
},
{
"name": "Social content",
"color": "#94A3B8"
}
],
"chartTip": "Today · 84",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Project stages",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Pre-production",
"value": "3 projects",
"pct": "30",
"color": "#2563EB"
},
{
"name": "Shooting",
"value": "2 projects",
"pct": "20",
"color": "#059669"
},
{
"name": "Editing",
"value": "5 projects",
"pct": "50",
"color": "#F59E0B"
},
{
"name": "Client review",
"value": "2 projects",
"pct": "20",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "EQUIPMENT",
"metric": "Booked out",
"value": "68%",
"color": "#2563EB"
},
{
"label": "FREELANCERS",
"metric": "On call",
"value": "14",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "MC-02",
"industry": "media",
"slug": "video-production-companies",
"company": "Frame Works Production",
"chartSvg": "<svg aria-label=\"Projects per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,118 L87,129 L173,139 L260,148 L347,154 L433,160 L520,167 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,137 87,152 173,160 260,162 347,180 433,180 520,180\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,118 87,129 173,139 260,148 347,154 433,160 520,167\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Graphic Design Studios",
"tagline": "Briefs, revisions and retainers.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "32"
},
{
"name": "Briefs",
"count": "9"
},
{
"name": "Retainers",
"count": "14"
}
]
},
{
"label": "WORK",
"items": [
{
"name": "Projects",
"count": "18"
},
{
"name": "Tasks",
"count": "64"
},
{
"name": "Revisions",
"count": "12"
},
{
"name": "Approvals",
"count": "7"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Hours",
"count": null
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "MEDIA",
"newButton": "+ New Client",
"headline": "Great design, fewer revisions, steady retainers.",
"sub": "Client briefs, task board, revision rounds, retainers and billing.",
"kpis": [
{
"label": "Projects",
"value": "18",
"note": "Active"
},
{
"label": "Tasks",
"value": "64",
"note": "Open"
},
{
"label": "Revisions",
"value": "12",
"note": "This week"
},
{
"label": "Retainers",
"value": "$21K",
"note": "Per month"
},
{
"label": "On-time",
"value": "93%",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Hours per week",
"legend": [
{
"name": "Billable",
"color": "#2563EB"
},
{
"name": "Revisions",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Work by type",
"listCount": "4 today",
"rows": [
{
"initial": "B",
"avatarBg": "#F472B6",
"name": "Branding",
"meta": "34%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "SM",
"avatarBg": "#60A5FA",
"name": "Social media",
"meta": "30%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "P",
"avatarBg": "#34D399",
"name": "Packaging",
"meta": "20%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "P",
"avatarBg": "#FBBF24",
"name": "Print",
"meta": "16%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "APPROVALS",
"metric": "Waiting client",
"value": "7",
"color": "#2563EB"
},
{
"label": "BRIEFS",
"metric": "New this week",
"value": "9",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "MC-03",
"industry": "media",
"slug": "graphic-design-studios",
"company": "Studio Grid Design",
"chartSvg": "<svg aria-label=\"Hours per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"12\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"42\" rx=\"3\" width=\"20\" x=\"34\" y=\"158\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"20\" x=\"77\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"20\" x=\"99\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"20\" x=\"142\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"20\" x=\"164\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"72\" rx=\"3\" width=\"20\" x=\"207\" y=\"128\"></rect><rect fill=\"#CBD5E1\" height=\"39\" rx=\"3\" width=\"20\" x=\"229\" y=\"161\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"20\" x=\"272\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"20\" x=\"294\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"337\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"20\" x=\"359\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"104\" rx=\"3\" width=\"20\" x=\"402\" y=\"96\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"20\" x=\"424\" y=\"139\"></rect><rect fill=\"#2563EB\" height=\"114\" rx=\"3\" width=\"20\" x=\"467\" y=\"86\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"20\" x=\"489\" y=\"148\"></rect></svg>",
"donutSvg": null
},
{
"name": "Publishing Houses",
"tagline": "Titles, authors and distribution.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "TITLES",
"items": [
{
"name": "Manuscripts",
"count": "42"
},
{
"name": "Titles",
"count": null
},
{
"name": "Editing",
"count": "9"
},
{
"name": "Print Runs",
"count": "3"
}
]
},
{
"label": "AUTHORS",
"items": [
{
"name": "Authors",
"count": null
},
{
"name": "Contracts",
"count": null
},
{
"name": "Royalties",
"count": null
}
]
},
{
"label": "SALES",
"items": [
{
"name": "Bookstores",
"count": "86"
},
{
"name": "Orders",
"count": null
},
{
"name": "Book Fairs",
"count": null
}
]
}
],
"label": "MEDIA",
"newButton": "+ New Manuscript",
"headline": "From manuscript to bookstore shelf.",
"sub": "Manuscripts, editing stages, print runs, distribution and royalties.",
"kpis": [
{
"label": "Titles in work",
"value": "9",
"note": "Editing"
},
{
"label": "Print runs",
"value": "3",
"note": "This month"
},
{
"label": "Copies sold",
"value": "4,860",
"note": "This quarter"
},
{
"label": "Bookstores",
"value": "86",
"note": "Active"
},
{
"label": "Royalties",
"value": "$14K",
"note": "Due"
}
],
"layout": "line",
"chartTitle": "Copies sold per month",
"legend": [
{
"name": "Print",
"color": "#2563EB"
},
{
"name": "E-book",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 245",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Titles by stage",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Manuscript review",
"value": "42 submissions"
},
{
"color": "#059669",
"name": "Editing",
"value": "9 titles"
},
{
"color": "#F59E0B",
"name": "Design and layout",
"value": "4 titles"
},
{
"color": "#7C3AED",
"name": "Printing",
"value": "3 titles"
}
],
"progress": [],
"minis": [
{
"label": "BOOK FAIR",
"metric": "Orders taken",
"value": "312",
"color": "#2563EB"
},
{
"label": "RIGHTS",
"metric": "Translation deals",
"value": "2",
"color": "#C2410C"
},
{
"label": "RETURNS",
"metric": "Rate",
"value": "6%",
"color": "#047857"
}
],
"code": "MC-04",
"industry": "media",
"slug": "publishing-houses",
"company": "Cedar Press",
"chartSvg": "<svg aria-label=\"Copies sold per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,131 L104,112 L208,104 L312,104 L416,112 L520,124 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,158 104,135 208,122 312,118 416,131 520,142\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,131 104,112 208,104 312,104 416,112 520,124\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Titles by stage breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"53.9 46.1\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"23.4 76.6\" stroke-dashoffset=\"-29.9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"11.2 88.8\" stroke-dashoffset=\"-54.3\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"7.5 92.5\" stroke-dashoffset=\"-66.5\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Radio & TV Stations",
"tagline": "Ad sales, airtime and shows.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Advertisers",
"count": "124"
},
{
"name": "Bookings",
"count": "64"
},
{
"name": "Quotes",
"count": "18"
},
{
"name": "Contracts",
"count": null
}
]
},
{
"label": "AIRTIME",
"items": [
{
"name": "Schedule",
"count": null
},
{
"name": "Programs",
"count": null
},
{
"name": "Spots",
"count": null
},
{
"name": "Sponsorships",
"count": "9"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Invoices",
"count": null
},
{
"name": "Collections",
"count": null
}
]
}
],
"label": "MEDIA",
"newButton": "+ New Advertiser",
"headline": "Sell every slot, run every show on air.",
"sub": "Ad bookings, airtime inventory, advertisers, shows and campaign proof.",
"kpis": [
{
"label": "Ad revenue",
"value": "$186K",
"note": "This month"
},
{
"label": "Airtime sold",
"value": "82%",
"note": "Prime time"
},
{
"label": "Bookings",
"value": "64",
"note": "This week"
},
{
"label": "Sponsors",
"value": "9",
"note": "Shows"
},
{
"label": "Overdue",
"value": "$42K",
"note": "Advertisers"
}
],
"layout": "line",
"chartTitle": "Ad revenue per week",
"legend": [
{
"name": "TV",
"color": "#2563EB"
},
{
"name": "Radio",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Revenue by sector",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Banks and telecom",
"value": "34%",
"pct": "34",
"color": "#2563EB"
},
{
"name": "FMCG",
"value": "28%",
"pct": "28",
"color": "#059669"
},
{
"name": "Retail",
"value": "22%",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "Automotive",
"value": "16%",
"pct": "16",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "PROOF",
"metric": "Spot reports sent",
"value": "48",
"color": "#2563EB"
},
{
"label": "RATINGS",
"metric": "Top show share",
"value": "18%",
"color": "#C2410C"
},
{
"label": "RENEWALS",
"metric": "Contracts due",
"value": "7",
"color": "#047857"
}
],
"code": "MC-05",
"industry": "media",
"slug": "radio-tv-stations",
"company": "Wave Media Network",
"chartSvg": "<svg aria-label=\"Ad revenue per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"13\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"43\" rx=\"3\" width=\"22\" x=\"39\" y=\"157\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"88\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"22\" x=\"113\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"97\" rx=\"3\" width=\"22\" x=\"162\" y=\"103\"></rect><rect fill=\"#CBD5E1\" height=\"69\" rx=\"3\" width=\"22\" x=\"187\" y=\"131\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"22\" x=\"236\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"261\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"22\" x=\"311\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"336\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"112\" rx=\"3\" width=\"22\" x=\"385\" y=\"88\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"22\" x=\"410\" y=\"142\"></rect><rect fill=\"#2563EB\" height=\"114\" rx=\"3\" width=\"22\" x=\"459\" y=\"86\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"22\" x=\"484\" y=\"144\"></rect></svg>",
"donutSvg": null
},
{
"name": "Cleaning Companies",
"tagline": "Jobs, teams and contracts.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Quotes",
"count": "16"
},
{
"name": "Clients",
"count": null
},
{
"name": "Contracts",
"count": "64"
}
]
},
{
"label": "JOBS",
"items": [
{
"name": "Jobs",
"count": "48"
},
{
"name": "Teams",
"count": null
},
{
"name": "Quality Checks",
"count": null
},
{
"name": "Complaints",
"count": "2"
}
]
},
{
"label": "SUPPLY",
"items": [
{
"name": "Supplies",
"count": null
},
{
"name": "Equipment",
"count": null
}
]
}
],
"label": "FIELD SERVICES",
"newButton": "+ New Quote",
"headline": "Every job on time, every client spotless.",
"sub": "Cleaning jobs, team schedules, contracts, quality checks and supplies.",
"kpis": [
{
"label": "Jobs today",
"value": "48",
"note": "On schedule"
},
{
"label": "Contracts",
"value": "64",
"note": "Monthly"
},
{
"label": "Quality score",
"value": "96%",
"note": "This month"
},
{
"label": "Quotes",
"value": "16",
"note": "$22K value"
},
{
"label": "Complaints",
"value": "2",
"note": "Open"
}
],
"layout": "bars",
"chartTitle": "Jobs per week",
"legend": [
{
"name": "Homes",
"color": "#2563EB"
},
{
"name": "Offices",
"color": "#94A3B8"
}
],
"chartTip": "Today · 273",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Teams today",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Team A",
"value": "Offices, Hamra · 6 jobs",
"pct": "90",
"color": "#2563EB"
},
{
"name": "Team B",
"value": "Homes, Metn · 8 jobs",
"pct": "95",
"color": "#059669"
},
{
"name": "Team C",
"value": "Deep clean · 3 jobs",
"pct": "60",
"color": "#F59E0B"
},
{
"name": "Team D",
"value": "Post-construction · 2",
"pct": "45",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SUPPLIES",
"metric": "To reorder",
"value": "5",
"color": "#2563EB"
},
{
"label": "STAFF",
"metric": "On shift",
"value": "34",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "FD-01",
"industry": "field-services",
"slug": "cleaning-companies",
"company": "SparkClean Services",
"chartSvg": "<svg aria-label=\"Jobs per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,139 L87,125 L173,122 L260,133 L347,127 L433,127 L520,116 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,167 87,139 173,135 260,156 347,162 433,144 520,129\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,139 87,125 173,122 260,133 347,127 433,127 520,116\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Pest Control",
"tagline": "Visits, contracts and treatments.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Requests",
"count": "21"
},
{
"name": "Clients",
"count": null
},
{
"name": "Contracts",
"count": "186"
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Visits",
"count": "58"
},
{
"name": "Treatments",
"count": null
},
{
"name": "Technicians",
"count": null
},
{
"name": "Certificates",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Chemicals",
"count": null
},
{
"name": "Equipment",
"count": null
}
]
}
],
"label": "FIELD SERVICES",
"newButton": "+ New Request",
"headline": "Every visit on time, every pest gone.",
"sub": "Service visits, treatment records, annual contracts and chemicals.",
"kpis": [
{
"label": "Visits",
"value": "58",
"note": "This week"
},
{
"label": "Contracts",
"value": "186",
"note": "Annual"
},
{
"label": "Requests",
"value": "21",
"note": "New"
},
{
"label": "Revisits",
"value": "4%",
"note": "Rate"
},
{
"label": "Revenue",
"value": "$16.4K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Visits per week",
"legend": [
{
"name": "Contract",
"color": "#2563EB"
},
{
"name": "One-time",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Treatments by pest",
"listCount": "4 today",
"rows": [
{
"initial": "C",
"avatarBg": "#F472B6",
"name": "Cockroaches",
"meta": "38%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "R",
"avatarBg": "#60A5FA",
"name": "Rodents",
"meta": "26%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "T",
"avatarBg": "#34D399",
"name": "Termites",
"meta": "20%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "M",
"avatarBg": "#FBBF24",
"name": "Mosquitoes",
"meta": "16%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "CERTIFICATES",
"metric": "Issued for restaurants",
"value": "24",
"color": "#2563EB"
},
{
"label": "CHEMICALS",
"metric": "Days of stock",
"value": "21",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "FD-02",
"industry": "field-services",
"slug": "pest-control",
"company": "SafeHome Pest Control",
"chartSvg": "<svg aria-label=\"Visits per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"20\" x=\"12\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"20\" x=\"34\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"77\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"20\" x=\"99\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"20\" x=\"142\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"65\" rx=\"3\" width=\"20\" x=\"164\" y=\"135\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"20\" x=\"207\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"64\" rx=\"3\" width=\"20\" x=\"229\" y=\"136\"></rect><rect fill=\"#2563EB\" height=\"120\" rx=\"3\" width=\"20\" x=\"272\" y=\"80\"></rect><rect fill=\"#CBD5E1\" height=\"63\" rx=\"3\" width=\"20\" x=\"294\" y=\"137\"></rect><rect fill=\"#2563EB\" height=\"124\" rx=\"3\" width=\"20\" x=\"337\" y=\"76\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"20\" x=\"359\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"122\" rx=\"3\" width=\"20\" x=\"402\" y=\"78\"></rect><rect fill=\"#CBD5E1\" height=\"81\" rx=\"3\" width=\"20\" x=\"424\" y=\"119\"></rect><rect fill=\"#2563EB\" height=\"122\" rx=\"3\" width=\"20\" x=\"467\" y=\"78\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"489\" y=\"145\"></rect></svg>",
"donutSvg": null
},
{
"name": "Maintenance & Repair Companies",
"tagline": "Requests, technicians and jobs.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "REQUESTS",
"items": [
{
"name": "Requests",
"count": "42"
},
{
"name": "Clients",
"count": null
},
{
"name": "Contracts",
"count": "96"
}
]
},
{
"label": "JOBS",
"items": [
{
"name": "Jobs",
"count": "38"
},
{
"name": "Technicians",
"count": null
},
{
"name": "Schedule",
"count": null
},
{
"name": "Parts",
"count": "7"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Quotes",
"count": "9"
},
{
"name": "Invoices",
"count": null
}
]
}
],
"label": "FIELD SERVICES",
"newButton": "+ New Request",
"headline": "The right technician, at the right home, on time.",
"sub": "Service requests, technician dispatch, job status, parts and invoices.",
"kpis": [
{
"label": "Jobs today",
"value": "38",
"note": "On schedule"
},
{
"label": "Requests",
"value": "42",
"note": "This week"
},
{
"label": "Response",
"value": "2.6h",
"note": "Average"
},
{
"label": "First-time fix",
"value": "88%",
"note": "This month"
},
{
"label": "Revenue",
"value": "$21K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Jobs per week",
"legend": [
{
"name": "Completed",
"color": "#2563EB"
},
{
"name": "Opened",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 343",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Jobs by trade",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Plumbing",
"value": "31%"
},
{
"color": "#059669",
"name": "Electrical",
"value": "27%"
},
{
"color": "#F59E0B",
"name": "Painting",
"value": "22%"
},
{
"color": "#7C3AED",
"name": "Carpentry",
"value": "20%"
}
],
"progress": [],
"minis": [
{
"label": "PARTS",
"metric": "Waiting",
"value": "7",
"color": "#2563EB"
},
{
"label": "CONTRACTS",
"metric": "Renewals due",
"value": "11",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "FD-03",
"industry": "field-services",
"slug": "maintenance-repair-companies",
"company": "FixIt Maintenance",
"chartSvg": "<svg aria-label=\"Jobs per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,108 L104,116 L208,95 L312,82 L416,87 L520,97 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,122 104,129 208,118 312,104 416,103 520,129\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,108 104,116 208,95 312,82 416,87 520,97\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Jobs by trade breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"30.0 70.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"26.0 74.0\" stroke-dashoffset=\"-6.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.0 79.0\" stroke-dashoffset=\"-33.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"19.0 81.0\" stroke-dashoffset=\"-55.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "AC Installation & Maintenance",
"tagline": "Installs, service and contracts.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Leads",
"count": "36"
},
{
"name": "Quotes",
"count": "18"
},
{
"name": "Orders",
"count": null
}
]
},
{
"label": "SERVICE",
"items": [
{
"name": "Installations",
"count": "14"
},
{
"name": "Maintenance Visits",
"count": "62"
},
{
"name": "Service Calls",
"count": "11"
},
{
"name": "Technicians",
"count": null
}
]
},
{
"label": "CONTRACTS",
"items": [
{
"name": "Contracts",
"count": "284"
},
{
"name": "Renewals",
"count": null
}
]
}
],
"label": "FIELD SERVICES",
"newButton": "+ New Lead",
"headline": "Cool homes, serviced units, renewed contracts.",
"sub": "AC sales, installations, maintenance contracts, service calls and parts.",
"kpis": [
{
"label": "Installs",
"value": "14",
"note": "This week"
},
{
"label": "Service calls",
"value": "11",
"note": "Open"
},
{
"label": "Contracts",
"value": "284",
"note": "Annual"
},
{
"label": "Visits",
"value": "62",
"note": "This week"
},
{
"label": "Revenue",
"value": "$34K",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Jobs per week",
"legend": [
{
"name": "Service",
"color": "#2563EB"
},
{
"name": "Installs",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Service calls by issue",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Not cooling",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "Water leak",
"value": "26%",
"pct": "26",
"color": "#059669"
},
{
"name": "Noise",
"value": "20%",
"pct": "20",
"color": "#F59E0B"
},
{
"name": "Remote and power",
"value": "16%",
"pct": "16",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "SUMMER",
"metric": "Peak load",
"value": "+62%",
"color": "#2563EB"
},
{
"label": "PARTS",
"metric": "Gas cylinders",
"value": "14",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Client rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "FD-04",
"industry": "field-services",
"slug": "ac-installation-maintenance",
"company": "CoolAir Services",
"chartSvg": "<svg aria-label=\"Jobs per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"76\" rx=\"3\" width=\"22\" x=\"13\" y=\"124\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"22\" x=\"39\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"22\" x=\"88\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"22\" x=\"113\" y=\"144\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"162\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"22\" x=\"187\" y=\"144\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"22\" x=\"236\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"75\" rx=\"3\" width=\"22\" x=\"261\" y=\"125\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"22\" x=\"311\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"22\" x=\"336\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"385\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"45\" rx=\"3\" width=\"22\" x=\"410\" y=\"155\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"22\" x=\"459\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"22\" x=\"484\" y=\"134\"></rect></svg>",
"donutSvg": null
},
{
"name": "Security & Guarding",
"tagline": "Sites, guards and shifts.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CLIENTS",
"items": [
{
"name": "Clients",
"count": "48"
},
{
"name": "Sites",
"count": "72"
},
{
"name": "Contracts",
"count": null
}
]
},
{
"label": "GUARDS",
"items": [
{
"name": "Guards",
"count": null
},
{
"name": "Shifts",
"count": null
},
{
"name": "Attendance",
"count": null
},
{
"name": "Training",
"count": null
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Incidents",
"count": "3"
},
{
"name": "Patrols",
"count": null
},
{
"name": "Equipment",
"count": null
}
]
}
],
"label": "FIELD SERVICES",
"newButton": "+ New Client",
"headline": "Every post covered, every shift on time.",
"sub": "Client sites, guard rosters, attendance, incidents and contracts.",
"kpis": [
{
"label": "Guards on duty",
"value": "184",
"note": "Now"
},
{
"label": "Sites",
"value": "72",
"note": "Covered"
},
{
"label": "Attendance",
"value": "98.4%",
"note": "This week"
},
{
"label": "Incidents",
"value": "3",
"note": "This week"
},
{
"label": "Revenue",
"value": "$128K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Shifts per week",
"legend": [
{
"name": "Covered",
"color": "#2563EB"
},
{
"name": "Required",
"color": "#94A3B8"
}
],
"chartTip": "Today · 343",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Sites by type",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Residential",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "Corporate",
"value": "28%",
"pct": "28",
"color": "#059669"
},
{
"name": "Retail",
"value": "20%",
"pct": "20",
"color": "#F59E0B"
},
{
"name": "Events",
"value": "14%",
"pct": "14",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "TRAINING",
"metric": "Due this month",
"value": "22",
"color": "#2563EB"
},
{
"label": "PATROLS",
"metric": "Checkpoints",
"value": "99%",
"color": "#C2410C"
},
{
"label": "RENEWALS",
"metric": "Contracts due",
"value": "5",
"color": "#047857"
}
],
"code": "FD-05",
"industry": "field-services",
"slug": "security-guarding",
"company": "Shield Guarding Services",
"chartSvg": "<svg aria-label=\"Shifts per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,129 L87,114 L173,125 L260,120 L347,110 L433,93 L520,97 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,158 87,148 173,148 260,141 347,127 433,125 520,118\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,129 87,114 173,125 260,120 347,110 433,93 520,97\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Laundry & Dry Cleaning",
"tagline": "Orders, pickups and ready items.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "ORDERS",
"items": [
{
"name": "Orders",
"count": "164"
},
{
"name": "Customers",
"count": null
},
{
"name": "Corporate Accounts",
"count": "18"
},
{
"name": "Pickups",
"count": "36"
}
]
},
{
"label": "PLANT",
"items": [
{
"name": "Items",
"count": null
},
{
"name": "Processing",
"count": null
},
{
"name": "Ready",
"count": "48"
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Deliveries",
"count": "41"
},
{
"name": "Drivers",
"count": null
}
]
}
],
"label": "FIELD SERVICES",
"newButton": "+ New Order",
"headline": "Picked up, cleaned and returned on time.",
"sub": "Orders, pickups and deliveries, item tracking and corporate accounts.",
"kpis": [
{
"label": "Orders",
"value": "164",
"note": "Today"
},
{
"label": "Pickups",
"value": "36",
"note": "Scheduled"
},
{
"label": "Ready",
"value": "48",
"note": "To deliver"
},
{
"label": "On-time",
"value": "95%",
"note": "This week"
},
{
"label": "Revenue",
"value": "$2,940",
"note": "Today"
}
],
"layout": "bars",
"chartTitle": "Orders per day",
"legend": [
{
"name": "Pickup",
"color": "#2563EB"
},
{
"name": "Drop-off",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Orders by service",
"listCount": "4 today",
"rows": [
{
"initial": "WA",
"avatarBg": "#F472B6",
"name": "Wash and fold",
"meta": "36%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "DC",
"avatarBg": "#60A5FA",
"name": "Dry cleaning",
"meta": "34%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "I",
"avatarBg": "#34D399",
"name": "Ironing",
"meta": "20%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "CA",
"avatarBg": "#FBBF24",
"name": "Carpets and curtains",
"meta": "10%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "HOTELS",
"metric": "Corporate loads",
"value": "6",
"color": "#2563EB"
},
{
"label": "LOST ITEMS",
"metric": "Open",
"value": "1",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.8",
"color": "#047857"
}
],
"code": "FD-06",
"industry": "field-services",
"slug": "laundry-dry-cleaning",
"company": "FreshPress Laundry",
"chartSvg": "<svg aria-label=\"Orders per day bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"20\" x=\"12\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"34\" rx=\"3\" width=\"20\" x=\"34\" y=\"166\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"77\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"31\" rx=\"3\" width=\"20\" x=\"99\" y=\"169\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"142\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"20\" x=\"164\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"207\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"229\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"272\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"20\" x=\"294\" y=\"145\"></rect><rect fill=\"#2563EB\" height=\"93\" rx=\"3\" width=\"20\" x=\"337\" y=\"107\"></rect><rect fill=\"#CBD5E1\" height=\"62\" rx=\"3\" width=\"20\" x=\"359\" y=\"138\"></rect><rect fill=\"#2563EB\" height=\"95\" rx=\"3\" width=\"20\" x=\"402\" y=\"105\"></rect><rect fill=\"#CBD5E1\" height=\"68\" rx=\"3\" width=\"20\" x=\"424\" y=\"132\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"20\" x=\"467\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"58\" rx=\"3\" width=\"20\" x=\"489\" y=\"142\"></rect></svg>",
"donutSvg": null
},
{
"name": "Water & Gas Delivery",
"tagline": "Orders, routes and empties.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CUSTOMERS",
"items": [
{
"name": "Orders",
"count": "486"
},
{
"name": "Customers",
"count": "6200"
},
{
"name": "Subscriptions",
"count": "1840"
}
]
},
{
"label": "DELIVERY",
"items": [
{
"name": "Routes",
"count": "16"
},
{
"name": "Drivers",
"count": null
},
{
"name": "Bottles and Cylinders",
"count": null
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Deposits",
"count": null
},
{
"name": "Cash Collection",
"count": null
}
]
}
],
"label": "FIELD SERVICES",
"newButton": "+ New Order",
"headline": "Every home refilled, every bottle tracked.",
"sub": "Customer orders, delivery routes, bottle deposits, subscriptions and cash.",
"kpis": [
{
"label": "Orders today",
"value": "486",
"note": "Water and gas"
},
{
"label": "Routes",
"value": "16",
"note": "On the road"
},
{
"label": "Subscriptions",
"value": "1,840",
"note": "Weekly"
},
{
"label": "Bottles out",
"value": "9,400",
"note": "With customers"
},
{
"label": "Cash",
"value": "$4,860",
"note": "To collect"
}
],
"layout": "line",
"chartTitle": "Orders per day",
"legend": [
{
"name": "Water",
"color": "#2563EB"
},
{
"name": "Gas",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 266",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Orders by area",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Beirut",
"value": "34%"
},
{
"color": "#059669",
"name": "Metn",
"value": "28%"
},
{
"color": "#F59E0B",
"name": "Kesrouan",
"value": "22%"
},
{
"color": "#7C3AED",
"name": "Baabda",
"value": "16%"
}
],
"progress": [],
"minis": [
{
"label": "EMPTIES",
"metric": "Returned today",
"value": "412",
"color": "#2563EB"
},
{
"label": "LATE",
"metric": "Deliveries",
"value": "3%",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.7",
"color": "#047857"
}
],
"code": "FD-07",
"industry": "field-services",
"slug": "water-gas-delivery",
"company": "AquaGas Delivery",
"chartSvg": "<svg aria-label=\"Orders per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,125 L104,137 L208,124 L312,125 L416,112 L520,118 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,156 104,154 208,144 312,150 416,146 520,148\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,125 104,137 208,124 312,125 416,112 520,118\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Orders by area breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"33.0 67.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"27.0 73.0\" stroke-dashoffset=\"-9.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.0 79.0\" stroke-dashoffset=\"-37.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"15.0 85.0\" stroke-dashoffset=\"-59.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Generator & Electricity Providers",
"tagline": "Subscribers, meters and collection.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SUBSCRIBERS",
"items": [
{
"name": "Subscribers",
"count": "1460"
},
{
"name": "Meter Readings",
"count": "1460"
},
{
"name": "New Connections",
"count": "12"
}
]
},
{
"label": "BILLING",
"items": [
{
"name": "Monthly Bills",
"count": null
},
{
"name": "Collections",
"count": "214"
},
{
"name": "Tariffs",
"count": null
}
]
},
{
"label": "OPERATIONS",
"items": [
{
"name": "Generators",
"count": "6"
},
{
"name": "Fuel",
"count": null
},
{
"name": "Maintenance",
"count": "2"
}
]
}
],
"label": "FIELD SERVICES",
"newButton": "+ New Subscriber",
"headline": "Every subscriber billed, every amp accounted for.",
"sub": "Subscribers, meter readings, monthly billing, collection, fuel and maintenance.",
"kpis": [
{
"label": "Subscribers",
"value": "1,460",
"note": "6 generators"
},
{
"label": "Billed",
"value": "$84K",
"note": "This month"
},
{
"label": "Collected",
"value": "74%",
"note": "$62K"
},
{
"label": "Unpaid",
"value": "214",
"note": "Subscribers"
},
{
"label": "Fuel",
"value": "18,400 L",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Collection per week",
"legend": [
{
"name": "Collected",
"color": "#2563EB"
},
{
"name": "Billed",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Generator load",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Gen 1 · 500 kVA",
"value": "86% load",
"pct": "86",
"color": "#2563EB"
},
{
"name": "Gen 2 · 500 kVA",
"value": "78% load",
"pct": "78",
"color": "#059669"
},
{
"name": "Gen 3 · 350 kVA",
"value": "64% load",
"pct": "64",
"color": "#F59E0B"
},
{
"name": "Gen 4 · 250 kVA",
"value": "52% load",
"pct": "52",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "READINGS",
"metric": "Done this month",
"value": "100%",
"color": "#2563EB"
},
{
"label": "MAINTENANCE",
"metric": "Due",
"value": "2",
"color": "#C2410C"
},
{
"label": "FUEL",
"metric": "Days of stock",
"value": "9",
"color": "#047857"
}
],
"code": "FD-08",
"industry": "field-services",
"slug": "generator-electricity-providers",
"company": "Power Plus Generators",
"chartSvg": "<svg aria-label=\"Collection per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"53\" rx=\"3\" width=\"22\" x=\"13\" y=\"147\"></rect><rect fill=\"#CBD5E1\" height=\"30\" rx=\"3\" width=\"22\" x=\"39\" y=\"170\"></rect><rect fill=\"#2563EB\" height=\"46\" rx=\"3\" width=\"22\" x=\"88\" y=\"154\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"22\" x=\"113\" y=\"171\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"162\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"187\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"22\" x=\"236\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"261\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"66\" rx=\"3\" width=\"22\" x=\"311\" y=\"134\"></rect><rect fill=\"#CBD5E1\" height=\"37\" rx=\"3\" width=\"22\" x=\"336\" y=\"163\"></rect><rect fill=\"#2563EB\" height=\"55\" rx=\"3\" width=\"22\" x=\"385\" y=\"145\"></rect><rect fill=\"#CBD5E1\" height=\"31\" rx=\"3\" width=\"22\" x=\"410\" y=\"169\"></rect><rect fill=\"#2563EB\" height=\"44\" rx=\"3\" width=\"22\" x=\"459\" y=\"156\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"22\" x=\"484\" y=\"171\"></rect></svg>",
"donutSvg": null
},
{
"name": "Farms",
"tagline": "Fields, harvests and buyers.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "FARM",
"items": [
{
"name": "Fields",
"count": "24"
},
{
"name": "Crops",
"count": null
},
{
"name": "Tasks",
"count": "36"
},
{
"name": "Workers",
"count": null
}
]
},
{
"label": "HARVEST",
"items": [
{
"name": "Harvests",
"count": null
},
{
"name": "Storage",
"count": null
},
{
"name": "Quality",
"count": null
}
]
},
{
"label": "SALES",
"items": [
{
"name": "Buyers",
"count": "42"
},
{
"name": "Orders",
"count": "18"
},
{
"name": "Deliveries",
"count": null
}
]
}
],
"label": "AGRICULTURE",
"newButton": "+ New Field",
"headline": "Plan every season, sell every harvest.",
"sub": "Fields and crops, tasks, harvest output, workers, buyers and costs.",
"kpis": [
{
"label": "Harvest",
"value": "38 t",
"note": "This month"
},
{
"label": "Fields",
"value": "24",
"note": "Active"
},
{
"label": "Tasks",
"value": "36",
"note": "This week"
},
{
"label": "Orders",
"value": "18",
"note": "From buyers"
},
{
"label": "Revenue",
"value": "$46K",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Harvest per week",
"legend": [
{
"name": "Tonnes",
"color": "#2563EB"
},
{
"name": "Target",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Fields by crop",
"listCount": "4 today",
"rows": [
{
"initial": "P",
"avatarBg": "#F472B6",
"name": "Potatoes",
"meta": "8 fields",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "T",
"avatarBg": "#60A5FA",
"name": "Tomatoes",
"meta": "6 fields",
"status": "Busy",
"statusFg": "#92400E",
"statusBg": "#FEF3C7"
},
{
"initial": "G",
"avatarBg": "#34D399",
"name": "Grapes",
"meta": "5 fields",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "W",
"avatarBg": "#FBBF24",
"name": "Wheat",
"meta": "5 fields",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "IRRIGATION",
"metric": "Water used",
"value": "-12%",
"color": "#2563EB"
},
{
"label": "WORKERS",
"metric": "On site today",
"value": "46",
"color": "#C2410C"
},
{
"label": "COLD ROOM",
"metric": "Capacity used",
"value": "71%",
"color": "#047857"
}
],
"code": "AG-01",
"industry": "agriculture",
"slug": "farms",
"company": "Bekaa Green Farms",
"chartSvg": "<svg aria-label=\"Harvest per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"20\" x=\"12\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"20\" x=\"34\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"20\" x=\"77\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"51\" rx=\"3\" width=\"20\" x=\"99\" y=\"149\"></rect><rect fill=\"#2563EB\" height=\"86\" rx=\"3\" width=\"20\" x=\"142\" y=\"114\"></rect><rect fill=\"#CBD5E1\" height=\"52\" rx=\"3\" width=\"20\" x=\"164\" y=\"148\"></rect><rect fill=\"#2563EB\" height=\"87\" rx=\"3\" width=\"20\" x=\"207\" y=\"113\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"20\" x=\"229\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"103\" rx=\"3\" width=\"20\" x=\"272\" y=\"97\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"20\" x=\"294\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"114\" rx=\"3\" width=\"20\" x=\"337\" y=\"86\"></rect><rect fill=\"#CBD5E1\" height=\"83\" rx=\"3\" width=\"20\" x=\"359\" y=\"117\"></rect><rect fill=\"#2563EB\" height=\"122\" rx=\"3\" width=\"20\" x=\"402\" y=\"78\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"20\" x=\"424\" y=\"134\"></rect><rect fill=\"#2563EB\" height=\"112\" rx=\"3\" width=\"20\" x=\"467\" y=\"88\"></rect><rect fill=\"#CBD5E1\" height=\"66\" rx=\"3\" width=\"20\" x=\"489\" y=\"134\"></rect></svg>",
"donutSvg": null
},
{
"name": "Agricultural Suppliers",
"tagline": "Farmers, orders and seasons.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Farmers",
"count": "840"
},
{
"name": "Orders",
"count": "126"
},
{
"name": "Field Visits",
"count": "22"
},
{
"name": "Quotes",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Seeds",
"count": null
},
{
"name": "Fertilizers",
"count": null
},
{
"name": "Pesticides",
"count": null
},
{
"name": "Stock Levels",
"count": "8"
}
]
},
{
"label": "FINANCE",
"items": [
{
"name": "Credit",
"count": "64"
},
{
"name": "Collections",
"count": null
}
]
}
],
"label": "AGRICULTURE",
"newButton": "+ New Farmer",
"headline": "Supply every farmer on time, every season.",
"sub": "Farmer accounts, seasonal orders, product stock, field visits and credit.",
"kpis": [
{
"label": "Orders",
"value": "126",
"note": "This week"
},
{
"label": "Farmers",
"value": "840",
"note": "Active"
},
{
"label": "Field visits",
"value": "22",
"note": "This week"
},
{
"label": "Credit out",
"value": "$214K",
"note": "64 farmers"
},
{
"label": "Low stock",
"value": "8",
"note": "Products"
}
],
"layout": "line",
"chartTitle": "Sales per month",
"legend": [
{
"name": "Fertilizers",
"color": "#2563EB"
},
{
"name": "Seeds",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 462",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Sales by product",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Fertilizers",
"value": "38%"
},
{
"color": "#059669",
"name": "Seeds",
"value": "26%"
},
{
"color": "#F59E0B",
"name": "Pesticides",
"value": "22%"
},
{
"color": "#7C3AED",
"name": "Irrigation",
"value": "14%"
}
],
"progress": [],
"minis": [
{
"label": "SEASON",
"metric": "Spring pre-orders",
"value": "86",
"color": "#2563EB"
},
{
"label": "AGRONOMISTS",
"metric": "On field",
"value": "4",
"color": "#C2410C"
},
{
"label": "COLLECTIONS",
"metric": "Due",
"value": "$48K",
"color": "#047857"
}
],
"code": "AG-02",
"industry": "agriculture",
"slug": "agricultural-suppliers",
"company": "AgroPlus Supplies",
"chartSvg": "<svg aria-label=\"Sales per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,114 L104,101 L208,106 L312,101 L416,84 L520,65 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,144 104,116 208,131 312,124 416,97 520,93\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,114 104,101 208,106 312,101 416,84 520,65\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Sales by product breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"37.0 63.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"25.0 75.0\" stroke-dashoffset=\"-13.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.0 79.0\" stroke-dashoffset=\"-39.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"13.0 87.0\" stroke-dashoffset=\"-61.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Nurseries & Plant Shops",
"tagline": "Plants, orders and landscaping.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SALES",
"items": [
{
"name": "Sales",
"count": "72"
},
{
"name": "Wholesale Orders",
"count": "14"
},
{
"name": "Landscaping Jobs",
"count": "6"
},
{
"name": "Customers",
"count": null
}
]
},
{
"label": "STOCK",
"items": [
{
"name": "Plants",
"count": null
},
{
"name": "Pots and Soil",
"count": null
},
{
"name": "Greenhouses",
"count": null
}
]
},
{
"label": "CARE",
"items": [
{
"name": "Watering Schedule",
"count": null
},
{
"name": "Plant Health",
"count": null
}
]
}
],
"label": "AGRICULTURE",
"newButton": "+ New Sale",
"headline": "Healthy plants, full benches, steady orders.",
"sub": "Plant stock, retail and wholesale orders, landscaping jobs and care.",
"kpis": [
{
"label": "Sales today",
"value": "$2,180",
"note": "72 receipts"
},
{
"label": "Wholesale",
"value": "14",
"note": "Orders this week"
},
{
"label": "Plants",
"value": "18,600",
"note": "In stock"
},
{
"label": "Landscaping",
"value": "6",
"note": "Jobs"
},
{
"label": "Losses",
"value": "1.8%",
"note": "This month"
}
],
"layout": "line",
"chartTitle": "Sales per week",
"legend": [
{
"name": "Retail",
"color": "#2563EB"
},
{
"name": "Wholesale",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Stock by type",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Indoor plants",
"value": "34%",
"pct": "34",
"color": "#2563EB"
},
{
"name": "Trees and shrubs",
"value": "28%",
"pct": "28",
"color": "#059669"
},
{
"name": "Flowers",
"value": "22%",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "Herbs and vegetables",
"value": "16%",
"pct": "16",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "GREENHOUSES",
"metric": "Capacity used",
"value": "82%",
"color": "#2563EB"
},
{
"label": "DELIVERY",
"metric": "Orders today",
"value": "11",
"color": "#C2410C"
},
{
"label": "REVIEWS",
"metric": "Customer rating",
"value": "4.9",
"color": "#047857"
}
],
"code": "AG-03",
"industry": "agriculture",
"slug": "nurseries-plant-shops",
"company": "Garden of Eden Nursery",
"chartSvg": "<svg aria-label=\"Sales per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"48\" rx=\"3\" width=\"22\" x=\"13\" y=\"152\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"39\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"42\" rx=\"3\" width=\"22\" x=\"88\" y=\"158\"></rect><rect fill=\"#CBD5E1\" height=\"23\" rx=\"3\" width=\"22\" x=\"113\" y=\"177\"></rect><rect fill=\"#2563EB\" height=\"48\" rx=\"3\" width=\"22\" x=\"162\" y=\"152\"></rect><rect fill=\"#CBD5E1\" height=\"25\" rx=\"3\" width=\"22\" x=\"187\" y=\"175\"></rect><rect fill=\"#2563EB\" height=\"65\" rx=\"3\" width=\"22\" x=\"236\" y=\"135\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"22\" x=\"261\" y=\"171\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"311\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"35\" rx=\"3\" width=\"22\" x=\"336\" y=\"165\"></rect><rect fill=\"#2563EB\" height=\"70\" rx=\"3\" width=\"22\" x=\"385\" y=\"130\"></rect><rect fill=\"#CBD5E1\" height=\"48\" rx=\"3\" width=\"22\" x=\"410\" y=\"152\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"22\" x=\"459\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"55\" rx=\"3\" width=\"22\" x=\"484\" y=\"145\"></rect></svg>",
"donutSvg": null
},
{
"name": "Poultry & Livestock",
"tagline": "Flocks, feed and production.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "FARM",
"items": [
{
"name": "Barns",
"count": "8"
},
{
"name": "Flocks",
"count": null
},
{
"name": "Health Records",
"count": null
},
{
"name": "Vaccinations",
"count": "3"
}
]
},
{
"label": "PRODUCTION",
"items": [
{
"name": "Eggs",
"count": null
},
{
"name": "Broilers",
"count": null
},
{
"name": "Feed",
"count": null
},
{
"name": "Mortality",
"count": null
}
]
},
{
"label": "SALES",
"items": [
{
"name": "Buyers",
"count": "36"
},
{
"name": "Orders",
"count": "22"
},
{
"name": "Deliveries",
"count": null
}
]
}
],
"label": "AGRICULTURE",
"newButton": "+ New Barn",
"headline": "Healthy flocks, full trays, efficient feed.",
"sub": "Flocks and barns, feed, mortality, egg and meat output, and buyers.",
"kpis": [
{
"label": "Eggs",
"value": "86,400",
"note": "Today"
},
{
"label": "Birds",
"value": "42,000",
"note": "8 barns"
},
{
"label": "Mortality",
"value": "0.6%",
"note": "This week"
},
{
"label": "Feed",
"value": "12.4 t",
"note": "This week"
},
{
"label": "Orders",
"value": "22",
"note": "This week"
}
],
"layout": "bars",
"chartTitle": "Eggs per day",
"legend": [
{
"name": "Produced",
"color": "#2563EB"
},
{
"name": "Target",
"color": "#94A3B8"
}
],
"chartTip": "Today · 518",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Barns",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Barn 1 · layers",
"value": "96% laying",
"pct": "96",
"color": "#2563EB"
},
{
"name": "Barn 2 · layers",
"value": "92% laying",
"pct": "92",
"color": "#059669"
},
{
"name": "Barn 3 · broilers",
"value": "Day 34",
"pct": "74",
"color": "#F59E0B"
},
{
"name": "Barn 4 · broilers",
"value": "Day 12",
"pct": "26",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "VACCINES",
"metric": "Due this week",
"value": "3",
"color": "#2563EB"
},
{
"label": "FEED",
"metric": "Days of stock",
"value": "11",
"color": "#C2410C"
},
{
"label": "BUYERS",
"metric": "Supermarkets",
"value": "14",
"color": "#047857"
}
],
"code": "AG-04",
"industry": "agriculture",
"slug": "poultry-livestock",
"company": "Golden Farm Poultry",
"chartSvg": "<svg aria-label=\"Eggs per day trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,120 L87,101 L173,91 L260,82 L347,86 L433,68 L520,49 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,135 87,112 173,116 260,114 347,120 433,103 520,84\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,120 87,101 173,91 260,82 347,86 433,68 520,49\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "NGOs",
"tagline": "Programs, beneficiaries and donors.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "PROGRAMS",
"items": [
{
"name": "Programs",
"count": "8"
},
{
"name": "Beneficiaries",
"count": "4620"
},
{
"name": "Activities",
"count": "36"
},
{
"name": "Volunteers",
"count": null
}
]
},
{
"label": "FUNDING",
"items": [
{
"name": "Donors",
"count": "214"
},
{
"name": "Grants",
"count": "6"
},
{
"name": "Donations",
"count": null
}
]
},
{
"label": "REPORTING",
"items": [
{
"name": "Reports",
"count": "4"
},
{
"name": "Impact",
"count": null
}
]
}
],
"label": "NON-PROFIT",
"newButton": "+ New Program",
"headline": "Prove impact, keep donors close.",
"sub": "Programs, beneficiaries, field activities, grants, donors and reports.",
"kpis": [
{
"label": "Beneficiaries",
"value": "4,620",
"note": "This year"
},
{
"label": "Activities",
"value": "36",
"note": "This month"
},
{
"label": "Grants",
"value": "6",
"note": "Active · $1.2M"
},
{
"label": "Donations",
"value": "$38K",
"note": "This month"
},
{
"label": "Reports",
"value": "4",
"note": "Due to donors"
}
],
"layout": "line",
"chartTitle": "Beneficiaries per month",
"legend": [
{
"name": "Reached",
"color": "#2563EB"
},
{
"name": "Target",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 301",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Programs",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Education support",
"value": "1,420 people"
},
{
"color": "#059669",
"name": "Food aid",
"value": "1,280 people"
},
{
"color": "#F59E0B",
"name": "Health access",
"value": "1,040 people"
},
{
"color": "#7C3AED",
"name": "Livelihoods",
"value": "880 people"
}
],
"progress": [],
"minis": [
{
"label": "VOLUNTEERS",
"metric": "Active",
"value": "148",
"color": "#2563EB"
},
{
"label": "FIELD",
"metric": "Visits this week",
"value": "22",
"color": "#C2410C"
},
{
"label": "BUDGET",
"metric": "Spent",
"value": "64%",
"color": "#047857"
}
],
"code": "NP-01",
"industry": "non-profit",
"slug": "ngos",
"company": "Hand in Hand NGO",
"chartSvg": "<svg aria-label=\"Beneficiaries per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,142 L104,122 L208,129 L312,122 L416,101 L520,108 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,171 104,152 208,141 312,144 416,116 520,124\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,142 104,122 208,129 312,122 416,101 520,108\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Programs breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"29.8 70.2\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"26.4 73.6\" stroke-dashoffset=\"-5.8\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.6 78.4\" stroke-dashoffset=\"-33.2\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"18.2 81.8\" stroke-dashoffset=\"-55.8\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Charities",
"tagline": "Donors, campaigns and aid.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "DONORS",
"items": [
{
"name": "Donors",
"count": "1860"
},
{
"name": "Donations",
"count": "412"
},
{
"name": "Campaigns",
"count": "3"
},
{
"name": "Recurring",
"count": "286"
}
]
},
{
"label": "AID",
"items": [
{
"name": "Families",
"count": "640"
},
{
"name": "Distributions",
"count": "12"
},
{
"name": "Requests",
"count": "28"
}
]
},
{
"label": "TEAM",
"items": [
{
"name": "Volunteers",
"count": null
},
{
"name": "Reports",
"count": null
}
]
}
],
"label": "NON-PROFIT",
"newButton": "+ New Donor",
"headline": "Every donation tracked, every family helped.",
"sub": "Donors, campaigns, donations, families supported and distributions.",
"kpis": [
{
"label": "Donations",
"value": "$54K",
"note": "This month"
},
{
"label": "Donors",
"value": "1,860",
"note": "Total"
},
{
"label": "Recurring",
"value": "286",
"note": "Monthly donors"
},
{
"label": "Families",
"value": "640",
"note": "Supported"
},
{
"label": "Requests",
"value": "28",
"note": "To review"
}
],
"layout": "line",
"chartTitle": "Donations per month",
"legend": [
{
"name": "One-time",
"color": "#2563EB"
},
{
"name": "Recurring",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Campaigns",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Winter warmth",
"value": "$22K of $30K",
"pct": "73",
"color": "#2563EB"
},
{
"name": "Ramadan baskets",
"value": "$18K of $20K",
"pct": "90",
"color": "#059669"
},
{
"name": "School bags",
"value": "$9K of $15K",
"pct": "60",
"color": "#F59E0B"
},
{
"name": "Medical fund",
"value": "$5K of $12K",
"pct": "42",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "RECEIPTS",
"metric": "Sent today",
"value": "64",
"color": "#2563EB"
},
{
"label": "DISTRIBUTIONS",
"metric": "This week",
"value": "3",
"color": "#C2410C"
},
{
"label": "VOLUNTEERS",
"metric": "Active",
"value": "92",
"color": "#047857"
}
],
"code": "NP-02",
"industry": "non-profit",
"slug": "charities",
"company": "Bread of Life Charity",
"chartSvg": "<svg aria-label=\"Donations per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"13\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"44\" rx=\"3\" width=\"22\" x=\"39\" y=\"156\"></rect><rect fill=\"#2563EB\" height=\"82\" rx=\"3\" width=\"22\" x=\"88\" y=\"118\"></rect><rect fill=\"#CBD5E1\" height=\"56\" rx=\"3\" width=\"22\" x=\"113\" y=\"144\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"22\" x=\"162\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"61\" rx=\"3\" width=\"22\" x=\"187\" y=\"139\"></rect><rect fill=\"#2563EB\" height=\"78\" rx=\"3\" width=\"22\" x=\"236\" y=\"122\"></rect><rect fill=\"#CBD5E1\" height=\"40\" rx=\"3\" width=\"22\" x=\"261\" y=\"160\"></rect><rect fill=\"#2563EB\" height=\"74\" rx=\"3\" width=\"22\" x=\"311\" y=\"126\"></rect><rect fill=\"#CBD5E1\" height=\"46\" rx=\"3\" width=\"22\" x=\"336\" y=\"154\"></rect><rect fill=\"#2563EB\" height=\"84\" rx=\"3\" width=\"22\" x=\"385\" y=\"116\"></rect><rect fill=\"#CBD5E1\" height=\"60\" rx=\"3\" width=\"22\" x=\"410\" y=\"140\"></rect><rect fill=\"#2563EB\" height=\"99\" rx=\"3\" width=\"22\" x=\"459\" y=\"101\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"22\" x=\"484\" y=\"153\"></rect></svg>",
"donutSvg": null
},
{
"name": "Associations & Syndicates",
"tagline": "Members, dues and events.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "MEMBERS",
"items": [
{
"name": "Members",
"count": "4280"
},
{
"name": "Applications",
"count": "36"
},
{
"name": "Renewals",
"count": "412"
},
{
"name": "Dues",
"count": null
}
]
},
{
"label": "ACTIVITIES",
"items": [
{
"name": "Events",
"count": "4"
},
{
"name": "Committees",
"count": null
},
{
"name": "Elections",
"count": null
}
]
},
{
"label": "COMMS",
"items": [
{
"name": "Newsletters",
"count": null
},
{
"name": "Requests",
"count": "17"
}
]
}
],
"label": "NON-PROFIT",
"newButton": "+ New Member",
"headline": "Members engaged, dues collected, events full.",
"sub": "Member records, dues and renewals, events, committees and communications.",
"kpis": [
{
"label": "Members",
"value": "4,280",
"note": "Active"
},
{
"label": "Dues collected",
"value": "78%",
"note": "This year"
},
{
"label": "Renewals",
"value": "412",
"note": "Overdue"
},
{
"label": "Applications",
"value": "36",
"note": "New"
},
{
"label": "Events",
"value": "4",
"note": "This month"
}
],
"layout": "bars",
"chartTitle": "Dues per month",
"legend": [
{
"name": "Collected",
"color": "#2563EB"
},
{
"name": "Expected",
"color": "#94A3B8"
}
],
"chartTip": "Today · 469",
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Members by category",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Civil",
"value": "38%",
"pct": "38",
"color": "#2563EB"
},
{
"name": "Mechanical",
"value": "24%",
"pct": "24",
"color": "#059669"
},
{
"name": "Electrical",
"value": "22%",
"pct": "22",
"color": "#F59E0B"
},
{
"name": "Architecture",
"value": "16%",
"pct": "16",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "CERTIFICATES",
"metric": "Issued this month",
"value": "86",
"color": "#2563EB"
},
{
"label": "REQUESTS",
"metric": "Open",
"value": "17",
"color": "#C2410C"
},
{
"label": "EMAILS",
"metric": "Open rate",
"value": "46%",
"color": "#047857"
}
],
"code": "NP-03",
"industry": "non-profit",
"slug": "associations-syndicates",
"company": "Sample Professional Order",
"chartSvg": "<svg aria-label=\"Dues per month trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,110 L87,101 L173,93 L260,78 L347,74 L433,63 L520,63 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,129 87,120 173,114 260,95 347,106 433,78 520,84\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,110 87,101 173,93 260,78 347,74 433,63 520,63\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": null
},
{
"name": "Religious Organizations",
"tagline": "Members, donations and events.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "COMMUNITY",
"items": [
{
"name": "Families",
"count": "920"
},
{
"name": "Members",
"count": null
},
{
"name": "Visits",
"count": "14"
}
]
},
{
"label": "ACTIVITIES",
"items": [
{
"name": "Events",
"count": "6"
},
{
"name": "Classes",
"count": null
},
{
"name": "Volunteers",
"count": null
},
{
"name": "Outreach",
"count": null
}
]
},
{
"label": "GIVING",
"items": [
{
"name": "Donations",
"count": null
},
{
"name": "Pledges",
"count": "48"
},
{
"name": "Receipts",
"count": null
}
]
}
],
"label": "NON-PROFIT",
"newButton": "+ New Family",
"headline": "Serve the community, care for every family.",
"sub": "Members and families, donations, events, volunteers and outreach.",
"kpis": [
{
"label": "Families",
"value": "920",
"note": "Registered"
},
{
"label": "Donations",
"value": "$18K",
"note": "This month"
},
{
"label": "Events",
"value": "6",
"note": "This month"
},
{
"label": "Volunteers",
"value": "84",
"note": "Active"
},
{
"label": "Outreach",
"value": "46",
"note": "Families helped"
}
],
"layout": "bars",
"chartTitle": "Donations per month",
"legend": [
{
"name": "Donations",
"color": "#2563EB"
},
{
"name": "Pledges",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"W1",
"W2",
"W3",
"W4",
"W5",
"W6",
"W7",
"W8"
],
"listTitle": "Activities",
"listCount": "4 today",
"rows": [
{
"initial": "YP",
"avatarBg": "#F472B6",
"name": "Youth programs",
"meta": "34%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "FS",
"avatarBg": "#60A5FA",
"name": "Family support",
"meta": "28%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "C",
"avatarBg": "#34D399",
"name": "Classes",
"meta": "22%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
},
{
"initial": "CE",
"avatarBg": "#FBBF24",
"name": "Community events",
"meta": "16%",
"status": "Normal",
"statusFg": "#047857",
"statusBg": "#ECFDF5"
}
],
"donutRows": [],
"progress": [],
"minis": [
{
"label": "VISITS",
"metric": "Home visits this week",
"value": "14",
"color": "#2563EB"
},
{
"label": "CLASSES",
"metric": "Students",
"value": "126",
"color": "#C2410C"
},
{
"label": "RECEIPTS",
"metric": "Sent",
"value": "212",
"color": "#047857"
}
],
"code": "NP-04",
"industry": "non-profit",
"slug": "religious-organizations",
"company": "Sample Parish Community",
"chartSvg": "<svg aria-label=\"Donations per month bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"59\" rx=\"3\" width=\"20\" x=\"12\" y=\"141\"></rect><rect fill=\"#CBD5E1\" height=\"29\" rx=\"3\" width=\"20\" x=\"34\" y=\"171\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"20\" x=\"77\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"47\" rx=\"3\" width=\"20\" x=\"99\" y=\"153\"></rect><rect fill=\"#2563EB\" height=\"80\" rx=\"3\" width=\"20\" x=\"142\" y=\"120\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"20\" x=\"164\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"91\" rx=\"3\" width=\"20\" x=\"207\" y=\"109\"></rect><rect fill=\"#CBD5E1\" height=\"59\" rx=\"3\" width=\"20\" x=\"229\" y=\"141\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"20\" x=\"272\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"82\" rx=\"3\" width=\"20\" x=\"294\" y=\"118\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"20\" x=\"337\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"69\" rx=\"3\" width=\"20\" x=\"359\" y=\"131\"></rect><rect fill=\"#2563EB\" height=\"101\" rx=\"3\" width=\"20\" x=\"402\" y=\"99\"></rect><rect fill=\"#CBD5E1\" height=\"57\" rx=\"3\" width=\"20\" x=\"424\" y=\"143\"></rect><rect fill=\"#2563EB\" height=\"106\" rx=\"3\" width=\"20\" x=\"467\" y=\"94\"></rect><rect fill=\"#CBD5E1\" height=\"53\" rx=\"3\" width=\"20\" x=\"489\" y=\"147\"></rect></svg>",
"donutSvg": null
},
{
"name": "Municipalities",
"tagline": "Requests, permits and projects.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "CITIZENS",
"items": [
{
"name": "Requests",
"count": "126"
},
{
"name": "Complaints",
"count": "34"
},
{
"name": "Citizens",
"count": null
}
]
},
{
"label": "SERVICES",
"items": [
{
"name": "Permits",
"count": "48"
},
{
"name": "Fees",
"count": null
},
{
"name": "Inspections",
"count": "12"
}
]
},
{
"label": "PROJECTS",
"items": [
{
"name": "Public Works",
"count": "9"
},
{
"name": "Contractors",
"count": null
},
{
"name": "Budget",
"count": null
}
]
}
],
"label": "NON-PROFIT",
"newButton": "+ New Request",
"headline": "Answer every citizen, track every project.",
"sub": "Citizen requests, permits, fees, public works projects and complaints.",
"kpis": [
{
"label": "Requests",
"value": "126",
"note": "This month"
},
{
"label": "Resolved",
"value": "82%",
"note": "Within 7 days"
},
{
"label": "Permits",
"value": "48",
"note": "In process"
},
{
"label": "Projects",
"value": "9",
"note": "Active"
},
{
"label": "Fees",
"value": "$62K",
"note": "Collected this month"
}
],
"layout": "line",
"chartTitle": "Requests per week",
"legend": [
{
"name": "Received",
"color": "#2563EB"
},
{
"name": "Resolved",
"color": "#94A3B8"
}
],
"chartTip": "Dec · 287",
"xLabels": [
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],
"listTitle": "Requests by type",
"listCount": "",
"rows": [],
"donutRows": [
{
"color": "#2563EB",
"name": "Roads and lighting",
"value": "34%"
},
{
"color": "#059669",
"name": "Waste collection",
"value": "28%"
},
{
"color": "#F59E0B",
"name": "Water and drainage",
"value": "22%"
},
{
"color": "#7C3AED",
"name": "Permits",
"value": "16%"
}
],
"progress": [],
"minis": [
{
"label": "INSPECTIONS",
"metric": "This week",
"value": "12",
"color": "#2563EB"
},
{
"label": "BUDGET",
"metric": "Spent",
"value": "58%",
"color": "#C2410C"
},
{
"label": "SATISFACTION",
"metric": "Citizen score",
"value": "4.2",
"color": "#047857"
}
],
"code": "NP-05",
"industry": "non-profit",
"slug": "municipalities",
"company": "Sample City Municipality",
"chartSvg": "<svg aria-label=\"Requests per week trend chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><path d=\"M0,200 L0,142 L104,129 L208,139 L312,129 L416,114 L520,112 L520,200 Z\" fill=\"#2563EB\" fill-opacity=\"0.16\"></path><polyline fill=\"none\" points=\"0,177 104,156 208,154 312,163 416,141 520,125\" stroke=\"#94A3B8\" stroke-dasharray=\"7 6\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\"></polyline><polyline fill=\"none\" points=\"0,142 104,129 208,139 312,129 416,114 520,112\" stroke=\"#2563EB\" stroke-linejoin=\"round\" stroke-width=\"3\" vector-effect=\"non-scaling-stroke\"></polyline></svg>",
"donutSvg": "<svg aria-label=\"Requests by type breakdown\" role=\"img\" viewBox=\"0 0 42 42\"><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F1F5F9\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#2563EB\" stroke-dasharray=\"33.0 67.0\" stroke-dashoffset=\"25.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#059669\" stroke-dasharray=\"27.0 73.0\" stroke-dashoffset=\"-9.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#F59E0B\" stroke-dasharray=\"21.0 79.0\" stroke-dashoffset=\"-37.0\" stroke-width=\"6\"></circle><circle cx=\"21\" cy=\"21\" fill=\"none\" r=\"15.9\" stroke=\"#7C3AED\" stroke-dasharray=\"15.0 85.0\" stroke-dashoffset=\"-59.0\" stroke-width=\"6\"></circle></svg>"
},
{
"name": "Embassies & Consulates",
"tagline": "Appointments, visas and citizens.",
"accent": "#2563EB",
"sideFirst": "Dashboard",
"groups": [
{
"label": "SERVICES",
"items": [
{
"name": "Appointments",
"count": "64"
},
{
"name": "Visa Files",
"count": "186"
},
{
"name": "Passports",
"count": "42"
},
{
"name": "Legalizations",
"count": "58"
}
]
},
{
"label": "CITIZENS",
"items": [
{
"name": "Registered Citizens",
"count": "3840"
},
{
"name": "Emergencies",
"count": "1"
}
]
},
{
"label": "OUTREACH",
"items": [
{
"name": "Events",
"count": null
},
{
"name": "Business Contacts",
"count": null
}
]
}
],
"label": "NON-PROFIT",
"newButton": "+ New Appointment",
"headline": "Every appointment kept, every file processed.",
"sub": "Appointments, visa and passport files, citizen registration and events.",
"kpis": [
{
"label": "Appointments",
"value": "64",
"note": "This week"
},
{
"label": "Visa files",
"value": "186",
"note": "In process"
},
{
"label": "Avg processing",
"value": "9 days",
"note": "Per file"
},
{
"label": "Passports",
"value": "42",
"note": "Ready to collect"
},
{
"label": "Legalizations",
"value": "58",
"note": "This week"
}
],
"layout": "line",
"chartTitle": "Files per week",
"legend": [
{
"name": "Received",
"color": "#2563EB"
},
{
"name": "Processed",
"color": "#CBD5E1"
}
],
"chartTip": null,
"xLabels": [
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],
"listTitle": "Files by service",
"listCount": "",
"rows": [],
"donutRows": [],
"progress": [
{
"name": "Visas",
"value": "52%",
"pct": "52",
"color": "#2563EB"
},
{
"name": "Legalizations",
"value": "24%",
"pct": "24",
"color": "#059669"
},
{
"name": "Passports",
"value": "16%",
"pct": "16",
"color": "#F59E0B"
},
{
"name": "Civil records",
"value": "8%",
"pct": "8",
"color": "#7C3AED"
}
],
"minis": [
{
"label": "NO-SHOWS",
"metric": "Rate",
"value": "6%",
"color": "#2563EB"
},
{
"label": "CITIZENS",
"metric": "Registered",
"value": "3,840",
"color": "#C2410C"
},
{
"label": "EVENTS",
"metric": "National day RSVPs",
"value": "320",
"color": "#047857"
}
],
"code": "NP-06",
"industry": "non-profit",
"slug": "embassies-consulates",
"company": "Sample Consulate",
"chartSvg": "<svg aria-label=\"Files per week bar chart\" preserveAspectRatio=\"none\" role=\"img\" viewBox=\"0 0 520 200\"><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"50\" y2=\"50\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"100\" y2=\"100\"></line><line stroke=\"#E2E8F0\" stroke-width=\"1\" x1=\"0\" x2=\"520\" y1=\"150\" y2=\"150\"></line><rect fill=\"#2563EB\" height=\"49\" rx=\"3\" width=\"22\" x=\"13\" y=\"151\"></rect><rect fill=\"#CBD5E1\" height=\"32\" rx=\"3\" width=\"22\" x=\"39\" y=\"168\"></rect><rect fill=\"#2563EB\" height=\"40\" rx=\"3\" width=\"22\" x=\"88\" y=\"160\"></rect><rect fill=\"#CBD5E1\" height=\"28\" rx=\"3\" width=\"22\" x=\"113\" y=\"172\"></rect><rect fill=\"#2563EB\" height=\"61\" rx=\"3\" width=\"22\" x=\"162\" y=\"139\"></rect><rect fill=\"#CBD5E1\" height=\"38\" rx=\"3\" width=\"22\" x=\"187\" y=\"162\"></rect><rect fill=\"#2563EB\" height=\"68\" rx=\"3\" width=\"22\" x=\"236\" y=\"132\"></rect><rect fill=\"#CBD5E1\" height=\"50\" rx=\"3\" width=\"22\" x=\"261\" y=\"150\"></rect><rect fill=\"#2563EB\" height=\"89\" rx=\"3\" width=\"22\" x=\"311\" y=\"111\"></rect><rect fill=\"#CBD5E1\" height=\"49\" rx=\"3\" width=\"22\" x=\"336\" y=\"151\"></rect><rect fill=\"#2563EB\" height=\"110\" rx=\"3\" width=\"22\" x=\"385\" y=\"90\"></rect><rect fill=\"#CBD5E1\" height=\"73\" rx=\"3\" width=\"22\" x=\"410\" y=\"127\"></rect><rect fill=\"#2563EB\" height=\"122\" rx=\"3\" width=\"22\" x=\"459\" y=\"78\"></rect><rect fill=\"#CBD5E1\" height=\"70\" rx=\"3\" width=\"22\" x=\"484\" y=\"130\"></rect></svg>",
"donutSvg": null
}
];
