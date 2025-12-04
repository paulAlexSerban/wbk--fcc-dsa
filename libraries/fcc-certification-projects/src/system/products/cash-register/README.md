# Cash Register Project

Here you'll build a cash register app that will return change to the customer based on the price of the item, the amount of cash provided by the customer, and the amount of cash in the cash drawer. You'll also need to show different messages to the user in different scenarios, such as when the customer provides too little cash or when the cash drawer doesn't have enough to issue the correct change.

In the `script.js` file, you have been provided with the `price` and `cid` variables. The `price` variable is the price of the item, and the `cid` variable is the cash-in-drawer, which is a 2D array listing the available currency in the cash drawer.

The other variable you will need to add is the `cash` variable, which is the amount of cash provided by the customer for the item, which is provided via an input element on the page.

If you'd like to test your application with different values for `price` and `cid`, make sure to declare them with the `let` keyword so they can be reassigned by our tests.

## Application Messages

Your application should show different messages depending on the price of the item, the amount of cash provided by the customer, and the amount of cash in the drawer:

*   **"Status: INSUFFICIENT_FUNDS"**: if cash-in-drawer is less than the change due, or if you cannot return the exact change.
*   **"Status: CLOSED"**: if cash-in-drawer is equal to the change due.
*   **"Status: OPEN"**: if cash-in-drawer is greater than the change due and you can return change, with the change due in coins and bills sorted in highest to lowest order.

## Currency Unit Amounts

| Currency Unit         | Amount        |
| :-------------------- | :------------ |
| Penny                 | $0.01 (PENNY) |
| Nickel                | $0.05 (NICKEL) |
| Dime                  | $0.1 (DIME)   |
| Quarter               | $0.25 (QUARTER) |
| Dollar                | $1 (ONE)      |
| Five Dollars          | $5 (FIVE)     |
| Ten Dollars           | $10 (TEN)     |
| Twenty Dollars        | $20 (TWENTY)  |
| One Hundred Dollars   | $100 (ONE HUNDRED) |

## Objective

