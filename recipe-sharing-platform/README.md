# RecipeHub – Recipe Sharing Platform

A full-stack web app where people can register, log in, and share their own recipes with others. Built as an Intermediate Stage (Task 2) project for a Full Stack Developer internship.

## Description

RecipeHub lets users create an account, publish recipes with a photo, browse recipes shared by everyone, search by name, filter by category, and manage (edit/delete) their own recipes. It's a hands-on demonstration of authentication, authorization, CRUD operations, file uploads, and a React + Node/Express + MongoDB stack working together.

## Features

- User registration and login (JWT-based authentication)
- Passwords hashed with bcrypt — never stored in plain text
- Create, view, edit, and delete recipes
- Only the recipe's owner can edit or delete it
- Recipe image upload (Multer)
- Search recipes by name (case-insensitive)
- Filter recipes by category
- "My Recipes" page showing only the logged-in user's recipes
- Protected routes on the frontend (redirects to login if not authenticated)
- Loading, error, and empty states throughout
- Responsive design (mobile, tablet, desktop)

## Technologies Used

- React, React Router, Axios
- Node.js, Express.js
- MongoDB, Mongoose (MongoDB Atlas)
- JWT (jsonwebtoken)
- bcryptjs
- Multer

## Project Structure

```
recipe-sharing-platform/
├── backend/
│   ├── config/        # MongoDB connection
│   ├── controllers/    # Route logic (auth, recipes)
│   ├── middleware/    # JWT auth check, image upload handling
│   ├── models/         # Mongoose schemas (User, Recipe)
│   ├── routes/         # Express route definitions
│   ├── uploads/        # Uploaded recipe images (gitignored)
│   └── server.js
└── frontend/
    └── src/
        ├── components/  # Navbar, RecipeCard, SearchBar, ProtectedRoute
        ├── pages/       # Home, Login, Register, AddRecipe, EditRecipe, RecipeDetails, MyRecipes
        └── services/    # Axios instance (api.js)
```

## Installation

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

## Environment Variables

Copy `.env.example` to `.env` in both `backend/` and `frontend/`, then fill in real values. Never commit the actual `.env` file.

**backend/.env**
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
```

> Note: images are currently stored locally in `backend/uploads/` and served by Express. Cloudinary variables are included for anyone who wants to swap in cloud image hosting later — just update `uploadMiddleware.js` to use `multer-storage-cloudinary` instead of disk storage.

## Running the Project

```bash
cd backend
npm run dev
```

```bash
cd frontend
npm run dev
```

Backend runs on `http://localhost:5000`, frontend on `http://localhost:5173`.

## API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Log in and receive a JWT |

### Recipes
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/recipes/all | Get all recipes |
| GET | /api/recipes/:id | Get a single recipe |
| GET | /api/recipes/search?name= | Search recipes by title |
| GET | /api/recipes/filter?category= | Filter recipes by category |
| GET | /api/recipes/my-recipes | Get the logged-in user's recipes (auth required) |
| POST | /api/recipes/create | Create a recipe (auth required) |
| PUT | /api/recipes/update/:id | Update a recipe (owner only) |
| DELETE | /api/recipes/delete/:id | Delete a recipe (owner only) |

## Screenshots

_Add screenshots here once the app is running locally._

## Future Improvements

- Favorites / bookmarking
- Recipe ratings
- Comments on recipes
- Pagination on the recipe list
- User profile pages
- Support for multiple images per recipe
