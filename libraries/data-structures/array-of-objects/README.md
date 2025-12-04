# Array of Objects - Exercise

## Exercise Example:

Given an array of objects representing books, e.g., `[{ title: "The Hobbit", author: "J.R.R. Tolkien" }, { title: "The Lord of the Rings", author: "J.R.R. Tolkien" }]`, write a function that takes an author's name and returns an array of all books by that author.

```js
const data = [
  { title: "The Hobbit", author: "J.R.R. Tolkien" },
  { title: "The Lord of the Rings", author: "J.R.R. Tolkien" },
];

const getBooksByAuthor = (authorName) => {
  return data.filter((book) => book.author === authorName);
};
```