Build an app that is functionally similar to [https://cash-register.freecodecamp.rocks](https://cash-register.freecodecamp.rocks).

## User Stories

*   You should have an input element with an `id` of `cash`.
*   You should have a `div`, `span` or `p` element with an `id` of `change-due`.
*   You should have a button element with an `id` of `purchase-btn`.
*   When the value in the `#cash` element is less than `price`, an alert should appear with the text "Customer does not have enough money to purchase the item".
*   When `price` is `19.5`, the value in the `#cash` element is `20`, `cid` is `[["PENNY", 1.01], ["NICKEL", 2.05], ["DIME", 3.1], ["QUARTER", 4.25], ["ONE", 90], ["FIVE", 55], ["TEN", 20], ["TWENTY", 60], ["ONE HUNDRED", 100]]`, and the `#purchase-btn` element is clicked, the value in the `#change-due` element should be "Status: OPEN QUARTER: $0.5".
*   When `price` is `3.26`, the value in the `#cash` element is `100`, `cid` is `[["PENNY", 1.01], ["NICKEL", 2.05], ["DIME", 3.1], ["QUARTER", 4.25], ["ONE", 90], ["FIVE", 55], ["TEN", 20], ["TWENTY", 60], ["ONE HUNDRED", 100]]`, and the `#purchase-btn` element is clicked, the value in the `#change-due` element should be "Status: OPEN TWENTY: $60 TEN: $20 FIVE: $15 ONE: $1 QUARTER: $0.5 DIME: $0.2 PENNY: $0.04".
*   When `price` is `19.5`, the value in the `#cash` element is `20`, `cid` is `[["PENNY", 0.01], ["NICKEL", 0], ["DIME", 0], ["QUARTER", 0], ["ONE", 0], ["FIVE", 0], ["TEN", 0], ["TWENTY", 0], ["ONE HUNDRED", 0]]`, and the `#purchase-btn` element is clicked, the value in the `#change-due` element should be "Status: INSUFFICIENT_FUNDS".
*   When `price` is `19.5`, the value in the `#cash` element is `20`, `cid` is `[["PENNY", 0.01], ["NICKEL", 0], ["DIME", 0], ["QUARTER", 0], ["ONE", 1], ["FIVE", 0], ["TEN", 0], ["TWENTY", 0], ["ONE HUNDRED", 0]]`, and the `#purchase-btn` element is clicked, the value in the `#change-due` element should be "Status: INSUFFICIENT_FUNDS".
*   When `price` is `19.5`, the value in the `#cash` element is `20`, `cid` is `[["PENNY", 0.5], ["NICKEL", 0], ["DIME", 0], ["QUARTER", 0], ["ONE", 0], ["FIVE", 0], ["TEN", 0], ["TWENTY", 0], ["ONE HUNDRED", 0]]`, and the `#purchase-btn` element is clicked, the value in the `#change-due` element should be "Status: CLOSED PENNY: $0.5".

## Instructions

Fulfill the user stories and pass all the tests below to complete this project. Give it your own personal style. Happy Coding!

## 5 Real life Project ideas with Cash Register
Here are 5 real-world MERN project ideas where a cash register system would be essential:

## 1. **Point of Sale (POS) System for Retail Stores**
A comprehensive retail management platform where store employees can process sales, manage inventory, and track transactions.

**Cash Register Integration:**
- Process in-store purchases with cash, card, or mixed payments
- Calculate change accurately for cash transactions
- Track cash drawer balance throughout the day
- Generate end-of-day cash reconciliation reports
- Handle returns and refunds with cash-back calculations

**Additional Features:**
- Inventory management with low-stock alerts
- Employee shift management and sales tracking
- Customer profiles and purchase history
- Receipt printing and email receipts
- Sales analytics dashboard

---

## 2. **Restaurant/Cafe Management System**
A full-featured restaurant POS with table management, order processing, and kitchen display integration.

**Cash Register Integration:**
- Split bills between multiple customers with individual cash payments
- Calculate change for table payments
- Handle tip calculations with cash payments
- Process takeout orders with cash on delivery
- Track daily cash vs. card payment ratios

**Additional Features:**
- Table reservation and management
- Kitchen order display system (KDS)
- Menu management with modifiers
- Waiter performance tracking
- Integration with food delivery platforms

---

## 3. **Event Ticketing & Box Office System**
A ticketing platform for theaters, concerts, sports venues, and events with on-site box office functionality.

**Cash Register Integration:**
- Sell tickets at physical box office locations
- Calculate change for multiple ticket purchases
- Process group bookings with cash payments
- Handle last-minute walk-in sales
- Manage float money for each box office station

**Additional Features:**
- Online ticket booking with seat selection
- QR code ticket generation and scanning
- Venue seating chart visualization
- Dynamic pricing based on demand
- Refund and exchange management

---

## 4. **Mobile Food Truck/Market Vendor Platform**
A marketplace connecting food trucks and market vendors with customers, plus a mobile POS for on-site sales.

**Cash Register Integration:**
- Mobile-optimized cash register for quick transactions
- Calculate change in noisy, outdoor environments
- Track cash sales across multiple locations/events
- End-of-event cash counting and deposit tracking
- Handle situations with limited denominations available

**Additional Features:**
- Real-time location tracking for food trucks
- Pre-order system with pickup notifications
- Vendor dashboard with sales analytics
- Customer loyalty programs
- Event organizer management portal
- Weather-based dynamic pricing

---

## 5. **Farmers Market & Co-op Management System**
A platform for farmers markets and food co-ops to manage vendor stalls, memberships, and shared point-of-sale systems.

**Cash Register Integration:**
- Shared cash register for multiple small vendors
- Calculate change with auto-allocation to vendor accounts
- Handle member discounts with cash payments
- Process SNAP/EBT tokens with cash equivalent tracking
- Manage market-wide cash float and distribution

**Additional Features:**
- Vendor application and booth assignment
- Member management with share tracking
- Product catalog with seasonal availability
- Weight-based pricing for produce
- Community board and event calendar
- Vendor payout automation
- Donation and tip splitting for co-op workers

---

Each of these projects would benefit from the cash register logic you've built, with additional complexity like:
- Multi-currency support
- Multiple payment methods in one transaction
- Cash drawer management across shifts
- Audit trails and financial reporting
- Integration with accounting software
- Offline-first functionality with sync
