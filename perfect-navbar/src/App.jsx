import Navbar from "./components/Navbar/Navbar";

const mealPlannerMenu = [
  { id: "home", label: "Home", href: "#home" },
  {
    id: "meals",
    label: "Meals",
    children: [
      { id: "browse-meals", label: "Browse Meals", href: "#browse-meals" },
      { id: "add-meal", label: "Add a Meal", href: "#add-meal" },
    ],
  },
  {
    id: "plan",
    label: "Meal Plan",
    children: [
      { id: "this-week", label: "This Week", href: "#this-week" },
      { id: "by-day", label: "Plan by Day", href: "#by-day" },
      { id: "dinner-ideas", label: "Dinner Ideas", href: "#dinner-ideas" },
    ],
  },
  { id: "recipes", label: "Recipes", href: "#recipes" },
];

const plantopediaMenu = [
  { id: "plants-home", label: "Home", href: "#plantopedia" },
  {
    id: "browse",
    label: "Browse Plants",
    children: [
      { id: "houseplants", label: "Houseplants", href: "#houseplants" },
      { id: "succulents", label: "Succulents", href: "#succulents" },
      { id: "herbs", label: "Herbs", href: "#herbs" },
    ],
  },
  {
    id: "care",
    label: "Care Guides",
    children: [
      { id: "watering", label: "Watering", href: "#watering" },
      { id: "sunlight", label: "Sunlight", href: "#sunlight" },
      { id: "soil", label: "Soil & Repotting", href: "#soil" },
    ],
  },
  { id: "my-garden", label: "My Garden", href: "#my-garden" },
];

const App = () => {
  return (
    <>
      <Navbar brand="Meal Planner" items={mealPlannerMenu} theme="light" />
      <Navbar brand="Plantopedia" items={plantopediaMenu} theme="dark" />
    </>
  );
};

export default App;