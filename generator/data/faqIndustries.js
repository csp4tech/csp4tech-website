// Three questions for each business type in these groups: trading,
// retail, construction, food, healthcare, real estate, manufacturing (2 Jan 2027). Same rules as faqPages.js: no prices, no
// fixed support period. Arabic: ar/faqIndustries.txt.
module.exports = {
  "/industries/retail/bookstores-stationery": [
    { q: "How do we manage thousands of small items?", a: "Group them by type and supplier, and use the barcode for each sale. Count one shelf every week instead of the whole shop once a year." },
    { q: "Can schools and offices buy on account?", a: "Yes. Each one has a price list, a credit limit and a monthly statement. You see who is late before you deliver the next order." },
    { q: "How do we know which books to return to the publisher?", a: "A report shows the titles that did not sell for the period you choose, with the quantity and the supplier. You can prepare the return from this list." },
  ],
  "/industries/retail/clothing-fashion-shops": [
    { q: "How do we decide when to start a sale?", a: "Look at what is left of each collection and how many weeks remain in the season. Reduce the slow sizes first, and keep the full price on what still sells." },
    { q: "Can a customer buy in one branch and exchange in another?", a: "Yes, when the branches use the same system. The employee finds the sale by phone number or receipt, and both stocks are corrected." },
    { q: "Can we reward regular customers?", a: "Yes. You see what each customer buys and how often. You can then invite the best ones to see a new collection first." },
  ],
  "/industries/retail/electronics-stores": [
    { q: "Can we find a warranty without the paper?", a: "Yes. The serial number is saved with the sale. You search by number or by phone, and you see the date and the end of the warranty." },
    { q: "How do we follow a device that is sent for repair?", a: "Each device has a repair file with its state, its cost and the person responsible. The customer can receive a message when it is ready." },
    { q: "What can we do when supplier prices change quickly?", a: "Update the purchase price once, and the system shows the items whose margin is too low. You decide on the new selling price before the next sale." },
  ],
  "/industries/retail/flower-shops": [
    { q: "How do we avoid throwing away flowers?", a: "Record what you throw away each day and why. After a few weeks, you know which flowers to buy less and on which days." },
    { q: "Can we plan deliveries for a busy day?", a: "Yes. Orders are listed by area and time, and each driver sees their own list. You also see early when a time is full." },
    { q: "Can a customer order by WhatsApp and pay by link?", a: "Yes, if a payment service that works in your country can be connected. The message, the card text and the payment stay with the order." },
  ],
  "/industries/retail/furniture-showrooms": [
    { q: "Can we sell a model that is not in stock?", a: "Yes. The sale creates an order to the supplier or the workshop, with the color and size. You follow the expected date and inform the customer if it changes." },
    { q: "How do we plan delivery and assembly?", a: "Each order gets a date, a vehicle and a team. The team sees the address, the floor and the items, and the customer signs on the phone." },
    { q: "Can salespeople follow visitors who did not buy?", a: "Yes. They save the room, the budget and the models that the visitor liked. A reminder tells them when to call." },
  ],
  "/industries/retail/gift-shops": [
    { q: "How do we prepare for a busy gift season?", a: "Look at the sales of the same weeks last year, and order early what sold out. Add the time that your supplier needs, and a small reserve." },
    { q: "Can we sell a box made of several items?", a: "Yes. You sell one box with one price, and the system reduces the stock of each item inside it, and of the packaging." },
    { q: "Can we deliver a gift without showing the price?", a: "Yes. The delivery note has no price, and the invoice goes only to the buyer. The card text is saved with the order." },
  ],
  "/industries/retail/home-decor-shops": [
    { q: "Can we work with interior designers and give them a commission?", a: "Yes. Each sale can have a designer, and the commission is calculated by your rule. You also see which designers bring the most sales." },
    { q: "How do we follow items that arrive in containers?", a: "Each container has its items, its cost and its expected date. Salespeople see what is coming, so they can reserve an item before it arrives." },
    { q: "What do we do with broken pieces?", a: "Record the piece, the reason and a photo. The stock becomes correct, and you see if one supplier or one route causes most of the damage." },
  ],
  "/industries/retail/jewelry-stores": [
    { q: "Can the price follow the gold rate of the day?", a: "Yes. You enter the rate, and the system calculates the price from the weight, the karat and the work. The rate is saved with each sale." },
    { q: "How do we follow a piece that a customer leaves for repair?", a: "Record the weight, photos and the state of the piece in front of the customer. The same file shows who has it and when it is ready." },
    { q: "Who can see the cost and the margin?", a: "Only the people you choose. Salespeople see the selling price and the discount they may give. Managers see the cost and the profit." },
  ],
  "/industries/retail/lighting-stores": [
    { q: "Can we prepare a quote by room?", a: "Yes. The quote lists the items for each room with pictures, quantities and bulbs. The client can approve one room and change another." },
    { q: "How do we know the real cost of imported lights?", a: "Freight, customs and other charges are divided between the items of the shipment. You then set the price from the real cost and not from the supplier's price." },
    { q: "Can we reserve stock for a project?", a: "Yes. Reserved items stay in the warehouse but are not free for other sales. You see the project, the quantity and the delivery date." },
  ],
  "/industries/retail/mobile-phone-accessories": [
    { q: "How do we manage many models of the same cover?", a: "Make one item with its phone models and colors. You then see which model sells and do not order the ones that stay on the shelf." },
    { q: "Can we sell in the shop, online and to other shops?", a: "Yes. All three use the same stock. Shops get a wholesale price, and online customers see the retail price." },
    { q: "How do we follow repairs and spare parts?", a: "Each repair has the phone, the problem, the part used and the price. The part leaves the stock when the technician uses it." },
  ],
  "/industries/retail/pet-shops": [
    { q: "Can we save the details of each animal?", a: "Yes. You save the type, the age and the usual food under the owner's name. The next visit is quicker, and the advice is better." },
    { q: "How do we avoid selling food that is close to its expiry date?", a: "Record the date when you receive the goods. The system shows what expires soon, so you sell it first or offer it at a lower price." },
    { q: "Can we manage grooming appointments too?", a: "Yes. Customers choose a service and a time, and receive a reminder. The products used and the sale stay in the same customer file." },
  ],
  "/industries/retail/shoe-stores": [
    { q: "How do we avoid keeping only the unusual sizes?", a: "Look at sales by size before each order, and move pairs between branches during the season. Most left-over stock comes from ordering the same number of every size." },
    { q: "Can an employee check another branch from their phone?", a: "Yes. They search the model and size, see which branch has it and ask for a transfer while the customer waits." },
    { q: "How do we follow returns and the reasons for them?", a: "Choose a reason for each return, such as size, comfort or damage. If one model returns often, you can speak with the supplier with clear numbers." },
  ],
  "/industries/retail/sports-equipment-stores": [
    { q: "Can we manage large machines and small items together?", a: "Yes. A treadmill has a serial number, a delivery and a warranty. A ball only needs a barcode. Both are in the same stock." },
    { q: "Can we offer maintenance to gyms?", a: "Yes. Each gym has its machines, contract and visits. The system reminds you of the next visit and shows the parts that were changed." },
    { q: "How do we prepare stock for each sports season?", a: "Compare the last two seasons by month and by sport. Order the items with a long delivery time first, and keep money for what sells quickly." },
  ],
  "/industries/retail/supermarkets-mini-markets": [
    { q: "How do we reduce losses from expired products?", a: "Save the expiry date at reception, and check the list of the next 30 days every week. You can move, discount or return the items in time." },
    { q: "Can the system propose what to order?", a: "Yes. It compares the stock with the minimum that you set and prepares a list for each supplier. A person checks it before it is sent." },
    { q: "How do we control the cash in each branch?", a: "Each cashier closes the day with a count. The system compares it with the sales, and the manager sees any difference on the same evening." },
  ],
  "/industries/retail/toy-stores": [
    { q: "How do we plan for the holiday season?", a: "Start from last year's sales and order the best items early, because suppliers also run out. Keep a daily report during the last three weeks." },
    { q: "Can parents make a birthday list?", a: "Yes. The list is saved under a name, and each gift that is bought is marked. Guests do not buy the same toy twice." },
    { q: "Can we find all the customers who bought a toy with a problem?", a: "Yes, when the sale is linked to a customer. You search the item and the dates, and you can send a message to these people only." },
  ],
  "/industries/retail/watch-shops": [
    { q: "Can we follow each watch by its serial number?", a: "Yes. The number shows the purchase, the branch, the sale and the warranty. This also helps when a customer returns after several years." },
    { q: "How do we manage repairs that go to an outside workshop?", a: "Record when the watch leaves, the price that the workshop gives and the promised date. The customer approves the price before the work starts." },
    { q: "Can we remind customers about a service?", a: "Yes. You choose the number of years after the sale, and the system prepares the message. The customer can answer to book a visit." },
  ],
  "/industries/construction/aluminum-glass-workshops": [
    { q: "Can we calculate a quote from the measurements?", a: "Yes, with a small custom calculator. You enter the width, the height, the profile and the glass, and the system gives the price with your rules." },
    { q: "How do we reduce mistakes between the site and the workshop?", a: "The technician enters the measurements and photos on the phone at the site. The workshop reads the same file, and nobody copies numbers from paper." },
    { q: "Can we follow the waste of aluminum and glass?", a: "Yes. Compare the material taken from the stock with the material in the order. A large difference shows a cutting or a measuring problem." },
  ],
  "/industries/construction/architecture-firms": [
    { q: "How do we know if a project is still profitable?", a: "Compare the hours and costs with the fee for each phase. If concept design has used most of the hours, you see it before the next phase." },
    { q: "Can we invoice by project phase?", a: "Yes. Each phase has its percentage and its condition, such as client approval. When the phase is approved, the invoice is ready to check." },
    { q: "How do we make sure everyone uses the last drawing?", a: "Keep the drawings in one project folder with versions. Old versions stay for reference, and the site team opens only the approved one." },
  ],
  "/industries/construction/bathroom-sanitary-showrooms": [
    { q: "Can we sell a full bathroom as one quote?", a: "Yes. You prepare a list with the basin, mixer, shower and accessories, and change any item for the client. The stock of each item is checked." },
    { q: "How do we follow parts under warranty?", a: "The sale keeps the model and the date. When a client calls, you see if the part is covered and if you have it in stock." },
    { q: "Can we deliver one order in several parts?", a: "Yes. Each delivery reduces the order, and the client sees what remains. This is useful when the building is not ready for everything." },
  ],
  "/industries/construction/building-materials-suppliers": [
    { q: "Can we sell the same item by piece, pallet and ton?", a: "Yes. You set how the units convert, and the stock stays correct. The customer sees the unit that they ordered." },
    { q: "How do we control credit for contractors?", a: "Each contractor has a limit and a payment period. A new order waits for approval when the limit is passed, and the salesperson sees the reason." },
    { q: "Can we follow trucks and proof of delivery?", a: "Yes. The driver sees the trips of the day, takes a photo and collects a signature. The invoice can then be sent without waiting for the paper." },
  ],
  "/industries/construction/carpentry-woodwork": [
    { q: "How do we calculate the cost of a custom piece?", a: "Add the wood, the hardware, the hours and the finishing. Save this list, and the next similar piece takes only a few minutes to price." },
    { q: "Can we see which jobs are late in the workshop?", a: "Yes. Each job moves through cutting, assembly, painting and installation. The manager sees the jobs that have waited too long in one step." },
    { q: "How do we manage changes after the client approves?", a: "Record each change with its price and its new date, and ask the client to approve it in writing. The workshop then works from the last version." },
  ],
  "/industries/construction/contractors": [
    { q: "Can we follow progress invoices and retention?", a: "Yes. Each invoice shows the work done, the earlier payments and the amount that the client keeps. The total retention is visible for each project." },
    { q: "How do we stop a project from going over budget?", a: "Divide the budget into parts, such as concrete, steel and labor. Each purchase belongs to one part, and the manager receives a warning before the limit." },
    { q: "Can site engineers request materials from their phones?", a: "Yes. The request goes to the store first and then to purchasing if the item is missing. The engineer sees where the request is." },
  ],
  "/industries/construction/elevator-companies": [
    { q: "How do we plan monthly maintenance visits?", a: "The system creates the visits from each contract and groups them by area. Technicians see their route, and the office sees what was missed." },
    { q: "What happens when somebody is stuck in an elevator?", a: "The call must be answered by phone at once. The system then helps with the address, the elevator file and the nearest technician, and records the time of each step." },
    { q: "Can we follow a new installation and later maintain it?", a: "Yes. The installation project becomes a maintenance file with the same parts, drawings and client. Nothing is entered again." },
  ],
  "/industries/construction/engineering-consultancies": [
    { q: "Can we see who is overloaded next month?", a: "Yes. Planned hours are compared with the free time of each engineer. You can move work or change a date before the deadline is in danger." },
    { q: "How do we follow tenders and their closing dates?", a: "Each tender has its documents, its tasks and a reminder. After the result, you save the reason, so you learn which tenders are worth your time." },
    { q: "Can we record comments from the client and the contractor?", a: "Yes. Each comment has a number, a person and a date for the answer. You can show the full history if there is a disagreement." },
  ],
  "/industries/construction/fireplace-stove-suppliers": [
    { q: "Can we quote the stove, the pipes and the installation together?", a: "Yes. After the site visit, you choose the model and the system proposes the parts that go with it. You adjust the length and the work." },
    { q: "How do we manage the rush before winter?", a: "Call last year's visitors in summer, and give early dates to those who confirm. A calendar shows how many installations each team can do in a week." },
    { q: "Can we follow spare parts for old models?", a: "Yes. Each part is linked to the models that use it. When a client calls, you find the right part from the model that was sold." },
  ],
  "/industries/construction/interior-design-firms": [
    { q: "How do we follow purchases for each client?", a: "Each item has its room, supplier, price and delivery date. You see what is ordered, what has arrived and what still needs approval." },
    { q: "Can we hide our margin from the client?", a: "Yes. The client's offer shows only the selling price. The supplier cost and the margin stay inside your company." },
    { q: "What helps when a project has many small changes?", a: "Write each change as a short extra with a price, and send it for approval the same day. Small changes without a price are often the lost profit." },
  ],
  "/industries/construction/kitchen-design-companies": [
    { q: "Can we follow an order from design to installation?", a: "Yes. Each kitchen passes through measuring, design, approval, production and installation. The client knows the next step, and your team knows who is responsible." },
    { q: "How do we avoid producing the wrong measurements?", a: "Production starts only after two checks: the final measurements at the site and the client's signature on the last drawing. The system stops the order until both are there." },
    { q: "Can we manage appliances from other suppliers?", a: "Yes. Ovens, hoods and sinks are added to the kitchen order with their supplier and date. You see early if one appliance will delay the installation." },
  ],
  "/industries/construction/landscaping-companies": [
    { q: "Can we manage one-time projects and yearly maintenance?", a: "Yes. A project has a budget and an end date. A maintenance contract has regular visits and a monthly invoice. Both can belong to the same client." },
    { q: "How do we follow plants that die after planting?", a: "Record the plant, the supplier, the date and the reason. You see which plants or suppliers cost you the most in replacements." },
    { q: "Can we plan the work around the weather and the season?", a: "Yes. You move the visits of a day to another date in one step, and the crews and clients are informed. Seasonal work can be planned a year ahead." },
  ],
  "/industries/construction/marble-stone-companies": [
    { q: "Can a client reserve a slab that they saw in the yard?", a: "Yes. The slab has a photo, its size and a number. Once it is reserved, nobody else can sell it until the date that you set." },
    { q: "What do we do with the pieces that remain after cutting?", a: "Measure the useful pieces and return them to the stock with a new number. They can then be sold for small jobs and are not forgotten." },
    { q: "How do we price a job with cutting and edges?", a: "The quote adds the stone by square meter, the edges by meter and the holes by piece. With the same rules, two salespeople give the same price." },
  ],
  "/industries/construction/mep-companies": [
    { q: "Can we manage projects and service contracts in one system?", a: "Yes. When a project is delivered, its equipment moves to a service file. The service team sees what was installed and by whom." },
    { q: "How do we follow material on many sites?", a: "Each site is a small store. Material is sent, used and returned with a record, so you know the real cost of each project." },
    { q: "Can technicians close a job on the phone?", a: "Yes. They add photos, the parts used and the client's signature. The office receives the report at once and can prepare the invoice." },
  ],
  "/industries/construction/paint-suppliers": [
    { q: "Can we save the color formula of each client?", a: "Yes. The color code, the base and the size are saved with the sale. The client gets the same color when they return after a year." },
    { q: "Can we calculate how much paint a project needs?", a: "Yes. A small calculator uses the surface, the number of coats and the coverage of the product. The result goes into the quote." },
    { q: "How do we follow sales to shops and to projects?", a: "Keep two customer types with their own prices and payment terms. The report shows the volume and the margin of each one, which are often very different." },
  ],
  "/industries/construction/solar-energy-installers": [
    { q: "How do we move from the site visit to the offer quickly?", a: "The technician saves the consumption, the roof and photos on the phone. You choose a system size, and the offer is prepared with panels, inverter and batteries." },
    { q: "Can we follow warranties for panels, inverters and batteries?", a: "Yes. Each part has its serial number and its own warranty date, because they are not the same. You find them from the client's name." },
    { q: "Can clients pay in several parts?", a: "Yes. You set the payments, for example at order, delivery and start. The team sees if a payment is due before the next step." },
  ],
  "/industries/construction/swimming-pool-contractors": [
    { q: "Can we manage building a pool and its weekly cleaning?", a: "Yes. The building project has steps and payments. After delivery, the same client gets a cleaning plan with visits and a monthly invoice." },
    { q: "How do we prepare for the summer season?", a: "Contact your clients in spring with a fixed list of opening dates. Order pumps, filters and chemicals from last year's quantities." },
    { q: "Can we prove that a visit was done?", a: "Yes. The technician records the time, the measurements and a photo. The client can receive this short report after each visit." },
  ],
  "/industries/food-hospitality/bakeries-pastry-shops": [
    { q: "How do we decide how much to bake each day?", a: "Compare the sales and the left-over of the same weekday. After a month, you have a number for each product and each day." },
    { q: "Can we supply cafés and hotels on account?", a: "Yes. Each one has a standing order, a price list and a monthly invoice. Changes for tomorrow are accepted until the hour that you choose." },
    { q: "What happens to the price when flour or butter becomes more expensive?", a: "The recipe shows the new cost of each product. You see which ones have too little margin and decide on a new price or a smaller size." },
  ],
  "/industries/food-hospitality/beverage-distributors": [
    { q: "How do we follow empty bottles and crates?", a: "Each customer has a balance of crates, separate from the money. The driver records what is delivered and what comes back." },
    { q: "Can we follow the fridges that we lend to shops?", a: "Yes. Each fridge has a number, a place and a photo. You compare it with the sales of the shop and move it if they are too low." },
    { q: "How do we plan the routes of our sales team?", a: "Divide the customers by area and visiting day. The manager sees the visits done, the orders taken and the shops that nobody visited." },
  ],
  "/industries/food-hospitality/cafes-coffee-shops": [
    { q: "Which drinks really make money?", a: "Write the recipe of each drink, with the cup and the milk. The report shows the sales and the margin together, and the most popular drink is not always the best one." },
    { q: "How do we compare our branches fairly?", a: "Look at the sales per hour, the average bill and the cost of staff. A small branch with a low rent can be better than a busy one." },
    { q: "Can staff shifts follow the busy hours?", a: "Yes. You see the orders by hour and plan the shifts from them. Employees receive the plan on their phones and can ask to exchange." },
  ],
  "/industries/food-hospitality/catering-companies": [
    { q: "How do we turn an enquiry into an offer on the same day?", a: "Prepare menus with a price per person. You enter the date, the guests and the place, and the offer needs only small changes." },
    { q: "Can the kitchen receive one list for several events?", a: "Yes. The system adds the ingredients of all the events of the day. Purchasing sees what to buy, and the kitchen sees what belongs to each event." },
    { q: "How do we follow plates, tables and other equipment?", a: "Equipment is booked for an event and counted when it returns. You see what is missing and avoid promising the same tables twice." },
  ],
  "/industries/food-hospitality/cloud-kitchens": [
    { q: "Can we run several brands from one kitchen?", a: "Yes. Each brand has its menu and sales, and they share the ingredients. You see the profit of each brand and not only the total." },
    { q: "How do we check what the delivery apps pay us?", a: "Compare the orders with the payment statement of each app, after commission and refunds. Differences are listed, so you can ask about them in time." },
    { q: "Which number should we watch every day?", a: "The preparation time, together with the cancelled orders. When one grows, the other usually follows, and the ratings go down." },
  ],
  "/industries/food-hospitality/event-venues-wedding-halls": [
    { q: "How do we stop two salespeople from selling the same date?", a: "One calendar shows free, held and confirmed dates. A date can be held for a few days and becomes free again if no deposit arrives." },
    { q: "Can we follow payments until the wedding day?", a: "Yes. Each booking has its payment dates and reminders. The manager sees what must be paid before the event, and not after it." },
    { q: "How do we share the details with our suppliers?", a: "The florist, the band and the photographer receive only their part: the time, the place and the contact. When the plan changes, they get the new version." },
  ],
  "/industries/food-hospitality/food-delivery-businesses": [
    { q: "How do we settle the cash with each driver?", a: "At the end of the shift, the system shows the orders, the amount collected and the driver's share. Any difference is recorded on the same day." },
    { q: "Can restaurants see their orders and payments?", a: "Yes, through a private page. Each restaurant sees its orders, the commission and the next payment, so your team receives fewer calls." },
    { q: "How do we find out why deliveries are late?", a: "Separate the time in three parts: the kitchen, the wait for a driver and the road. Most teams blame the road, but the wait is often longer." },
  ],
  "/industries/food-hospitality/food-manufacturers": [
    { q: "Can we trace a batch from raw material to customer?", a: "Yes. Each batch keeps the supplier lots that were used and the customers who received it. In a recall, you find both lists quickly." },
    { q: "How do we plan production from the orders?", a: "The system compares the orders with the finished stock and shows what to produce. It also checks if the ingredients and packaging are enough." },
    { q: "Should a food factory choose Zoho or Odoo?", a: "For recipes, batches and sales, both can work. If you have many machines and production steps, we usually test Odoo as well. We show you the same batch in both." },
  ],
  "/industries/food-hospitality/guesthouses-airbnb-operators": [
    { q: "How do we organize cleaning between two guests?", a: "A departure creates a cleaning task with the time of the next arrival. The cleaner confirms with photos, and you know that the room is ready." },
    { q: "Can we send each owner a monthly report?", a: "Yes. The report shows the nights, the income, the costs and the amount for the owner. It uses the same records that you work with." },
    { q: "How do we bring guests back without a booking site?", a: "With their permission, keep their details and send a short message before the season in which they came. A direct booking also saves the commission." },
  ],
  "/industries/food-hospitality/hotels": [
    { q: "Can we follow requests from companies and groups?", a: "Yes. Each request has the dates, the rooms, the meeting space and a person responsible. You see the open offers and call before the client chooses another hotel." },
    { q: "How do we make sure a guest request is not forgotten?", a: "The request becomes a task for the right team, with a time limit. If nobody closes it, the duty manager receives a message." },
    { q: "Can purchasing and stock for the kitchen and housekeeping be in one place?", a: "Yes. Each department has its own store and budget, and requests go through the same approval. You compare the cost for each occupied room." },
  ],
  "/industries/food-hospitality/restaurants": [
    { q: "How do we find out where the food cost goes up?", a: "Compare what the recipes should use with what left the stock. The difference comes from portions, waste or missing items, and you see it by ingredient." },
    { q: "Can we take reservations from WhatsApp and the website together?", a: "Yes. Both enter the same list, with the number of guests and the notes. The guest receives a confirmation and a reminder." },
    { q: "Can one owner follow several restaurants?", a: "Yes. One page shows the sales, the food cost and the staff cost of each restaurant. You open a restaurant only when a number looks wrong." },
  ],
  "/industries/logistics/distribution-companies": [
    { q: "Can we control the stock inside each van?", a: "Yes. Each van is a small warehouse. It is loaded in the morning and counted in the evening, and the difference belongs to one person." },
    { q: "How do we follow discounts and supplier promotions?", a: "Each promotion has its dates, items and rules, so it ends by itself. You also see the amount to claim back from the supplier." },
    { q: "Can we see which customers stopped buying?", a: "Yes. The system compares each customer with their usual rhythm. The salesperson receives a list of the ones who are late with an order." },
  ],
  "/industries/logistics/import-export-companies": [
    { q: "How do we follow a shipment from order to arrival?", a: "Each shipment has its order, documents, payments and expected date. When the date changes, sales and the warehouse see it at once." },
    { q: "Can we buy in one currency and sell in another?", a: "Yes. The rate of each transaction is saved, and the exchange difference is shown separately. You see if the profit came from the goods or from the rate." },
    { q: "How do we keep all the documents of one shipment together?", a: "The invoice, packing list, certificate of origin and transport document stay in the shipment file. A list shows what is missing before the goods arrive." },
  ],
  "/industries/logistics/warehouses": [
    { q: "How do we find goods quickly?", a: "Give each place a code, such as row, shelf and level. The system tells the worker where to go, also on their first day." },
    { q: "How do we reduce mistakes in the orders that we send?", a: "Scan each item when it is picked and again when it is packed. The system stops the order if an item or a quantity is wrong." },
    { q: "Can we store goods for several owners?", a: "Yes. The stock of each owner is separate, even on the same shelf. Each one can see their own quantities and movements." },
  ],
  "/industries/logistics/wholesalers": [
    { q: "Can our customers order by themselves?", a: "Yes, through a private page. Each customer sees their own prices, the available items and their old orders, and can repeat one quickly." },
    { q: "How do we manage different prices by quantity?", a: "You set the price for each level, for example 10, 50 and 100 boxes. The right price appears by itself, and a lower one needs approval." },
    { q: "How do we collect late payments without losing the customer?", a: "Send a polite reminder before the date, and a second one after it. The salesperson calls only when needed and sees the full account on the phone." },
  ],
  "/industries/healthcare/dentists": [
    { q: "How do we bring patients back for a regular check-up?", a: "Set the next visit before the patient leaves. If they do not book, the system sends a reminder on the date that you choose." },
    { q: "Can a patient pay for a long treatment in parts?", a: "Yes. You save the total, the payments and their dates. Reception sees what is due when the patient arrives." },
    { q: "How do we follow work that is sent to the dental lab?", a: "Each crown or bridge has its patient, lab and return date. You see what is late before you confirm the next appointment." },
  ],
  "/industries/healthcare/dermatology-clinics": [
    { q: "How do we manage packages of several sessions?", a: "The package shows the sessions paid, used and left. Reception books the next one with the right time between two sessions." },
    { q: "Can we follow creams and products that we sell?", a: "Yes. Each product has its stock and expiry date, and the sale is linked to the patient. You see what to order and what will expire soon." },
    { q: "Which advertising brings us new patients?", a: "Ask each new patient how they heard about you and save the answer. After two months, compare the cost of each source with the visits it brought." },
  ],
  "/industries/healthcare/home-care-nursing": [
    { q: "How do we choose the right nurse for each visit?", a: "Save the skills, the area and the free hours of each nurse. The coordinator sees who fits, and the family can keep the same person when possible." },
    { q: "How does the family know that the visit took place?", a: "The nurse records the arrival and the departure on the phone. The family can receive a short message, without medical details." },
    { q: "Can we calculate salaries and invoices from the same hours?", a: "Yes. The confirmed hours go to the nurse's pay and to the client's invoice, each with its own rate. Nobody adds the hours twice." },
  ],
  "/industries/healthcare/hospitals": [
    { q: "Which department should a hospital start with?", a: "Start with a part that touches many people but not the medical record, such as appointments, complaints or purchasing. A good result there makes the next step easier." },
    { q: "Can the system connect to our hospital program?", a: "Often, yes, if your program allows a connection. We agree with your IT team which data may move, and we send only what is needed." },
    { q: "How do we follow patient complaints until they are closed?", a: "Each complaint has a number, a department and a time limit. Management sees the open ones and the causes that return most often." },
  ],
  "/industries/healthcare/laboratories": [
    { q: "Can doctors and clinics send us requests online?", a: "Yes. They fill in a short form on a private page and see the state of the request. Results stay in your laboratory system." },
    { q: "How do we invoice clinics at the end of the month?", a: "The tests of each clinic are collected during the month with the agreed prices. One invoice is then prepared, with a list to check." },
    { q: "Can we follow the materials used for tests?", a: "Yes. Each material has a batch and an expiry date. The system warns you before the stock is too low or too old." },
  ],
  "/industries/healthcare/medical-clinics": [
    { q: "How do we reduce missed appointments?", a: "Send a reminder the day before, and let the patient confirm or change with one answer. Keep a short waiting list to fill the empty times." },
    { q: "Can several doctors share the same rooms?", a: "Yes. The calendar checks the doctor and the room together, so two visits cannot use the same room at the same time." },
    { q: "Can reception see the appointments without private details?", a: "Yes. Reception sees the name, the time and the payment. Other fields are hidden, and each access is given by role." },
  ],
  "/industries/healthcare/medical-equipment-suppliers": [
    { q: "How do we follow a sale that takes several months?", a: "Write the steps of the hospital: request, demonstration, committee, offer and order. Each step has a next date, so the file is not forgotten." },
    { q: "Can we lend equipment for a trial?", a: "Yes. The device leaves the stock as a loan, with its serial number and return date. You see where each demo device is." },
    { q: "How do we remind clients about maintenance and calibration?", a: "Each installed device has its own plan. The system prepares the visit, and the certificate is saved in the file of the device." },
  ],
  "/industries/healthcare/nutritionists-dietitians": [
    { q: "How do we sell and follow a program of several visits?", a: "The client pays for a program, and each visit reduces the number left. You see who has stopped coming and can send a kind message." },
    { q: "Can we work online with clients in other countries?", a: "Yes. The client books in their own time zone, receives the meeting link and can pay online if a payment service is connected." },
    { q: "How do we save time on repeated messages?", a: "Prepare short messages for the first visit, the preparation and the follow-up. The system sends them at the right time, and you write only the personal ones." },
  ],
  "/industries/healthcare/optical-shops-optometrists": [
    { q: "How do we follow glasses from order to delivery?", a: "Each order has the frame, the lenses, the lab and the promised date. The customer receives a message when the glasses are ready." },
    { q: "Can we remind customers to renew their contact lenses?", a: "Yes. The system knows the number of lenses sold and when they will finish. A message goes out a few days before." },
    { q: "How do we know which frames to order again?", a: "Look at the sales by brand, shape and price for each branch. Return or discount the frames that stay on the wall for a full season." },
  ],
  "/industries/healthcare/pharmaceutical-distributors": [
    { q: "What happens if a batch must be recalled?", a: "You search the batch number and see every pharmacy that received it, with the quantity. You can contact them all from the same list." },
    { q: "How do we follow the visits of our representatives?", a: "Each representative has a plan by area. After the visit, they record the person, the products and the next step on the phone." },
    { q: "Can we sell the oldest stock first?", a: "Yes. The system proposes the batch that expires first when the order is prepared. The warehouse worker confirms it with a scan." },
  ],
  "/industries/healthcare/pharmacies": [
    { q: "How do we avoid running out of common medicines?", a: "Set a minimum for each item and change it with the season. The system prepares a list for the supplier, and the pharmacist checks it." },
    { q: "Can we move stock between our pharmacies?", a: "Yes. You see where the item is and ask for a transfer. Items that will expire soon can go to the branch that sells them faster." },
    { q: "How do we follow what insurance companies owe us?", a: "Each claim has its date, amount and answer. You see the refused ones, the reason and the money that is still expected." },
  ],
  "/industries/healthcare/physiotherapy-centers": [
    { q: "How do we make sure patients finish their sessions?", a: "Book all the sessions on the first day, and watch the ones who miss two in a row. A call at that moment often brings them back." },
    { q: "Can we plan therapists, rooms and machines together?", a: "Yes. A booking checks the three at the same time. You also see which machine or hour is always full." },
    { q: "How do we work with the doctors who send us patients?", a: "Save the doctor's name with each new patient. You can thank them, and send a report when the patient has agreed." },
  ],
  "/industries/healthcare/plastic-surgery-centers": [
    { q: "How do we follow a person between the first question and the decision?", a: "Each request has a coordinator and a next step. Give people time and clear information, and do not send daily messages." },
    { q: "Can we plan the surgeon, the room and the team?", a: "Yes. The date is confirmed only when all of them are free and the required papers are complete. The coordinator sees what is missing." },
    { q: "Who can open the photos of patients?", a: "Only the roles that you choose, and not reception or marketing. A photo is used in public only with a separate written agreement." },
  ],
  "/industries/healthcare/psychologists-therapists": [
    { q: "Can clients book without speaking to anyone?", a: "Yes. They choose a time on a private page and receive a confirmation. The message can be neutral and need not mention the type of visit." },
    { q: "Where should session notes be kept?", a: "In your clinical record system, if you have one. The CRM is for bookings, payments and contact details. We help you keep the two apart." },
    { q: "How do we manage late cancellations fairly?", a: "Show your rule before the booking is confirmed, and send a reminder early enough to change. The system then applies the same rule to everyone." },
  ],
  "/industries/healthcare/radiology-imaging": [
    { q: "How do we give patients the right preparation instructions?", a: "Your medical team writes one text for each examination. The system sends the right one with the appointment, in Arabic or English." },
    { q: "Can we see which doctors send us patients?", a: "Yes. The report shows the number of examinations by doctor and by type. You notice early when a doctor stops sending patients." },
    { q: "Does the CRM store the images?", a: "No. Images stay in your imaging system. The CRM manages the appointment, the payment, the delivery date and the follow-up." },
  ],
  "/industries/healthcare/skincare-aesthetic-clinics": [
    { q: "How do we follow the quantity used in each treatment?", a: "Each treatment records the product, the batch and the quantity. You compare it with the stock and see the real cost of the service." },
    { q: "Can we sell gift cards and memberships?", a: "Yes. Each card has a balance and an end date. Reception sees both when the client books or pays." },
    { q: "When is the right time to contact a client again?", a: "It depends on the treatment. You set the number of weeks for each service, and the system prepares one message, not a series of offers." },
  ],
  "/industries/healthcare/veterinary-clinics": [
    { q: "Can owners receive vaccination reminders?", a: "Yes. The next date is saved for each animal. The owner receives one message, even when two pets are due in the same week." },
    { q: "How do we manage emergencies and booked visits together?", a: "Keep a few free times each day for emergencies. When one arrives, reception sees which visits can move and informs the owners." },
    { q: "Can we sell food and medicine in the same system?", a: "Yes. The sale is added to the visit, and the stock is reduced. You see the income from care and from products separately." },
  ],
  "/industries/real-estate/co-working-spaces": [
    { q: "How do we invoice members every month?", a: "The membership creates the invoice, and extra services such as meeting rooms are added. A reminder goes to members who have not paid." },
    { q: "How do we know how full the space will be next month?", a: "The system shows the contracts that end, the new ones and the free desks. You start to offer a place before it is empty." },
    { q: "Can a visitor book a tour from the website?", a: "Yes. The visitor chooses a time, and the request enters the CRM. After the tour, your team sends an offer and follows the answer." },
  ],
  "/industries/real-estate/facility-management": [
    { q: "How do people in the building report a problem?", a: "They scan a code on the wall or open a page, choose the place and add a photo. The request goes to the right team with its priority." },
    { q: "Can we plan maintenance before something breaks?", a: "Yes. Each machine has a plan by date or by hours of use. You compare planned work with urgent repairs, and the urgent share should go down." },
    { q: "How do we control outside companies?", a: "Each one has its contract, its visits and its results. You approve the invoice after you see the signed work and the photos." },
  ],
  "/industries/real-estate/property-developers": [
    { q: "How do we stop two salespeople from selling the same unit?", a: "Each unit has one state: free, reserved or sold. A reservation has an end date, and everybody sees the change immediately." },
    { q: "Can we follow sales made by outside agents?", a: "Yes. An agent registers the client first, so there is no argument later. The commission is calculated after the buyer pays the agreed part." },
    { q: "How do we manage remarks at the handover of a unit?", a: "The team records each remark with a photo and a room. The contractor receives the list, and the buyer signs when everything is finished." },
  ],
  "/industries/real-estate/property-management-companies": [
    { q: "How do we follow contracts that will end soon?", a: "The system shows them 90 days before the end, or the period that you choose. You discuss the renewal early and avoid an empty apartment." },
    { q: "Can tenants pay and send requests online?", a: "Yes. A private page shows their invoices and requests. Online payment depends on the services that work in your country." },
    { q: "How do we divide shared costs between the apartments?", a: "You set the rule once, by surface or by equal share. Each bill for the lift, the guard or the generator is then divided in the same way." },
  ],
  "/industries/real-estate/real-estate-agencies": [
    { q: "How fast do we need to answer a request from a property site?", a: "As fast as possible, because the person often writes to several agencies. The system gives the request to one agent and sends a first message at once." },
    { q: "Can we keep owners informed about their property?", a: "Yes. A short weekly report shows the visits, the comments and the offers. It also helps when you need to discuss the price." },
    { q: "How do we share a commission between two agents?", a: "Write the rule before the sale, for example one part for the listing and one for the buyer. The system calculates it from the final price." },
  ],
  "/industries/manufacturing/chemical-detergent-producers": [
    { q: "Can we protect our formulas?", a: "Yes. Only the people you choose can open a formula. Production workers see the quantities for their batch, and changes are recorded." },
    { q: "Can one product be sold in several sizes?", a: "Yes. You produce the liquid once and fill bottles or gallons. The stock shows the liquid, the packaging and each finished size." },
    { q: "How do we record quality checks for a batch?", a: "You define the checks and the accepted limits. The batch cannot be sold until the responsible person approves the results." },
  ],
  "/industries/manufacturing/factories": [
    { q: "How do we know the real cost of a product?", a: "Add the materials, the hours, the energy and the waste of each order. Compare it with the planned cost, and check the largest difference first." },
    { q: "Can sales promise a correct delivery date?", a: "Yes, when sales can see the stock and the production plan. They give a date from real capacity and not from hope." },
    { q: "How do we follow why a machine stops?", a: "The operator chooses a reason on a tablet, such as repair, material or cleaning. After a month, you see which reason costs the most hours." },
  ],
  "/industries/manufacturing/metal-workshops": [
    { q: "Can we calculate the weight and the price automatically?", a: "Yes, with a small calculator. You enter the shape, the length and the thickness. The quote uses the weight, the price of the day and the work." },
    { q: "How do we follow several small jobs at the same time?", a: "Each job has a card with its drawing and steps. A board shows what is being cut, welded or painted, and which job is late." },
    { q: "What do we do with leftover metal?", a: "Save useful pieces with their size and place, so a worker can look there before cutting a new sheet. Record the rest as scrap with its weight." },
  ],
  "/industries/manufacturing/packaging-companies": [
    { q: "How do we repeat an old order without mistakes?", a: "Copy the approved order with its size, material, colors and print file. Your team checks only what the customer wants to change." },
    { q: "Can we quote different quantities quickly?", a: "Yes. The preparation cost is fixed, and the material follows the quantity. The offer can show three quantities, so the customer sees the saving." },
    { q: "Can we keep stock for a customer and deliver it in parts?", a: "Yes. The goods are reserved in the customer's name. Each delivery reduces the quantity, and you see when to produce again." },
  ],
  "/industries/manufacturing/plastic-manufacturers": [
    { q: "Can we reuse plastic waste and follow it?", a: "Yes. Ground material returns to the stock as its own item. You see how much is used again and how much is lost." },
    { q: "How do we choose which order runs on which machine?", a: "Save which molds fit each machine and the time needed to change them. Group orders with the same color or mold to lose less time." },
    { q: "What can we do when raw material prices change?", a: "Link each product to its weight of material. When the price changes, you see the new cost of every product and which offers must be updated." },
  ],
  "/industries/manufacturing/printing-presses": [
    { q: "How do we price a printing job in the same way each time?", a: "A calculator uses the paper, the size, the colors, the quantity and the finishing. Every salesperson gives the same price, and you see the margin." },
    { q: "How do we manage urgent jobs?", a: "The plan shows which jobs can move and which cannot. You see the effect before you accept, and you can add a price for urgent work." },
    { q: "Can we follow paper stock by job?", a: "Yes. Paper is reserved when the job is confirmed. After printing, the quantity used and the waste are recorded on the same job." },
  ],
  "/industries/manufacturing/textile-garment-manufacturers": [
    { q: "How do we manage colors and sizes in one order?", a: "The order has a table with sizes and colors. Cutting, sewing and packing use the same table, so the totals agree at each step." },
    { q: "How do we follow fabric from the roll to the finished piece?", a: "Each roll has its color lot and length. You compare the planned consumption with the real one, and keep one lot for the same order." },
    { q: "Can we give work to outside workshops and control it?", a: "Yes. You record the pieces sent, returned and refused, with the date and the price. The workshop is paid only for accepted pieces." },
  ],
};
