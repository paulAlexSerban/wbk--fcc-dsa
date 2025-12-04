# Telephone Number Validator Project

In the US, phone numbers can be formatted in many ways. Here are some examples of valid formats for US phone numbers:

*   `1 555-555-5555`
*   `1 (555) 555-5555`
*   `1(555)555-5555`
*   `1 555 555 5555`
*   `5555555555`
*   `555-555-5555`
*   `(555)555-5555`

**Note**: The area code is required. Also, if the country code is provided, you must confirm that the country code is `1`.

## Objective

Build an app that is functionally similar to [https://telephone-number-validator.freecodecamp.rocks](https://telephone-number-validator.freecodecamp.rocks).

## User Stories

*   You should have an input element with an `id` of `user-input`.
*   You should have a button element with an `id` of `check-btn`.
*   You should have a button element with an `id` of `clear-btn`.
*   You should have a `div`, `span` or `p` element with an `id` of `results-div`.
*   When you click on the `#check-btn` element without entering a value into the `#user-input` element, an alert should appear with the text "Please provide a phone number".
*   When you click on the `#clear-btn` element, the content within the `#results-div` element should be removed.
*   When the `#user-input` element contains `1 555-555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Valid US number: 1 555-555-5555".
*   When the `#user-input` element contains `1 (555) 555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Valid US number: 1 (555) 555-5555".
*   When the `#user-input` element contains `5555555555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Valid US number: 5555555555".
*   When the `#user-input` element contains `555-555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Valid US number: 555-555-5555".
*   When the `#user-input` element contains `(555)555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Valid US number: (555)555-5555".
*   When the `#user-input` element contains `1(555)555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Valid US number: 1(555)555-5555".
*   When the `#user-input` element contains `555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 555-5555".
*   When the `#user-input` element contains `5555555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 5555555".
*   When the `#user-input` element contains `1 555)555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 1 555)555-5555".
*   When the `#user-input` element contains `1 555 555 5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Valid US number: 1 555 555 5555".
*   When the `#user-input` element contains `1 456 789 4444` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Valid US number: 1 456 789 4444".
*   When `#user-input` contains `123**&!!asdf#` and `#check-btn` is clicked, `#results-div` should contain the text "Invalid US number: 123**&!!asdf#".
*   When the `#user-input` element contains `55555555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 55555555".
*   When the `#user-input` element contains `(6054756961)` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: (6054756961)".
*   When the `#user-input` element contains `2 (757) 622-7382` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 2 (757) 622-7382".
*   When the `#user-input` element contains `0 (757) 622-7382` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 0 (757) 622-7382".
*   When the `#user-input` element contains `-1 (757) 622-7382` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: -1 (757) 622-7382".
*   When the `#user-input` element contains `2 757 622-7382` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 2 757 622-7382".
*   When the `#user-input` element contains `10 (757) 622-7382` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 10 (757) 622-7382".
*   When the `#user-input` element contains `27576227382` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 27576227382".
*   When the `#user-input` element contains `(275)76227382` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: (275)76227382".
*   When the `#user-input` element contains `2(757)6227382` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 2(757)6227382".
*   When the `#user-input` element contains `2(757)622-7382` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 2(757)622-7382".
*   When the `#user-input` element contains `555)-555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 555)-555-5555".
*   When the `#user-input` element contains `(555-555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: (555-555-5555".
*   When `#user-input` contains `(555)5(55?)-5555` and `#check-btn` is clicked, `#results-div` should contain the text "Invalid US number: (555)5(55?)-5555".
*   When the `#user-input` element contains `55 55-55-555-5` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 55 55-55-555-5".
*   When the `#user-input` element contains `11 555-555-5555` and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: 11 555-555-5555".
*   When the `#user-input` element contains a valid US number and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Valid US number: " followed by the number.
*   When the `#user-input` element contains an invalid US number and the `#check-btn` element is clicked, the `#results-div` element should contain the text "Invalid US number: " followed by the number.

## Instructions

Fulfill the user stories and pass all the tests below to complete this project. Give it your own personal style. Happy Coding!

## 5 Real life Project ideas with Telephone Number Validator
Here are 5 real-life MERN project ideas where a Telephone Number Validator could be integrated:

1. **Customer Relationship Management (CRM) System** - A comprehensive business platform for sales teams, customer service, and support departments. The phone validator ensures data integrity when contacts enter or import customer phone numbers, preventing invalid entries from cluttering the database. Companies could track call histories, automate dialing, and segment customers by region. The validator runs on form submission to flag bad data before it's stored in MongoDB, saving time on data cleanup.

2. **Healthcare & Medical Appointment Booking Platform** - A HIPAA-compliant patient portal where users book appointments, receive appointment reminders via SMS, and manage their medical records. The validator ensures patients enter valid phone numbers for appointment confirmations and emergency contact information. Doctors' offices could also use it to verify patient contact details during intake forms, reducing missed appointments and improving patient communication.

3. **E-commerce & Order Fulfillment System** - An online shopping platform where customers checkout and provide delivery/contact information. The validator ensures valid phone numbers are collected for order confirmations, shipping notifications, and customer support callbacks. Businesses could use it to reduce failed delivery attempts and improve customer service by having verified contact information from the start.

4. **Logistics & Delivery Tracking App** - A real-time delivery management platform for shipping companies, food delivery services, or courier networks. Drivers and customers need verified phone numbers for communication about delivery status, ETA updates, and pickup/drop-off coordination. The validator helps dispatch systems confirm phone numbers before assigning orders, preventing communication breakdowns.

5. **SaaS User Authentication & Account Management System** - A multi-tenant platform where users sign up with phone-based verification (SMS codes, two-factor authentication). The validator ensures valid US phone numbers are collected during registration, preventing typos that would block users from receiving OTP codes. Companies could offer phone number as an optional login method, and the validator streamlines the entire authentication flow while protecting against registration errors.

Each of these would benefit from storing validated phone numbers securely in MongoDB, using Node/Express to process validation rules and trigger notifications/SMS services, and providing a React frontend where the phone validator ensures data quality at the point of entry.