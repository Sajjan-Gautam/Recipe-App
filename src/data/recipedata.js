
const RECIPES = [
  {
    id: "pizza",
    title: "Classic Margherita Pizza",
    image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=600",
    description: "A simple yet delicious Italian pizza topped with fresh tomatoes, mozzarella cheese, and fragrant basil leaves.",
    cookTime: "15 mins",
    servings: 2,
    ingredients: [
      "1 pre-made pizza dough ball",
      "1/2 cup tomato sauce",
      "1 cup fresh mozzarella cheese, shredded",
      "A handful of fresh basil leaves",
      "1 tablespoon olive oil"
    ],
    steps: [
      "Preheat your oven to 450°F (230°C).",
      "Roll out the pizza dough on a floured surface into a large circle.",
      "Spread the tomato sauce evenly over the dough, leaving a small border around the edges.",
      "Sprinkle the mozzarella cheese evenly over the sauce.",
      "Bake for 12-15 minutes until the crust is golden brown and the cheese is bubbly.",
      "Top with fresh basil leaves and a drizzle of olive oil before slicing."
    ]
  },
  {
    id: "pasta",
    title: "Creamy Carbonara",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=600",
    description: "A rich and savory classic Roman pasta dish made with eggs, hard cheese, cured pork, and black pepper.",
    cookTime: "20 mins",
    servings: 3,
    ingredients: [
      "200g spaghetti pasta",
      "100g pancetta or bacon, diced",
      "2 large eggs",
      "1/2 cup Pecorino Romano or Parmesan cheese, grated",
      "1 teaspoon freshly cracked black pepper"
    ],
    steps: [
      "Cook the spaghetti in a large pot of boiling salted water according to the package instructions.",
      "While pasta cooks, fry the diced pancetta in a pan over medium heat until crispy, then turn off the heat.",
      "In a small bowl, whisk the eggs and grated cheese together thoroughly.",
      "Drain the pasta, reserving 1/2 cup of the starchy pasta water.",
      "Add the hot pasta immediately into the pan with the pancetta.",
      "Pour the egg and cheese mixture over the pasta, tossing rapidly. The residual heat will create a creamy sauce without scrambling the eggs. Add a splash of pasta water if it feels too dry."
    ]
  },
  {
    id: "burger",
    title: "Classic Beef Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600",
    description: "Juicy, grilled homemade beef patties tucked inside toasted brioche buns with classic fresh toppings.",
    cookTime: "15 mins",
    servings: 4,
    ingredients: [
      "500g ground beef",
      "4 brioche burger buns",
      "4 cheddar cheese slices",
      "1 crisp lettuce, pulled into leaves",
      "1 large tomato, sliced",
      "Salt and pepper to taste"
    ],
    steps: [
      "Divide the ground beef into 4 equal portions and shape them into round patties.",
      "Season both sides of the patties generously with salt and black pepper.",
      "Heat a grill pan or outdoor grill over medium-high heat and cook the patties for 4-5 minutes on each side.",
      "Place a slice of cheese on top of each patty during the final minute of cooking so it melts.",
      "Toast the burger buns lightly on the grill.",
      "Assemble the burgers with the bottom bun, lettuce, juicy beef patty, tomato slices, and top bun."
    ]
  },
  {
    id: "salad",
    title: "Crispy Caesar Salad",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=600",
    description: "A fresh and crunchy green salad made with romaine lettuce, crunchy croutons, and a creamy, tangy Caesar dressing.",
    cookTime: "10 mins",
    servings: 2,
    ingredients: [
      "1 large head of romaine lettuce, chopped",
      "1 cup crunchy croutons",
      "1/4 cup grated Parmesan cheese",
      "1/3 cup creamy Caesar dressing",
      "1/2 lemon, juiced"
    ],
    steps: [
      "Wash, dry, and thoroughly chop the romaine lettuce into bite-sized pieces.",
      "Place the chopped lettuce into a large mixing bowl.",
      "Add the croutons and half of the grated Parmesan cheese into the bowl.",
      "Drizzle the Caesar dressing and fresh lemon juice over the greens.",
      "Toss everything together gently until the lettuce leaves are evenly coated.",
      "Garnish with the remaining Parmesan cheese and serve immediately."
    ]
  },
  {
    id: "pancakes",
    title: "Fluffy Buttermilk Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=600",
    description: "Golden, light, and incredibly soft pancakes that melt in your mouth, perfect for a cozy weekend breakfast.",
    cookTime: "15 mins",
    servings: 3,
    ingredients: [
      "1 cup all-purpose flour",
      "2 tablespoons sugar",
      "1 teaspoon baking powder",
      "1 cup buttermilk",
      "1 large egg",
      "2 tablespoons melted butter"
    ],
    steps: [
      "In a large bowl, whisk together the flour, sugar, and baking powder.",
      "In a separate smaller bowl, mix the buttermilk, egg, and melted butter.",
      "Pour the wet ingredients into the dry ingredients and stir gently until just combined (some small lumps are completely fine).",
      "Heat a non-stick skillet over medium heat and grease lightly with a little butter.",
      "Pour 1/4 cup of batter onto the skillet for each pancake.",
      "Cook until bubbles form on the surface, then flip and cook the other side until golden brown."
    ]
  },
  {
    id: "tacos",
    title: "Zesty Chicken Tacos",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=600",
    description: "Flavor-packed street-style tacos loaded with seasoned chicken, fresh onions, cilantro, and tangy lime.",
    cookTime: "25 mins",
    servings: 4,
    ingredients: [
      "400g chicken breast, diced",
      "1 tablespoon taco seasoning",
      "8 small corn or flour tortillas",
      "1/2 finely chopped white onion",
      "1/4 cup fresh cilantro, chopped",
      "1 lime, cut into wedges"
    ],
    steps: [
      "Toss the diced chicken breast with the taco seasoning until fully coated.",
      "Heat a splash of oil in a skillet over medium-high heat and sauté the chicken for 8-10 minutes until cooked through.",
      "Warm the tortillas in a dry skillet for 30 seconds on each side until pliable.",
      "Fill each warm tortilla with a generous spoonful of the cooked seasoned chicken.",
      "Top with the finely chopped white onion and fresh cilantro.",
      "Serve warm with lime wedges on the side for squeezing over the top."
    ]
  },
  {
    id: "brownies",
    title: "Fudgy Chocolate Brownies",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600",
    description: "Rich, dense, and ultra-fudgy chocolate brownies topped with a perfectly crinkly top crust.",
    cookTime: "25 mins",
    servings: 9,
    ingredients: [
      "1/2 cup unsalted butter, melted",
      "1 cup granulated sugar",
      "2 large eggs",
      "1/3 cup unsweetened cocoa powder",
      "1/2 cup all-purpose flour",
      "1/2 cup chocolate chips"
    ],
    steps: [
      "Preheat your oven to 350°F (175°C) and grease an 8x8 inch baking pan.",
      "In a medium bowl, whisk together the melted butter and granulated sugar.",
      "Add the eggs one at a time, beating thoroughly after each addition.",
      "Sift in the cocoa powder and all-purpose flour, stirring gently until a smooth batter forms.",
      "Fold in the chocolate chips evenly.",
      "Spread the batter into the pan and bake for 22-25 minutes. Let cool completely before slicing into squares."
    ]
  },
  {
    id: "stirfry",
    title: "Garlic Vegetable Stir-Fry",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600",
    description: "A colorful, vibrant mix of crisp vegetables tossed in a savory, aromatic garlic and soy sauce.",
    cookTime: "12 mins",
    servings: 2,
    ingredients: [
      "1 cup broccoli florets",
      "1 bell pepper, sliced",
      "1 carrot, thinly sliced",
      "3 cloves garlic, minced",
      "2 tablespoons soy sauce",
      "1 tablespoon sesame oil"
    ],
    steps: [
      "Heat the sesame oil in a large wok or skillet over high heat.",
      "Add the minced garlic and fry for 30 seconds until fragrant, being careful not to burn it.",
      "Toss in the broccoli, sliced bell pepper, and carrot.",
      "Stir-fry the vegetables continuously for 5-7 minutes until they are tender-crisp.",
      "Pour the soy sauce over the vegetables and toss rapidly for another minute.",
      "Remove from heat and serve hot, optionally over steamed rice."
    ]
  },
  {
    id: "friedrice",
    title: "Classic Egg Fried Rice",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=600",
    description: "The ultimate quick comfort food made with day-old cold rice, scrambled eggs, peas, carrots, and savory soy sauce.",
    cookTime: "10 mins",
    servings: 2,
    ingredients: [
      "2 cups cooked rice (preferably leftover and cold)",
      "2 large eggs, beaten",
      "1/2 cup frozen peas and diced carrots mix",
      "2 tablespoons soy sauce",
      "2 green onions, sliced"
    ],
    steps: [
      "Heat a tablespoon of oil in a large skillet over medium-high heat.",
      "Pour in the beaten eggs and scramble them gently until cooked through, then remove them from the pan and set aside.",
      "Add a bit more oil to the same pan and sauté the peas and carrots for 2 minutes.",
      "Add the cold rice to the pan, breaking up any large clumps with a spoon.",
      "Drizzle the soy sauce over the rice and stir-fry for 3-4 minutes until hot.",
      "Stir the scrambled eggs and sliced green onions back into the rice, toss together, and serve."
    ]
  },
  {
    id: "smoothie",
    title: "Berry Banana Smoothie",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=600",
    description: "A thick, refreshing, and naturally sweet breakfast smoothie packed with mixed berries, banana, and yogurt.",
    cookTime: "5 mins",
    servings: 1,
    ingredients: [
      "1 cup frozen mixed berries (strawberries, blueberries, raspberries)",
      "1 ripe banana",
      "1/2 cup plain or Greek yogurt",
      "1/2 cup milk (or plant-based alternative)",
      "1 tablespoon honey (optional)"
    ],
    steps: [
      "Peel the ripe banana and break it into a few smaller chunks.",
      "Add the banana chunks, frozen mixed berries, yogurt, and milk into a high-speed blender.",
      "Add the honey if you prefer a sweeter smoothie taste.",
      "Secure the blender lid tightly and blend on high for 60-90 seconds until completely smooth and creamy.",
      "Pour into a tall glass and enjoy cold immediately."
    ]
  }
];
export default RECIPES;