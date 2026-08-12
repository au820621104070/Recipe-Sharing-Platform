require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");

const Recipe = require("../models/Recipe");
const User = require("../models/User");

const recipes = [
  {
    title: "Chicken Biryani",
    description:
      "A flavorful South Indian style chicken biryani made with basmati rice, chicken and aromatic spices.",
    ingredients: [
      "500g chicken",
      "2 cups basmati rice",
      "2 onions",
      "2 tomatoes",
      "Ginger garlic paste",
      "Biryani masala",
      "Mint leaves",
      "Coriander leaves",
      "Salt",
      "Oil"
    ],
    steps: [
      "Wash and soak the basmati rice for 20 minutes.",
      "Marinate the chicken with spices, salt and ginger garlic paste.",
      "Cook the onions and tomatoes with aromatic spices.",
      "Add the marinated chicken and cook until almost done.",
      "Add soaked rice and enough water.",
      "Cover and cook until the rice is completely cooked.",
      "Garnish with mint and coriander leaves."
    ],
    category: "Indian",
    image: "/uploads/Chicken-briyani.jpg"
  },

  {
    title: "Masala Dosa",
    description:
      "Crispy South Indian dosa served with a delicious spiced potato filling.",
    ingredients: [
      "Dosa batter",
      "3 potatoes",
      "1 onion",
      "Green chillies",
      "Mustard seeds",
      "Curry leaves",
      "Turmeric",
      "Salt",
      "Oil"
    ],
    steps: [
      "Boil and mash the potatoes.",
      "Heat oil and add mustard seeds and curry leaves.",
      "Add onions, green chillies and turmeric.",
      "Add mashed potatoes and mix well.",
      "Heat a dosa pan.",
      "Spread the batter thinly.",
      "Place the potato filling in the center.",
      "Fold and serve hot."
    ],
    category: "Indian",
    image: "/uploads/masala-dosa.jpg.jpg"
  },

  {
    title: "Paneer Butter Masala",
    description:
      "Soft paneer cooked in a creamy tomato and butter gravy.",
    ingredients: [
      "250g paneer",
      "3 tomatoes",
      "1 onion",
      "Butter",
      "Ginger garlic paste",
      "Garam masala",
      "Chilli powder",
      "Salt",
      "Fresh cream"
    ],
    steps: [
      "Cut the paneer into small cubes.",
      "Prepare the tomato and onion gravy.",
      "Add ginger garlic paste and spices.",
      "Add butter and cook the gravy.",
      "Add paneer cubes.",
      "Add fresh cream and simmer for a few minutes.",
      "Serve hot with naan or rice."
    ],
    category: "Indian",
    image: "/uploads/Paneer-Butter-Masala.jpg.jpg"
  },

  {
    title: "Pasta Alfredo",
    description:
      "Creamy Italian pasta prepared with butter, cream and Parmesan cheese.",
    ingredients: [
      "200g pasta",
      "2 tablespoons butter",
      "1 cup fresh cream",
      "Parmesan cheese",
      "Garlic",
      "Black pepper",
      "Salt"
    ],
    steps: [
      "Boil the pasta until tender.",
      "Melt butter in a pan.",
      "Add chopped garlic and cook briefly.",
      "Add fresh cream and simmer.",
      "Add Parmesan cheese.",
      "Season with salt and black pepper.",
      "Add the cooked pasta and mix well.",
      "Serve hot."
    ],
    category: "Italian",
    image: "/uploads/alfredo-pasta.jpg"
  },

  {
    title: "Vegetable Fried Rice",
    description:
      "Quick and colorful fried rice prepared with fresh vegetables and cooked rice.",
    ingredients: [
      "2 cups cooked rice",
      "Carrot",
      "Beans",
      "Capsicum",
      "Spring onion",
      "Garlic",
      "Soy sauce",
      "Pepper",
      "Salt",
      "Oil"
    ],
    steps: [
      "Heat oil in a wok.",
      "Add chopped garlic and vegetables.",
      "Stir-fry the vegetables on high heat.",
      "Add cooked rice.",
      "Add soy sauce, pepper and salt.",
      "Mix everything well.",
      "Garnish with spring onions.",
      "Serve hot."
    ],
    category: "Chinese",
    image: "/uploads/veg-fried-rice.jpg"
  },

  {
    title: "Gulab Jamun",
    description:
      "Soft and sweet Indian dessert soaked in warm sugar syrup.",
    ingredients: [
      "Milk powder",
      "All-purpose flour",
      "Milk",
      "Sugar",
      "Water",
      "Cardamom",
      "Oil for frying"
    ],
    steps: [
      "Prepare a soft dough using milk powder, flour and milk.",
      "Make small smooth balls from the dough.",
      "Prepare sugar syrup using sugar, water and cardamom.",
      "Deep fry the balls until golden brown.",
      "Allow them to soak in the warm sugar syrup.",
      "Serve after soaking."
    ],
    category: "Dessert",
    image: "/uploads/gulab-jamun.jpg.jpg"
  },

  {
    title: "Vegetable Sandwich",
    description:
      "A quick and healthy sandwich packed with fresh vegetables.",
    ingredients: [
      "Bread slices",
      "Tomato",
      "Cucumber",
      "Onion",
      "Green chutney",
      "Butter",
      "Cheese",
      "Salt"
    ],
    steps: [
      "Spread butter and green chutney on the bread.",
      "Arrange sliced vegetables on the bread.",
      "Add cheese and a little salt.",
      "Cover with another bread slice.",
      "Toast until lightly golden.",
      "Cut and serve."
    ],
    category: "Fast Food",
    image: "/uploads/veg-sandwich.jpg"
  },

{
  title: "Fruit Salad",
  description:
    "A refreshing healthy fruit salad made with seasonal fruits.",
  ingredients: [
    "Apple",
    "Banana",
    "Orange",
    "Grapes",
    "Pomegranate",
    "Honey",
    "Lemon juice"
  ],
  steps: [
    "Wash and cut all the fruits.",
    "Add the fruits to a large bowl.",
    "Add honey and lemon juice.",
    "Mix gently.",
    "Serve immediately."
  ],
  category: "Healthy",
  image: "/uploads/Fruit-Salad.jpg.webp"
},

  {
    title: "Idli Sambar",
    description:
      "Soft South Indian idlis served with delicious homemade sambar.",
    ingredients: [
      "Idli batter",
      "Toor dal",
      "Carrot",
      "Drumstick",
      "Tomato",
      "Onion",
      "Sambar powder",
      "Mustard seeds",
      "Curry leaves",
      "Salt"
    ],
    steps: [
      "Pour idli batter into greased idli moulds.",
      "Steam for around 10 to 12 minutes.",
      "Cook the toor dal until soft.",
      "Cook vegetables with tomato and onion.",
      "Add sambar powder and cooked dal.",
      "Prepare a tempering using mustard seeds and curry leaves.",
      "Serve hot idlis with sambar."
    ],
    category: "Breakfast",
    image: "/uploads/Idli-Sambar.jpg"
  },

  {
    title: "Chicken Noodles",
    description:
      "Simple Indo-Chinese chicken noodles with vegetables and savory sauce.",
    ingredients: [
      "200g noodles",
      "Chicken",
      "Carrot",
      "Capsicum",
      "Onion",
      "Garlic",
      "Soy sauce",
      "Pepper",
      "Salt",
      "Oil"
    ],
    steps: [
      "Cook the noodles and drain them.",
      "Cook the chicken in a hot pan.",
      "Add garlic and vegetables.",
      "Add the cooked noodles.",
      "Add soy sauce and pepper.",
      "Toss everything together.",
      "Serve hot."
    ],
    category: "Chinese",
    image: "/uploads/Chicken-Noodles.jpg"
  }
];

