# RPG Creature Search App Project

In this project, you'll build an app that will search for creatures from an RPG game by name or ID and display the results to the user. To retrieve the creature data and images, you'll use freeCodeCamp's RPG Creature API.

**Note**: The first 13 steps must be completed inside the `index.html` file.

## Objective

Build an app that is functionally similar to [https://rpg-creature-search-app.freecodecamp.rocks](https://rpg-creature-search-app.freecodecamp.rocks).

## User Stories

*   You should have an input element with an `id` of `search-input`, and is required.
*   You should have a button element with an `id` of `search-button`.
*   You should have an element with an `id` of `creature-name`.
*   You should have an element with an `id` of `creature-id`.
*   You should have an element with an `id` of `weight`.
*   You should have an element with an `id` of `height`.
*   You should have an element with an `id` of `types`.
*   You should have an element with an `id` of `hp`.
*   You should have an element with an `id` of `attack`.
*   You should have an element with an `id` of `defense`.
*   You should have an element with an `id` of `special-attack`.
*   You should have an element with an `id` of `special-defense`.
*   You should have an element with an `id` of `speed`.
*   When the `#search-input` element contains the value "Red" and the `#search-button` element is clicked, an alert should appear with the text "Creature not found".
*   When the `#search-input` element contains the value "Pyrolynx" and the `#search-button` element is clicked, the values in the `#creature-name`, `#creature-id`, `#weight`, `#height`, `#hp`, `#attack`, `#defense`, `#special-attack`, `#special-defense`, and `#speed` elements should be "PYROLYNX", "#1" or "1", "Weight: 42" or "42", "Height: 32" or "32", "65", "80", "50", "90", "55", and "100", respectively.
*   When the `#search-input` element contains the value "Pyrolynx" and the `#search-button` element is clicked, a single element should be added within the `#types` element that contains the text "FIRE". The `#types` element content should be cleared between searches.
*   When the `#search-input` element contains the value `2` and the `#search-button` element is clicked, the values in the `#creature-name`, `#creature-id`, `#weight`, `#height`, `#hp`, `#attack`, `#defense`, `#special-attack`, `#special-defense`, and `#speed` elements should be "AQUOROC", "#2" or "2", "Weight: 220" or "220", "Height: 53" or "53", "85", "90", "120", "60", "70", and "40", respectively.
*   When the `#search-input` element contains the value `2` and the `#search-button` element is clicked, two elements should be added within the `#types` element that contain text values "WATER" and "ROCK", respectively. The `#types` element content should be cleared between searches.
*   When the `#search-input` element contains an invalid creature name, and the `#search-button` element is clicked, an alert should appear with the text "Creature not found".
*   When the `#search-input` element contains a valid creature ID and the `#search-button` element is clicked, the UI should be filled with the correct data.

## Instructions

Fulfill the user stories and pass all the tests below to complete this project. Give it your own personal style. Happy Coding!

**Note**: When running the tests there will be a slight delay. Please wait a few seconds to allow the tests to finish. Do not refresh the page before they are done.

RPG Creature API
Usage
- Use the endpoint https://rpg-creature-api.freecodecamp.rocks/api/creatures to see a list of all valid creature names and ID numbers.
- Use the endpoint https://rpg-creature-api.freecodecamp.rocks/api/creature/{name-or-id} to get data for a creature, where {name-or-id} is the creature's name or ID number.

Example Requests
Click any of the example requests below to see its response.

All valid Creatures: https://rpg-creature-api.freecodecamp.rocks/api/creatures
Pyrolynx:
- https://rpg-creature-api.freecodecamp.rocks/api/creature/pyrolynx
- https://rpg-creature-api.freecodecamp.rocks/api/creature/1

Available Creatures:
List of available creatures 1 through 10
ID	Name
1	Pyrolynx
2	Aquoroc
3	Voltadon
4	Floraspine
5	Cryostag
6	Terradon
7	Emberapod
8	Lunaclaw
9	Quillquake
10	Mystifin
List of available creatures 11 through 20
ID	Name
11	Dracilume
12	Thornaconda
13	Frostbyte
14	Graviboa
15	Zephyreon
16	Blazebore
17	Brontogale
18	Shadeelisk
19	Titanule
20	Faegis

## 5 Real Life Projects with RPG Creature Search App

Here are 5 real-life MERN stack project ideas with implementation approaches similar to the RPG Creature Search App:

## 1. **Recipe Finder & Meal Planner**

**Idea:** A comprehensive recipe search app that helps users find recipes based on ingredients, dietary restrictions, and cooking time.

**Implementation Approach:**
```javascript
// Similar to creature search but for recipes
const searchRecipes = async (ingredients, dietary, maxTime) => {
  const response = await fetch(`/api/recipes?ingredients=${ingredients}&dietary=${dietary}&maxTime=${maxTime}`);
  return response.json();
};

// MongoDB Schema
const recipeSchema = {
  name: String,
  ingredients: [{
    name: String,
    quantity: String,
    unit: String
  }],
  dietaryTags: [String], // vegan, gluten-free, etc.
  prepTime: Number,
  cookTime: Number,
  instructions: [String],
  nutrition: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number
  },
  image: String,
  rating: Number
};
```

**Features:**
- Search by ingredients (what's in your fridge)
- Filter by dietary preferences
- Meal planning calendar
- Shopping list generator
- User recipe collections

---

## 2. **Local Business Directory & Review Platform**

**Idea:** A Yelp-like platform for discovering and reviewing local businesses with advanced filtering.

**Implementation Approach:**
```javascript
// Similar search functionality for businesses
const searchBusinesses = async (location, category, filters) => {
  const response = await fetch(`/api/businesses?location=${location}&category=${category}&filters=${JSON.stringify(filters)}`);
  return response.json();
};

// MongoDB Schema
const businessSchema = {
  name: String,
  category: String, // restaurant, salon, gym, etc.
  location: {
    address: String,
    city: String,
    state: String,
    coordinates: { lat: Number, lng: Number }
  },
  contact: {
    phone: String,
    email: String,
    website: String
  },
  hours: {
    monday: { open: String, close: String },
    // ... other days
  },
  amenities: [String], // wifi, parking, delivery, etc.
  images: [String],
  rating: Number,
  reviews: [{
    userId: ObjectId,
    rating: Number,
    comment: String,
    date: Date
  }]
};
```

**Features:**
- Location-based business search
- Advanced filtering (price range, ratings, amenities)
- User reviews and ratings
- Business owner dashboard
- Favorite businesses list

---

## 3. **Job Board & Career Platform**

**Idea:** A modern job search platform connecting employers with job seekers.

**Implementation Approach:**
```javascript
// Job search similar to creature search
const searchJobs = async (keywords, location, filters) => {
  const response = await fetch(`/api/jobs?keywords=${keywords}&location=${location}&filters=${JSON.stringify(filters)}`);
  return response.json();
};

// MongoDB Schema
const jobSchema = {
  title: String,
  company: {
    name: String,
    logo: String,
    description: String
  },
  location: String,
  remote: Boolean,
  type: String, // full-time, part-time, contract
  salary: {
    min: Number,
    max: Number,
    currency: String
  },
  description: String,
  requirements: [String],
  benefits: [String],
  skills: [String],
  applicationDeadline: Date,
  postedDate: Date,
  applications: [{
    userId: ObjectId,
    resume: String,
    coverLetter: String,
    appliedDate: Date
  }]
};
```

**Features:**
- Advanced job search with filters
- Company profiles
- Application tracking system
- Resume builder
- Job alerts and notifications

---

## 4. **Fitness Tracker & Workout Planner**

**Idea:** A comprehensive fitness app for tracking workouts, nutrition, and progress.

**Implementation Approach:**
```javascript
// Search for exercises similar to creature search
const searchExercises = async (muscleGroup, equipment, difficulty) => {
  const response = await fetch(`/api/exercises?muscleGroup=${muscleGroup}&equipment=${equipment}&difficulty=${difficulty}`);
  return response.json();
};

// MongoDB Schema
const exerciseSchema = {
  name: String,
  muscleGroup: [String], // chest, legs, back, etc.
  equipment: [String], // dumbbell, bodyweight, machine, etc.
  difficulty: String, // beginner, intermediate, advanced
  instructions: [String],
  videoUrl: String,
  images: [String],
  setsReps: {
    beginner: { sets: Number, reps: String },
    intermediate: { sets: Number, reps: String },
    advanced: { sets: Number, reps: String }
  }
};

const workoutSchema = {
  userId: ObjectId,
  name: String,
  exercises: [{
    exerciseId: ObjectId,
    sets: Number,
    reps: String,
    weight: Number,
    restTime: Number
  }],
  duration: Number,
  caloriesBurned: Number,
  completed: Boolean,
  date: Date
};
```

**Features:**
- Exercise library with search
- Custom workout creation
- Progress tracking with charts
- Nutrition logging
- Social features (share workouts, follow friends)

---

## 5. **E-commerce Platform with Advanced Search**

**Idea:** A full-featured e-commerce platform with sophisticated product search and filtering.

**Implementation Approach:**
```javascript
// Product search with multiple filters
const searchProducts = async (query, category, filters, sortBy) => {
  const response = await fetch(`/api/products?query=${query}&category=${category}&filters=${JSON.stringify(filters)}&sortBy=${sortBy}`);
  return response.json();
};

// MongoDB Schema
const productSchema = {
  name: String,
  description: String,
  category: String,
  subcategory: String,
  brand: String,
  price: Number,
  originalPrice: Number,
  images: [String],
  variants: [{
    size: String,
    color: String,
    stock: Number,
    sku: String
  }],
  specifications: Map, // key-value pairs for tech specs
  reviews: [{
    userId: ObjectId,
    rating: Number,
    title: String,
    comment: String,
    date: Date,
    verified: Boolean
  }],
  tags: [String],
  featured: Boolean,
  inventory: Number
};

const orderSchema = {
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    variant: Object,
    quantity: Number,
    price: Number
  }],
  total: Number,
  status: String, // pending, confirmed, shipped, delivered
  shippingAddress: Object,
  paymentMethod: String,
  orderDate: Date
};
```

**Features:**
- Advanced product search and filtering
- User reviews and ratings
- Shopping cart and wishlist
- Order tracking
- Recommendation engine
- Admin dashboard for inventory management

---

## Common Implementation Patterns Across All Projects:

1. **Search & Filter System** (like the creature search)
2. **User Authentication & Profiles**
3. **CRUD Operations** (Create, Read, Update, Delete)
4. **File Upload** (images, documents)
5. **Real-time Features** (notifications, live updates)
6. **Admin Dashboard** for content management
7. **Responsive Design** for mobile and desktop

Each project can start with a basic search implementation similar to the RPG Creature App and gradually add more sophisticated features as the project grows.