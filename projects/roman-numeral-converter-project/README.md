# Roman Numeral Converter Project

Roman numerals are based on seven symbols and can be written using various combinations to represent Arabic numerals.

## Roman Numerals to Arabic Numerals Mapping

| Roman Numeral | Arabic Numeral |
| :------------ | :------------- |
| M             | 1000           |
| CM            | 900            |
| D             | 500            |
| CD            | 400            |
| C             | 100            |
| XC            | 90             |
| L             | 50             |
| XL            | 40             |
| X             | 10             |
| IX            | 9              |
| V             | 5              |
| IV            | 4              |
| I             | 1              |

## Objective

Build an app that is functionally similar to [https://roman-numeral-converter.freecodecamp.rocks](https://roman-numeral-converter.freecodecamp.rocks).

## User Stories

- You should have an input element with an `id` of `number`.
- You should have a button element with an `id` of `convert-btn`.
- You should have a `div`, `span` or `p` element with an `id` of `output`.
- When you click on the `#convert-btn` element without entering a value into the `#number` element, the `#output` element should contain the text "Please enter a valid number".
- When the `#number` element contains the number `-1` and the `#convert-btn` element is clicked, the `#output` element should contain the text "Please enter a number greater than or equal to 1".
- When the `#number` element contains the number `4000` or greater and the `#convert-btn` element is clicked, the `#output` element should contain the text "Please enter a number less than or equal to 3999".
- When the `#number` element contains the number `9` and the `#convert-btn` element is clicked, the `#output` element should contain the text "IX".
- When the `#number` element contains the number `16` and the `#convert-btn` element is clicked, the `#output` element should contain the text "XVI".
- When the `#number` element contains the number `649` and the `#convert-btn` element is clicked, the `#output` element should contain the text "DCXLIX".
- When the `#number` element contains the number `1023` and the `#convert-btn` element is clicked, the `#output` element should contain the text "MXXIII".
- When the `#number` element contains the number `3999` and the `#convert-btn` element is clicked, the `#output` element should contain the text "MMMCMXCIX".

## Instructions

Fulfill the user stories and pass all the tests below to complete this project. Give it your own personal style. Happy Coding!

## 5 Real Life Projects with Roman Numerals

Here are 5 real-life MERN project ideas where a Roman Numeral Converter could be integrated:

1. **Educational History & Classics Platform** - A comprehensive learning platform for students studying ancient Rome, Latin, and classical history. The converter could be embedded in interactive lessons, quizzes, and timelines where students encounter dates written in Roman numerals. Teachers could track student progress, create custom assignments, and students could earn points for correctly identifying or converting numerals. This helps reinforce historical context and numeral literacy.

2. **Numismatic & Antiquities Marketplace** - An e-commerce platform for buying and selling coins, artifacts, and collectibles from ancient civilizations. The converter helps both buyers and sellers identify dates on coins, inscriptions, and historical documents. Users could list items with Roman numeral dates, store favorite conversions in their profile, and use it as a research tool when valuing artifacts based on their era.

3. **Legal Document & Contract Management System** - A B2B platform for law firms and corporate legal teams that need to interpret historical contracts, classical legal texts, or formal document numbering systems (many use Roman numerals for sections, chapters, and appendices). The converter streamlines the process of reading and cross-referencing these documents, and lawyers can save conversions in their workspace for future reference.

4. **Museum & Cultural Heritage Virtual Tour App** - A digital museum platform with virtual tours, artifact catalogs, and interactive exhibits. The converter helps visitors understand dates, reign numbers, and inscriptions on ancient artifacts displayed in 3D models or images. Museums could integrate it into their mobile apps, and visitors could save interesting conversions to personal collections or share them with friends.

5. **Fantasy & Gaming World Builder Platform** - A creative tool for authors, game developers, and world-builders who use Roman numerals in their fictional universes (like Game of Thrones, Skyrim, or D&D campaigns). Writers could convert dates for timelines, game developers could generate NPC names or event numbers, and users could collaborate on shared world-building projects. The platform would include converters as utility tools alongside other world-building features, with databases storing custom naming conventions and historical timelines.

Each of these would benefit from storing user conversions, preferences, and history in MongoDB, processing complex queries and validations in Node/Express, and providing an intuitive React interface with the Roman Numeral Converter as a core or supplementary tool.