async function seedRecipes() {
  try {
    // Connect to MongoDB
    await connectDB();

    console.log("MongoDB connected.");

    // Find or create demo user
    let user = await User.findOne({
      email: "recipehub.demo@gmail.com"
    });

    if (!user) {
      user = await User.create({
        name: "RecipeHub Demo",
        email: "recipehub.demo@gmail.com",
        password: "RecipeHub@123"
      });

      console.log("Demo user created.");
    } else {
      console.log("Demo user found.");
    }

    // Remove ONLY recipes belonging to the demo user.
    // This prevents duplicate seeded recipes.
    await Recipe.deleteMany({});

    console.log("Old demo recipes removed.");

    // Add demo user's ID to every recipe
    const recipesWithAuthor = recipes.map((recipe) => ({
      ...recipe,
      author: user._id
    }));

    // Insert recipes
    await Recipe.insertMany(recipesWithAuthor);

    console.log(
      `${recipesWithAuthor.length} recipes added successfully.`
    );

    console.log("Recipe images:");

    recipesWithAuthor.forEach((recipe) => {
      console.log(`${recipe.title} -> ${recipe.image}`);
    });

  } catch (error) {
    console.error("Seed error:", error.message);
  } finally {
    // Close MongoDB connection
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
}

seedRecipes();