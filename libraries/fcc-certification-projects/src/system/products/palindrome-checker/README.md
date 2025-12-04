# Palindrome Checker Project

A palindrome is a word or phrase that can be read the same way forwards and backwards, ignoring punctuation, case, and spacing.

**Note**: You'll need to remove all non-alphanumeric characters (punctuation, spaces and symbols) and turn everything into the same case (lower or upper case) in order to check for palindromes.

## Objective

Build an app that is functionally similar to [https://palindrome-checker.freecodecamp.rocks](https://palindrome-checker.freecodecamp.rocks).

## User Stories

*   You should have an input element with an `id` of `text-input`.
*   You should have a button element with an `id` of `check-btn`.
*   You should have a `div`, `span` or `p` element with an `id` of `result`.
*   When you click on the `#check-btn` element without entering a value into the `#text-input` element, an alert should appear with the text "Please input a value."
*   When the `#text-input` element only contains the letter "A" and the `#check-btn` element is clicked, the `#result` element should contain the text "A is a palindrome."
*   When the `#text-input` element contains the text "eye" and the `#check-btn` element is clicked, the `#result` element should contain the text "eye is a palindrome."
*   When the `#text-input` element contains the text "_eye" and the `#check-btn` element is clicked, the `#result` element should contain the text "_eye is a palindrome."
*   When the `#text-input` element contains the text "race car" and the `#check-btn` element is clicked, the `#result` element should contain the text "race car is a palindrome."
*   When the `#text-input` element contains the text "not a palindrome" and the `#check-btn` element is clicked, the `#result` element should contain the text "not a palindrome is not a palindrome."
*   When the `#text-input` element contains the text "A man, a plan, a canal. Panama" and the `#check-btn` element is clicked, the `#result` element should contain the text "A man, a plan, a canal. Panama is a palindrome."
*   When the `#text-input` element contains the text "never odd or even" and the `#check-btn` element is clicked, the `#result` element should contain the text "never odd or even is a palindrome."
*   When the `#text-input` element contains the text "nope" and the `#check-btn` element is clicked, the `#result` element should contain the text "nope is not a palindrome."
*   When the `#text-input` element contains the text "almostomla" and the `#check-btn` element is clicked, the `#result` element should contain the text "almostomla is not a palindrome."
*   When the `#text-input` element contains the text "My age is 0, 0 si ega ym." and the `#check-btn` element is clicked, the `#result` element should contain the text "My age is 0, 0 si ega ym. is a palindrome."
*   When the `#text-input` element contains the text "1 eye for of 1 eye." and the `#check-btn` element is clicked, the `#result` element should contain the text "1 eye for of 1 eye. is not a palindrome."
*   When the `#text-input` element contains the text "0_0 (: /-\ :) 0-0" and the `#check-btn` element is clicked, the `#result` element should contain the text "0_0 (: /-\\ :) 0-0 is a palindrome."
*   When the `#text-input` element contains the text "five|\_/|four" and the `#check-btn` element is clicked, the `#result` element should contain the text "five|\_/|four is not a palindrome."

## Instructions

Fulfill the user stories and pass all the tests below to complete this project. Give it your own personal style. Happy Coding!

## 5 Real life Project ideas with Palindrome Checker
Here are 5 real-life MERN project ideas where a palindrome checker could be integrated:

1. **Language Learning & Linguistics Platform** - A comprehensive educational app where users learn about word patterns, phonetics, and linguistic properties. The palindrome checker could be a mini-game or exercise tool within a larger curriculum. Students could compete in palindrome challenges, earn badges, and track their score history in a database. This teaches pattern recognition and critical thinking.

2. **Content Moderation & Text Analysis Tool** - A platform for content creators, editors, and publishers to analyze their text before publishing. The palindrome checker could be part of a suite of text analysis tools (word count, readability score, grammar check, plagiarism detection). This helps writers identify interesting linguistic patterns in their content.

3. **Cryptography & Puzzle Game Platform** - A gaming platform where users solve word puzzles, riddles, and cryptographic challenges. The palindrome checker could be integrated as one game mode among many (anagrams, word scrambles, Wordle-like games). Users could have profiles, leaderboards, and unlock achievements by completing challenges.

4. **Interactive Dictionary & Etymology App** - An advanced dictionary app that explores word origins, meanings, and patterns. The palindrome checker could highlight palindromic words in search results and show interesting linguistic facts. Users could save favorite words, create study lists, and participate in word-of-the-day features.

5. **Accessibility & Cognitive Training Tool** - A therapeutic or educational app designed for people with dyslexia, ADHD, or cognitive challenges to improve reading and pattern recognition skills. The palindrome checker could adapt difficulty levels, provide visual/audio feedback, and track progress over time. Therapists could monitor user progress through an admin dashboard and customize exercises for individual patients.

Each of these would store user progress, scores, and settings in MongoDB, handle complex logic in Node/Express (like leaderboard calculations, progress tracking), and provide an engaging React frontend with the palindrome checker as a core or supplementary feature.