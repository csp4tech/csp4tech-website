// Three questions for each business type page (all groups, 2 Jan 2027). Same rules as faqPages.js: no prices, no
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
  "/industries/agriculture/agricultural-suppliers": [
    { q: "Can farmers buy now and pay after the harvest?", a: "Yes. Each farmer has a credit limit and a payment date linked to the season. You see the total that is due after each harvest." },
    { q: "How do we prepare stock for the planting season?", a: "Use last year's sales by crop and by month. Order seeds and fertilizers early, and watch the expiry dates of what remains." },
    { q: "Can we see which product was sold for which crop?", a: "Yes. The sale can keep the crop and the surface. Your team then gives better advice at the next visit and knows what to offer." },
  ],
  "/industries/agriculture/farms": [
    { q: "How do we know the cost of each crop?", a: "Record seeds, water, fertilizer and labor on the field where they are used. At harvest, you divide the cost by the quantity." },
    { q: "Can workers record the harvest in the field?", a: "Yes. They enter the field, the crates and the weight on a phone. If the signal is weak, test the form without internet first." },
    { q: "Can we follow sales to markets and to fixed buyers?", a: "Yes. Each buyer has a price and a quality. You compare what each channel really pays after transport and returns." },
  ],
  "/industries/agriculture/nurseries-plant-shops": [
    { q: "How do we manage plants that grow and change price?", a: "Each plant type has sizes, and a group moves to the next size with a new price. The stock stays correct without new items." },
    { q: "Can we sell to landscapers and to families?", a: "Yes. Landscapers get a trade price and an account, and families pay the shop price. Both use the same stock." },
    { q: "How can we help customers after the sale?", a: "Send a short care message for the plant that they bought, and another at the change of season. Fewer plants die, and people return." },
  ],
  "/industries/agriculture/poultry-livestock": [
    { q: "How do we follow feed and its cost?", a: "Record the feed for each barn every day. The report compares it with the weight or the eggs, so you see which barn costs more." },
    { q: "Can we plan vaccinations and medicine?", a: "Yes. Your veterinarian gives the plan, and the system reminds the team. Each treatment is recorded with its date and batch." },
    { q: "Can we follow a group from arrival to sale?", a: "Yes. The group keeps its number, feed, treatments, losses and sale. At the end, you see its profit." },
  ],
  "/industries/automotive/auto-repair-garages": [
    { q: "How do we find the history of a car quickly?", a: "Search the plate number. You see the earlier repairs, the parts, the mileage and the advice that the customer did not follow." },
    { q: "Can we see which cars are waiting for parts?", a: "Yes. Each car has a state, and the missing part shows its supplier and date. You call the customer before they call you." },
    { q: "How do we remind customers about an oil change?", a: "The system uses the last date and the usual mileage. It sends one message when the service is near." },
  ],
  "/industries/automotive/car-dealerships": [
    { q: "How do we follow a buyer after the test drive?", a: "Save the model, the color, the budget and the reason for waiting. The salesperson gets a reminder and calls with a real answer." },
    { q: "Can we manage a trade-in car in the same deal?", a: "Yes. The old car has its value, photos and papers. The value is taken from the price, and the car enters your used stock." },
    { q: "Can sales and the service center share the customer?", a: "Yes. The service team sees the sale and the warranty. Sales sees when a car is old enough to offer a new one." },
  ],
  "/industries/automotive/car-rental-companies": [
    { q: "How do we avoid giving the same car to two customers?", a: "One calendar shows each car as booked, out or in service. A new booking is refused when the dates cross." },
    { q: "How do we follow deposits and fines?", a: "The deposit stays on the contract until the return. A fine is linked to the driver by the date and the plate, and then added to the invoice." },
    { q: "Which cars should we sell and replace?", a: "Compare the income of each car with its repairs and the days without rent. The result is clearer than its age alone." },
  ],
  "/industries/automotive/car-wash-detailing": [
    { q: "How do we reduce waiting at busy hours?", a: "Let customers book a time for long services, and keep other places for quick washes. The screen shows the real waiting time." },
    { q: "Can we follow the chemicals used for each car?", a: "Yes. Each service has a standard quantity. If the stock goes down faster than the number of cars, you check why." },
    { q: "Can companies wash their cars on one monthly invoice?", a: "Yes. The plates of the company are saved. Each wash is added to its account, and the invoice shows the details." },
  ],
  "/industries/automotive/fleet-management-companies": [
    { q: "How do we know the cost of each vehicle per kilometer?", a: "Add fuel, repairs, tires and insurance, and divide by the distance. A vehicle that is far above the others needs attention." },
    { q: "Can we follow licences, insurance and inspections?", a: "Yes. Each document has an end date and a person responsible. The reminder comes early enough to plan a day without the vehicle." },
    { q: "Can drivers report a problem from the road?", a: "Yes. They send a photo and the place when the vehicle is parked. The workshop answers and records the repair in the vehicle file." },
  ],
  "/industries/automotive/spare-parts-shops": [
    { q: "How do we handle one part with several brands?", a: "Link the original number with its alternatives. The seller sees the prices and the stock of each one and explains the difference." },
    { q: "Can garages order from us on account?", a: "Yes. Each garage has its discount, limit and statement. Orders by WhatsApp can be saved in the same customer file." },
    { q: "What do we do with parts that never sell?", a: "Make a list of parts without a sale in the last 12 months. Return them, offer them to other shops or reduce the price, and do not order them again." },
  ],
  "/industries/automotive/tire-shops": [
    { q: "Can we store the tires of customers between seasons?", a: "Yes. Each set has a label, a place and the owner's plate. You find it in a minute when the customer returns." },
    { q: "How do we follow the production date of our tires?", a: "Save the week and year when you receive them. The system proposes the oldest ones first and shows those that are getting old." },
    { q: "Can we offer tires, fitting and balancing together?", a: "Yes. The offer adds the work to the set automatically. The customer sees one price, and you see the margin of each part." },
  ],
  "/industries/automotive/used-car-showrooms": [
    { q: "How do we know which cars stay too long?", a: "The list shows the days since each car arrived. Decide a limit, and then reduce the price or move the car to another place." },
    { q: "Can we publish cars on our website from the system?", a: "Yes. The photos, the details and the price are entered once. When the car is sold, it disappears from the website." },
    { q: "How do we keep the papers of each car complete?", a: "Each car has a list of required documents. The sale cannot be closed while one is missing, so there is no surprise on delivery day." },
  ],
  "/industries/beauty/barbershops": [
    { q: "Can a customer always get the same barber?", a: "Yes. The customer chooses the barber when booking, and the usual style is saved. If the barber is away, the system offers another day." },
    { q: "How do we calculate commissions and tips?", a: "Each service is linked to one barber. The commission follows your rule, and tips are kept apart from the shop's income." },
    { q: "How do we fill the quiet days?", a: "Look at the empty hours of the last month. Send an offer only for these hours, and only to customers who have not visited for some weeks." },
  ],
  "/industries/beauty/beauty-salons": [
    { q: "How do we save the color formula of a client?", a: "The stylist writes the products and the quantities after the visit. Another stylist can then repeat the same color." },
    { q: "Can we avoid empty places when someone cancels?", a: "Keep a list of clients who want an earlier time. When a place becomes free, the system sends them a message, and the first answer gets it." },
    { q: "Do our products and services use the same bill?", a: "Yes. The service and the shampoo are paid together. The report separates them, because their costs and commissions are different." },
  ],
  "/industries/beauty/cosmetics-skincare-brands": [
    { q: "How do we follow sales in shops that resell our brand?", a: "Each shop sends its sales or its stock, and you compare it with your deliveries. You see where products sell and where they only stay on the shelf." },
    { q: "Can we follow testers and free samples?", a: "Yes. They leave the stock with a reason and a person. The cost goes to marketing and not to sales." },
    { q: "What should we prepare before we launch a product?", a: "The price for each channel, the stock for two months, the photos and the texts. One list with dates and owners keeps the launch on time." },
  ],
  "/industries/beauty/laser-hair-removal-centers": [
    { q: "How do we keep the right time between two sessions?", a: "Your specialist sets the number of weeks for each area. The calendar does not offer an earlier date, and the client gets a reminder." },
    { q: "Can we see how much each machine is used?", a: "Yes. Each session is linked to a machine. You see the use, plan the maintenance and know when a second machine is worth it." },
    { q: "What happens when a client buys a package and stops coming?", a: "The system shows the unused sessions and the last visit. One friendly message is often enough to bring her back." },
  ],
  "/industries/beauty/nail-studios": [
    { q: "How long should we plan for each service?", a: "Measure the real time of each technician for two weeks. Use these numbers in the calendar, and the delays at the end of the day will fall." },
    { q: "Can clients send a photo of the design before the visit?", a: "Yes. The photo is added to the booking. You plan the right time and price, and the colors are ready." },
    { q: "Can we ask for a deposit on busy days?", a: "Yes, if you connect a payment service that works in your country. You choose the days and the services, and the rule is shown before the booking." },
  ],
  "/industries/beauty/perfume-shops": [
    { q: "Can we mix perfumes and follow the ingredients?", a: "Yes. The recipe of each mix reduces the oil, the alcohol and the bottle from the stock. You see the real cost of each size." },
    { q: "How do we remember what each customer likes?", a: "Save the perfumes that the customer bought and the ones they tried. At the next visit, or before a holiday, you propose something close." },
    { q: "How do we follow testers in each branch?", a: "Move one bottle from the sales stock to testers and record the date. You can compare the use between branches." },
  ],
  "/industries/beauty/spas": [
    { q: "Can hotel guests and local members use the same calendar?", a: "Yes. Each group has its price and its way to pay. You can keep some hours for members on busy days." },
    { q: "How do we give therapists a fair number of treatments?", a: "The system shows the hours of each therapist for the week. Reception can offer the one with fewer treatments when the guest has no preference." },
    { q: "Can we sell a full day with several treatments?", a: "Yes. One booking holds the treatments, the rooms and a break for lunch in the right order. The guest sees one plan and one price." },
  ],
  "/industries/education/driving-schools": [
    { q: "Can students book lessons by themselves?", a: "Yes. They see the free hours of their instructor and the lessons left. A late cancellation follows the rule that you set." },
    { q: "How do we plan cars and instructors together?", a: "Each lesson needs one instructor and one car of the right type. The calendar checks both, and also the service days of the car." },
    { q: "How do we know if a student is ready for the test?", a: "The instructor marks each skill after the lesson. You see what is missing before the test is booked." },
  ],
  "/industries/education/language-institutes": [
    { q: "How do we place a new student in the right class?", a: "The student takes a short test online. The result goes to the file, and you see the classes of that level with free places." },
    { q: "When should we open or close a class?", a: "Set the number of students that covers the cost. The list shows each class and how many are missing, one week before the start." },
    { q: "How do we bring students to the next level?", a: "Contact them two weeks before the end, while they still come to class. Show the next dates, because it is easier than bringing them back later." },
  ],
  "/industries/education/music-art-schools": [
    { q: "How do we manage private lessons and groups?", a: "Both are in one calendar with the teacher, the room and the student. Each type has its own price and its own rule for missed lessons." },
    { q: "Can we organize the yearly concert in the system?", a: "Yes. Make it a project with the students, the pieces, the practice times and the tickets. Parents receive one clear plan." },
    { q: "How do we calculate what we pay each teacher?", a: "The confirmed lessons are counted by type and length. The teacher sees the same list before the payment, so there is less discussion." },
  ],
  "/industries/education/nurseries-daycare": [
    { q: "How do we make sure a child leaves with the right person?", a: "The file has the names and photos of the people allowed. Staff must still check the person at the door each time." },
    { q: "Can we keep allergies and medical notes visible to staff?", a: "Yes. The parents give the information, and the staff responsible for the child see it first. Also keep a printed list in the kitchen." },
    { q: "How do we plan places for next year?", a: "The system shows how many children move up by age and how many places become free. The waiting list is in order of date." },
  ],
  "/industries/education/online-course-creators": [
    { q: "How do we know why students do not finish a course?", a: "Look at the lesson where most of them stop, and ask five of them why. The problem is often one long lesson and not the whole course." },
    { q: "Can a student pay in installments?", a: "Yes, with a payment service that supports it in your country. If a payment fails, the student receives a message before the access stops." },
    { q: "What should we do with people who ask but do not buy?", a: "Save the subject that interests them, and send one useful free lesson. Ask for their permission first, and write again only when you have something new." },
  ],
  "/industries/education/schools": [
    { q: "How do parents receive information without many WhatsApp groups?", a: "Messages are sent by class, by bus or by activity. Each parent receives only what concerns their child." },
    { q: "Can families with several children have one account?", a: "Yes. The family sees one statement with the fees, discounts and payments of each child. The accounting office answers fewer calls." },
    { q: "Which information should we keep private?", a: "Family situation, health and fees. Teachers see what they need for the class, and only a few people see the rest." },
  ],
  "/industries/education/training-centers": [
    { q: "How do we sell training to companies?", a: "Each company has its contact, its needs and the employees trained. You see who needs a renewal and can send an offer with dates." },
    { q: "Can we manage trainers who work with us sometimes?", a: "Yes. Save their subjects, prices and free dates. The confirmed days go to their payment automatically." },
    { q: "How do we measure if a course was useful?", a: "Ask two questions on the last day and one more after a month. The second answer tells you if people use what they learned." },
  ],
  "/industries/education/tutoring-centers": [
    { q: "How do we match a student with a tutor?", a: "Save the subject, the level, the language and the free hours of each tutor. The system proposes the ones who fit, and you choose." },
    { q: "Can we prepare for the busy weeks before exams?", a: "Yes. Last year's bookings show the weeks and the subjects. Ask tutors for extra hours early, and give places to regular students first." },
    { q: "How do we manage prepaid hours?", a: "Each lesson reduces the balance. The parents receive a message when two lessons are left, so the lessons do not stop suddenly." },
  ],
  "/industries/education/universities": [
    { q: "How do we answer thousands of questions before registration?", a: "Put the common answers on a page and in a chat assistant. Questions about one person's file go to an employee, with the history." },
    { q: "Can we follow students from the school visit to registration?", a: "Yes. Each student keeps the source, the major and the last contact. You see which schools and events bring students who really register." },
    { q: "Can the system stay in touch with graduates?", a: "Yes, with their permission. Save the faculty, the year and the work field, and invite them to events that fit." },
  ],
  "/industries/field-services/ac-installation-maintenance": [
    { q: "How do we send the right technician with the right parts?", a: "The request keeps the model and the problem. You see who knows this type and which parts are in the van." },
    { q: "Can we sell yearly contracts to our old customers?", a: "Yes. List the customers whose warranty ends in the next months. An offer at this moment is more useful than a general advertisement." },
    { q: "How do we quote several units in one building?", a: "The technician saves each room with its size and photos. The quote lists the units, pipes and work by floor." },
  ],
  "/industries/field-services/cleaning-companies": [
    { q: "How do we replace an employee who is absent?", a: "You see who is free, who is near and who knows the place. The client gets the new name before the team arrives." },
    { q: "How do we know if a contract makes money?", a: "Compare the monthly price with the hours, the products and the transport. Many contracts lose money slowly, when the work grows and the price does not." },
    { q: "Can one-time and regular jobs be planned together?", a: "Yes. Regular visits fill the calendar first, and single jobs use the free times. You see at once if you can accept a new one." },
  ],
  "/industries/field-services/generator-electricity-providers": [
    { q: "How do we collect payments from many subscribers?", a: "Each collector has a list by street and records the payment on the phone. The subscriber gets a receipt, and the office sees the cash to receive." },
    { q: "Can we follow diesel and the cost of each kilowatt hour?", a: "Yes. Compare the liters used with the production and the meters. A sudden difference shows a loss or a wrong reading." },
    { q: "How do we tell subscribers about a planned stop?", a: "Choose the area or the line, and only these people receive the message. Send a second one when the power is back." },
  ],
  "/industries/field-services/laundry-dry-cleaning": [
    { q: "Can we offer pickup and delivery at home?", a: "Yes. The customer chooses a time, and the driver gets a route. Each bag is counted at the door and confirmed by message." },
    { q: "How do we work with hotels and restaurants?", a: "Each one has a price by piece or by kilo, a pickup plan and a monthly invoice. The counted pieces are the same on both sides." },
    { q: "How do we avoid discussions about old stains?", a: "Take a photo and write a note at reception, in front of the customer. It is saved with the item and protects both sides." },
  ],
  "/industries/field-services/maintenance-repair-companies": [
    { q: "How do we decide which job comes first?", a: "Use three levels: danger, no service and normal. Each level has a time limit, and the list changes its order automatically." },
    { q: "Can we give the price before the technician goes?", a: "For common work, yes, from a price list. For other work, you give the visit cost and send the full price after the check." },
    { q: "How do we reduce second visits?", a: "Write the reason each time a technician must return. Most of them come from a missing part or an unclear request, and both can be corrected." },
  ],
  "/industries/field-services/pest-control": [
    { q: "Can we follow the products that we use at each site?", a: "Yes. The technician records the product, the quantity and the place. Follow the safety rules of the product and of your country." },
    { q: "How do we plan follow-up treatments?", a: "The second visit is created with the first one. The client confirms the date, and the technician sees what was found before." },
    { q: "Can restaurants and hotels see their reports?", a: "Yes. A private page keeps the visits, photos and certificates. They are ready when an inspector asks for them." },
  ],
  "/industries/field-services/security-guarding": [
    { q: "How do we plan guards for many sites?", a: "Each site has its hours and the skills needed. The plan shows an empty shift early and warns you when a guard works too many hours." },
    { q: "How are incidents reported to the client?", a: "The guard writes a short report with the time and photos. A supervisor checks it, and the client receives it the same day." },
    { q: "Can we follow licences and training of guards?", a: "Yes. Each document has an end date. A guard with an expired licence is not proposed for a new shift." },
  ],
  "/industries/field-services/water-gas-delivery": [
    { q: "Can customers repeat their usual order quickly?", a: "Yes. One WhatsApp message or one click is enough, because the address and the quantity are saved." },
    { q: "How do we plan the trucks each day?", a: "Orders are grouped by area and by the load of the truck. The driver sees the list and marks each delivery." },
    { q: "Can we know who will need a delivery soon?", a: "Yes. The system uses the usual number of days between two orders. You send a question before the customer calls someone else." },
  ],
  "/industries/finance/banks": [
    { q: "Does a CRM replace our core banking system?", a: "No. Accounts and payments stay in the core system. The CRM follows requests, visits, offers and complaints around the client." },
    { q: "How do we start without moving sensitive data?", a: "Begin with new requests and company visits, and agree the list of fields with your compliance team. Nothing else enters the system." },
    { q: "Can we see where a loan request is waiting?", a: "Yes. Each step has a person and a time limit. The branch can answer the client without calling three departments." },
  ],
  "/industries/finance/investment-firms": [
    { q: "How do we prepare for a client meeting?", a: "One page shows the last notes, the open questions and the documents. The adviser writes the decisions after the meeting on the same page." },
    { q: "Can we follow client documents that must be renewed?", a: "Yes. Identity papers, forms and risk profiles have a date. The adviser gets a reminder, and the compliance team sees what is late." },
    { q: "Does the system give investment advice?", a: "No. It organizes clients, meetings and documents. Your licensed advisers make the recommendations, and the system records them." },
  ],
  "/industries/finance/microfinance-institutions": [
    { q: "How do we see late payments early?", a: "The officer sees who is one day late, and not only one month. A quick visit or call often solves the problem while it is small." },
    { q: "Can we manage group loans?", a: "Yes. The group and each member have their own record. You see the payment of the group and who still owes their part." },
    { q: "How do we report to our donors or investors?", a: "The report uses the same records as the daily work: loans, women, regions and repayment. You do not prepare separate Excel files." },
  ],
  "/industries/finance/money-transfer-exchange": [
    { q: "How do we follow agents and their balances?", a: "Each agent has a limit, a daily balance and a contact person. You see early who needs money or has passed the limit." },
    { q: "Can the system help with customer checks?", a: "It can keep documents, dates and the result of each check. Your compliance officer decides, and the official rules of your country apply." },
    { q: "How do we handle a complaint about a transfer?", a: "The complaint has the transfer number, the state and a time for the answer. Any branch can see it, so the customer does not explain it again." },
  ],
  "/industries/finance/payment-companies": [
    { q: "How do we follow a merchant from request to first payment?", a: "The steps are documents, approval, contract, installation and test. You see the number of days in each step and where files wait." },
    { q: "Can we see merchants who stop using our service?", a: "Yes, when the monthly volume is connected. The account manager gets a message if it falls, and calls before the merchant leaves." },
    { q: "Should card numbers be saved in the CRM?", a: "No. Never save them there. The CRM keeps the merchant, the contract and the support requests. Card data stays in your certified payment system." },
  ],
  "/industries/fitness/gyms": [
    { q: "How do we keep new members after the first month?", a: "Watch the number of visits in the first weeks. A call from a trainer helps more when a member has missed one week than after a month." },
    { q: "Can members freeze their membership?", a: "Yes, with your rules. The end date moves automatically, and the member receives the new date in writing." },
    { q: "Can the door open only for active members?", a: "Often, yes, if your access system can be connected. We check the device first and tell you what is possible." },
  ],
  "/industries/fitness/martial-arts-academies": [
    { q: "How do we follow belts and exams?", a: "Each student has the belt, the date and the classes since the last exam. You see who can take the next one." },
    { q: "Can we manage registration for competitions?", a: "Yes. Parents confirm, pay and send the papers in one form. The coach sees the list by age and category." },
    { q: "How do we turn a trial class into a membership?", a: "Call the same evening and ask how it was. Offer one clear start date, and keep the choice of plans short." },
  ],
  "/industries/fitness/personal-trainers": [
    { q: "How do I manage sessions in several places?", a: "Each session has its place, and the calendar leaves time for travel. The client gets the address with the reminder." },
    { q: "How do I follow paid and used sessions?", a: "Each client has a balance that goes down after the session. You and the client see the same number." },
    { q: "Can I start alone and add other trainers later?", a: "Yes. Begin with bookings and payments. When you hire a trainer, they get their own calendar and see only their clients." },
  ],
  "/industries/fitness/sports-clubs": [
    { q: "How do we manage membership renewals each year?", a: "Members receive a message with the amount and the date before the season. You see who renewed, who did not and why." },
    { q: "Can we organize teams, training and matches?", a: "Yes. Each team has its players, coach and calendar. A change of time reaches only the people of this team." },
    { q: "Can we follow sponsors and what we promised them?", a: "Yes. The contract lists the logo places, the events and the payments. You see what is still to deliver before you ask for a renewal." },
  ],
  "/industries/fitness/swimming-pools": [
    { q: "How do we control the number of people in the pool?", a: "Bookings and tickets use one limit for each hour. The lifeguard must still count and decide at the pool." },
    { q: "Can we manage swimming lessons by level?", a: "Yes. Each child has a level, a group and a teacher. Parents receive a message when the child can move up." },
    { q: "How do we plan staff for hot days and weekends?", a: "Compare the visitors of the same weeks last year. Keep two people on call, and decide with the weather forecast one day before." },
  ],
  "/industries/fitness/yoga-pilates-studios": [
    { q: "What happens when a class is full?", a: "The client joins a waiting list and gets a message when a place is free. You also see which classes need a second time." },
    { q: "Can we offer classes online and in the studio?", a: "Yes. Both use the same package. The client chooses, and online clients receive the link before the class." },
    { q: "How do we choose the right class times?", a: "Look at how full each class is for eight weeks. Change one time at a time, so you know what made the difference." },
  ],
  "/industries/logistics/cold-storage": [
    { q: "How do we react when the temperature changes?", a: "If your sensors can be connected, a message goes to the person on duty. The event, the action and the goods affected are recorded." },
    { q: "Can clients see their goods and dates?", a: "Yes. A private page shows the quantity, the batch and the expiry date. They can ask for a delivery from the same page." },
    { q: "How do we know how much space is free?", a: "The system shows the free places by room and by temperature. Sales can answer a new client before promising the space." },
  ],
  "/industries/logistics/courier-delivery-companies": [
    { q: "How do we reduce failed deliveries?", a: "Confirm the place and the time by message before the driver leaves. Record the reason of each failure, and look at the three most common ones." },
    { q: "Can the customer follow the parcel?", a: "Yes. A link shows the state and the expected time. Your team answers fewer calls about the place of a parcel." },
    { q: "How do we price by area and weight?", a: "A table keeps the price of each area and weight, with special prices for large merchants. The order takes the right price automatically." },
  ],
  "/industries/logistics/freight-forwarders": [
    { q: "How do we answer a price request faster?", a: "Keep the prices of carriers with their end dates. You choose the route and add your margin, and old prices cannot be used by mistake." },
    { q: "Can we avoid extra charges for late containers?", a: "Save the free days of each container. The system warns the team and the client before the last free day." },
    { q: "Can we invoice in several currencies?", a: "Yes. The carrier can be paid in dollars and the client can pay in another currency. The rates are saved, and the margin of the file is correct." },
  ],
  "/industries/logistics/moving-companies": [
    { q: "How do we estimate the volume before moving day?", a: "Use a list of rooms and furniture, or a short video call. The volume gives the truck, the team and the price." },
    { q: "How do we avoid claims about damage?", a: "Take photos of fragile pieces before packing, and let the client sign the list. At delivery, both sides check the same list." },
    { q: "Can we plan teams at the end of the month?", a: "Yes. These days fill first, so the calendar shows the trucks and people left. You can offer a better price for the middle of the month." },
  ],
  "/industries/logistics/shipping-customs-clearance": [
    { q: "How do we make sure the documents are complete?", a: "Each type of goods has its list of papers. The client sees what is missing and uploads it, and your team checks it before the ship arrives." },
    { q: "How do we follow the money that we pay for clients?", a: "Customs duties and port fees are recorded on the file with the receipt. The invoice separates these amounts from your own fee." },
    { q: "Can we see which files take too long?", a: "Yes. The list shows the days in each step. You learn if the delay comes from the client, the authority or your own team." },
  ],
  "/industries/media/graphic-design-studios": [
    { q: "How do we receive a clear request from the client?", a: "Use a short form with the goal, the sizes, the texts and the date. Work starts when the form is complete, not after five messages." },
    { q: "Can the client approve the design in writing?", a: "Yes. The client opens the version, comments or approves. The date and the name are saved before the file goes to print." },
    { q: "How do we find an old file after two years?", a: "Keep one folder for each client and the same name rule for every file. The final version and the source file stay together." },
  ],
  "/industries/media/photography-studios": [
    { q: "How do we confirm a booking safely?", a: "The date is held when the client signs and pays the deposit. Until then, it is only an option with an end date." },
    { q: "Can clients choose their photos online?", a: "Yes, through a private link. They mark the photos for the album, and you see the choice and any extra pictures to invoice." },
    { q: "How do we follow cameras and other equipment?", a: "Each piece is booked with the session and checked on return. You see who has it and when it needs service." },
  ],
  "/industries/media/publishing-houses": [
    { q: "How do we follow a book from the text to the printer?", a: "Each book has steps for editing, design, proof and print, with a person and a date. You see which one may miss the book fair." },
    { q: "Can we follow books that are with bookshops?", a: "Yes. Books on deposit stay in your stock but in the name of the shop. You invoice only what was sold." },
    { q: "How do we decide on a second print?", a: "Look at the sales by month and the copies left, and not only at the total. Add the time that the printer needs." },
  ],
  "/industries/media/radio-tv-stations": [
    { q: "Can sales see which advertising times are free?", a: "Yes. The plan shows sold, reserved and free times. Two salespeople cannot sell the same place." },
    { q: "How do we work with advertising agencies?", a: "Save both the agency and the final client, with the commission. You see who decides, who pays and the total of each one." },
    { q: "What happens when a spot is not shown?", a: "It is marked with the reason, and a new time is proposed. The invoice is corrected if the client does not accept it." },
  ],
  "/industries/media/video-production-companies": [
    { q: "How do we keep a shooting day inside the budget?", a: "Enter the team, the place, the equipment and the food before the day. Add the real costs the next morning, while everybody remembers them." },
    { q: "How do we manage comments on a video?", a: "Collect the comments of the client in one list for each version, with the time in the video. Ask for one person to confirm the list." },
    { q: "Can we invoice in steps?", a: "Yes. A common way is at signature, after the shooting and at delivery. Each step prepares its own invoice." },
  ],
  "/industries/non-profit/associations-syndicates": [
    { q: "How do we collect yearly fees?", a: "Members receive a message with the amount and the ways to pay. The list of paid members is always up to date, also before a vote." },
    { q: "Can we prepare the general assembly in the system?", a: "Yes. Invitations, answers, documents and attendance are in one place. Your legal rules decide who may vote." },
    { q: "How do we update old member information?", a: "Send each member a private link with their own details. They correct them, and your team checks only the changes." },
  ],
  "/industries/non-profit/charities": [
    { q: "How do we thank donors and keep them informed?", a: "Send a receipt and a thank-you message on the same day. Later, show what the gift made possible, without the names of the families." },
    { q: "Can we follow gifts in kind, such as food and clothes?", a: "Yes. They enter a store with the donor and the date, and leave with the family or the distribution. Expiry dates are visible." },
    { q: "How do we plan volunteers for a distribution day?", a: "Volunteers choose a time and a task in a form. You see where people are missing, and they receive a reminder the day before." },
  ],
  "/industries/non-profit/embassies-consulates": [
    { q: "Can people see the required documents before the visit?", a: "Yes. The list changes with the service they choose, in Arabic and English. Fewer people arrive with an incomplete file." },
    { q: "How do we protect personal information?", a: "Save only what the service needs, limit who can open it and choose where the data is kept. Your own rules come first." },
    { q: "Can we send an urgent message to citizens in one region?", a: "Yes, to the people who registered and agreed. Keep the text short, and test the list before you need it." },
  ],
  "/industries/non-profit/municipalities": [
    { q: "How do we follow a request until it is finished?", a: "Each request has a number, a department and a date. The citizen sees the state, and the head of the municipality sees what is late." },
    { q: "Can field teams report problems with a photo?", a: "Yes. A photo and the place are sent from the phone. The repair is closed with a second photo, so the result is visible." },
    { q: "Where should a small municipality start?", a: "Start with one service, such as complaints or certificates. Show the result to the citizens, and then add the next one." },
  ],
  "/industries/non-profit/ngos": [
    { q: "Can we follow the budget of each donor and project?", a: "Yes. Each expense belongs to a project and a budget line. You see what is left before you sign a new purchase." },
    { q: "How do field teams collect information without internet?", a: "They fill in a form on the phone, and it is sent when the connection returns. We test this in your real places before the project starts." },
    { q: "How do we protect the data of beneficiaries?", a: "Collect only what the service needs, explain why and hide names in reports. Give access by project, and remove it when a person leaves." },
  ],
  "/industries/non-profit/religious-organizations": [
    { q: "Can we record gifts and give receipts?", a: "Yes. Each gift has its purpose, and the giver can stay unnamed in the reports. Only a few people see the amounts." },
    { q: "How do we plan halls, events and services?", a: "One calendar shows each hall and the person responsible. Families can ask for a date in a form, and you confirm it." },
    { q: "Can we follow people who need a visit or help?", a: "Yes, with care. Write only what is needed to help, and let only the responsible team open these notes." },
  ],
  "/industries/professional-services/accounting-audit-firms": [
    { q: "How do we avoid missing a tax deadline?", a: "Each client has a calendar of returns. The responsible person gets a reminder, and the partner sees what is not finished one week before." },
    { q: "How do we get documents from clients on time?", a: "Send a list and a private upload link each month. The system reminds the client, and your team sees what has arrived." },
    { q: "Which clients take more time than they pay for?", a: "Record the hours by client for three months and compare them with the fees. You then have facts for the next price discussion." },
  ],
  "/industries/professional-services/business-setup-services": [
    { q: "How do we follow the steps with each authority?", a: "Each type of company has a list of steps, papers and fees. You start a new file from the list and change only what is different." },
    { q: "Can we remind clients about licence renewals?", a: "Yes. The end date of each licence, visa and lease is saved. The client gets a message in time, and you prepare the renewal." },
    { q: "How do we separate our fee from government fees?", a: "The offer and the invoice show two parts. The client sees what goes to the authority, and your report shows only your income." },
  ],
  "/industries/professional-services/consulting-firms": [
    { q: "How do we write offers faster?", a: "Keep good parts of earlier offers by subject. You choose the parts, change the details for the client and check the price." },
    { q: "How do we see that a project is growing without payment?", a: "Compare the work done with the signed scope every two weeks. New work becomes a small extra offer before it starts." },
    { q: "How do we keep the knowledge when a consultant leaves?", a: "Notes, files and decisions stay in the client's project and not in a private mailbox. The next person can read the story in one hour." },
  ],
  "/industries/professional-services/digital-social-media-agencies": [
    { q: "How do we get client approval for posts on time?", a: "The client sees the month in one calendar and approves or comments. A reminder goes out three days before the date." },
    { q: "Can we separate our fee from the advertising budget?", a: "Yes. The money for the ads is followed apart, with what was spent and what is left. Your income stays clear." },
    { q: "Which result should we show to a client?", a: "Show requests and sales first, and then clicks and views. If the client's CRM is connected, you can see which ad brought a real customer." },
  ],
  "/industries/professional-services/hr-recruitment-agencies": [
    { q: "How do we find a candidate we met last year?", a: "Search by skill, language, city or salary range. The notes of the interview are there, so you do not start again." },
    { q: "Can we show the client where each position stands?", a: "Yes. A short report shows the candidates sent, interviewed and refused, with the reasons. It also shows when the client is slow to answer." },
    { q: "How do we follow the guarantee period after hiring?", a: "The end date is saved with the placement. You call the client and the candidate before it, and you see possible replacements." },
  ],
  "/industries/professional-services/law-firms": [
    { q: "How do we follow court dates and deadlines?", a: "Each case has its dates, with two reminders and a second person responsible. The lawyer must still confirm each deadline." },
    { q: "Can we record hours and invoice them?", a: "Yes. Lawyers record time on the case from a computer or phone. The draft invoice shows the hours, expenses and agreed rate." },
    { q: "How do we keep a case confidential inside the firm?", a: "Only the team of the case can open it. Management can see the number and the income without the content." },
  ],
  "/industries/professional-services/marketing-advertising-agencies": [
    { q: "How do we plan designers who work for several clients?", a: "One weekly view shows the hours of each person. You see who is full before you promise a date." },
    { q: "How do we know the profit of each campaign?", a: "Add the hours and the outside costs, such as printing and media, to the campaign. Compare the total with the invoice when it ends." },
    { q: "Can we follow pitches that we win and lose?", a: "Yes. Save the type of client, the hours spent and the reason. You then choose better which pitches to accept." },
  ],
  "/industries/professional-services/notaries": [
    { q: "Can clients send their papers before the appointment?", a: "Yes, through a private link. Your team checks them and asks for what is missing, and the visit is shorter." },
    { q: "How do we find an old document quickly?", a: "Search by name, date or number. The system shows where the paper original is kept and who opened the file." },
    { q: "Does the system replace the official register?", a: "No. The official register follows your law. The system helps with appointments, files, fees and reminders." },
  ],
  "/industries/professional-services/pr-agencies": [
    { q: "How do we keep our journalist list correct?", a: "Save the subject, the language and the last contact of each journalist. Correct the record each time a message comes back." },
    { q: "Can we send the same news to all journalists?", a: "You can, but choose by subject. A short personal line to twenty people usually works better than one email to five hundred." },
    { q: "How do we prepare for a difficult situation with a client?", a: "Keep the contacts, the approved texts and the order of calls in one file. Check it with the client twice a year." },
  ],
  "/industries/professional-services/translation-offices": [
    { q: "How do we choose the right translator?", a: "Search by language, subject and free days. The earlier ratings and the price of each translator are in the same place." },
    { q: "How do we follow certified translations?", a: "Each file has its stamp, copies and authority steps. The client gets a message when the paper is ready." },
    { q: "Can we keep client documents confidential?", a: "Yes. Only the translator and the reviewer open the file, and the link ends after the delivery. You decide how long a copy is kept." },
  ],
  "/industries/technology/cctv-security-systems": [
    { q: "How do we prepare an offer after the site visit?", a: "The technician saves the number of cameras, the cable lengths and photos. The office adds the recorder and the work, and sends the offer." },
    { q: "Should we save client passwords in the CRM?", a: "No. Use a password manager with limited access. The CRM keeps the site, the devices, the contract and the visits." },
    { q: "Can we offer maintenance contracts after installation?", a: "Yes. The system finds the sites without a contract and proposes a date to call. Each contract creates its visits for the year." },
  ],
  "/industries/technology/computer-networking-shops": [
    { q: "How do we follow laptops that are in repair?", a: "Each one has a ticket, its serial number and the accessories received. The customer approves the price before the work." },
    { q: "Can we quote a full office network?", a: "Yes. Start from a ready list with the switch, cables, access points and work, and change the quantities after the visit." },
    { q: "How do we manage supplier warranties?", a: "Save the supplier and the purchase date with the serial number. You know if the supplier or the customer pays for the repair." },
  ],
  "/industries/technology/it-services-support": [
    { q: "How do we prove that we respect our contract?", a: "Each ticket records the time to answer and to solve. The client receives a monthly report with the same numbers that you see." },
    { q: "Can we follow licences and renewals for clients?", a: "Yes. Each licence has its number of users and end date. You ask the client 60 days before, or the period that you choose." },
    { q: "How do we reduce repeated problems?", a: "Group the tickets by cause every month. Correct one cause completely, and then look at the next one." },
  ],
  "/industries/technology/software-companies": [
    { q: "How do we connect sales, projects and support?", a: "The signed deal creates the project, and the delivered project opens the support account. The client does not explain the same thing three times." },
    { q: "Can we follow requests for new functions?", a: "Yes. Each request is linked to the clients who asked for it. You see its value, and you can inform them when it is ready." },
    { q: "When should we contact a client before the renewal?", a: "About 90 days before, and earlier if the use goes down. A review of the results is a better start than an invoice." },
  ],
  "/industries/technology/telecom-companies": [
    { q: "How do we follow a new line from sale to activation?", a: "Each order has its documents, installation and test. Sales sees the state and can inform the customer without asking the technical team." },
    { q: "Can we manage resellers and their commissions?", a: "Yes. Each reseller registers the sale, and the commission follows the plan and the activation. They see their total on a private page." },
    { q: "How do we handle many calls during a service stop?", a: "Create one main case and link the calls to it. Customers get the same message, and another when the service is back." },
  ],
  "/industries/technology/web-design-agencies": [
    { q: "How do we stop projects from waiting for client content?", a: "Write the content list and dates in the offer. The system reminds the client, and the new delivery date moves with the delay." },
    { q: "Can we sell care plans after the launch?", a: "Yes. The plan has its hours, updates and monthly invoice. You see the hours used before you accept more work." },
    { q: "How do we hand over a website properly?", a: "Use one list: accounts, domain owner, backup, training and signature. The client's company must own the domain and the accounts." },
  ],
  "/industries/travel/airline-service-agents": [
    { q: "How do we follow groups and their name lists?", a: "Each group has its seats, payments and the last date for names. A reminder goes to the agency before the airline takes the seats back." },
    { q: "Can we see the sales of each travel agency?", a: "Yes. Compare them by route and by month. You see who grows, who stops and where a visit is useful." },
    { q: "How do we inform passengers about a schedule change?", a: "Choose the flight, and the people booked on it receive the message. Your team sees who has not confirmed and calls them." },
  ],
  "/industries/travel/concierge-services": [
    { q: "How do we remember the preferences of each client?", a: "Save the restaurants, dates and small details that the client has shared. Any person on duty can then give the same service." },
    { q: "How do we work with many suppliers?", a: "Each supplier has prices, hours, a contact and a rating after each request. You find a good second choice when the first is full." },
    { q: "Can a company offer our service to its employees?", a: "Yes. The company has one contract and one invoice, and each employee sends their own requests. The company sees the use, not private details." },
  ],
  "/industries/travel/event-wedding-planners": [
    { q: "How do we follow suppliers for each event?", a: "Each supplier has the contract, the payments and the arrival time. One page shows who has not confirmed one week before." },
    { q: "Can guests answer the invitation online?", a: "Yes. They confirm the number of people and any food needs in a short form. The tables and the kitchen use the same list." },
    { q: "How do we manage several events on one weekend?", a: "Give each event one leader and one timeline. The office sees the three next steps of each event on the same screen." },
  ],
  "/industries/travel/tour-operators": [
    { q: "How do we know the profit of each tour?", a: "Add the hotel, the bus, the guide and the tickets to the tour. You see the number of travelers needed to cover the cost." },
    { q: "Can guides see the plan on their phones?", a: "Yes. They see the names, the hotels, the times and special needs. When something changes, they get the new version." },
    { q: "How do we follow rooms held in hotels?", a: "Each hotel has the number of rooms and the last date to return them. The system warns you before you must pay for empty rooms." },
  ],
  "/industries/travel/travel-agencies": [
    { q: "How do we follow offers that clients do not answer?", a: "Call after one or two days, because prices change quickly. Save the reason, and propose another date or hotel if the price is the problem." },
    { q: "Can we remind clients about passports and payments?", a: "Yes. The system checks the passport date against the travel date and sends the payment reminders. Your team corrects problems before the trip." },
    { q: "How do we help a client who has a problem during the trip?", a: "The person on duty opens one file with the flights, the hotel and the supplier's number. Everything done is written there for the next colleague." },
  ],
  "/industries/travel/visa-services": [
    { q: "How do clients know the state of their request?", a: "They receive a message at each step: papers received, sent, answer ready. You do not promise the decision, because it belongs to the embassy." },
    { q: "How do we protect passport copies?", a: "Keep them in the client's file with limited access, and not in WhatsApp chats. Delete them after the period that you announce." },
    { q: "How do we manage family or group requests?", a: "Each person has their own list of papers under one main request. You see who is complete and who delays the group." },
  ],
};
