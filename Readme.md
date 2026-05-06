# 🍽️ Recipe API

A RESTful backend API built using **Node.js**, **Express.js**, and **MongoDB** for managing recipes. This project allows users to create, read, update, and delete recipes.

---

## 🚀 Features

* Create a new recipe
* Get all recipes (with pagination)
* Get a recipe by ID
* Update a recipe
* Delete a recipe
* MongoDB integration using Mongoose
* Clean MVC folder structure

---

## 🏗️ Project Structure

```
RECIPE/
│
├── node_modules/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controller/
│   │   └── recipes.controller.js
│   ├── module/
│   │   └── recipes.module.js
│   ├── routes/
│   │   └── recpie.routes.js
│   └── app.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
```

---

## ⚙️ Installation

1. Clone the repository:

```bash
git clone <https://github.com/krishankantmishra/Recipe-search-node>
cd RECIPE
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```
MONGO_URI=your_mongodb_connection_string
```

4. Run the server:

```bash
npm start
```

Server will run on:

```
http://localhost:3000
```

---

## 📡 API Endpoints

### Base URL

```
/api/recipe
```

---

### 📝 Create Recipe

**POST** `/createRecipe`

```json
{
  "title": "Pasta",
  "ingredients": "Noodles, Sauce",
  "instructions": "Boil and mix",
  "category": "Italian"
}
```

---

### 📋 Get All Recipes

**GET** `/getAllRecipes`

---

### 🔍 Get Recipe By ID

**GET** `/getRecipeById/:id`

---

### ✏️ Update Recipe

**PUT** `/updateRecipe/:id`

---

### ❌ Delete Recipe

**DELETE** `/deleteRecipe/:id`

---

## 🧠 Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* dotenv

---

## 👨‍💻 Author

Krishan Kant Mishra

---

## 📄 License

This project is licensed under the MIT License.
