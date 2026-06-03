import CrispyChickenWings from "../assets/CrispyChickenWings-normal.png";
import GarlicBread from "../assets/GarlicBread-normal.png";
import LoadedFries from "../assets/LoadedFries-normal.png";
import SpringRolls from "../assets/SpringRolls-normal.png";
import MozzarellaSticks from "../assets/MozzarellaSticks-normal.png";
import ChickenCaesarSalad from "../assets/ChickenCeaserSalad-normal.png";
import ClassicBeefBurger from "../assets/ClassicBeefBurger-normal.png";
import CreamyAlfredoPasta from "../assets/CreamyAlfredoPasta-normal.png";
import JollofRiceCombo from "../assets/JollofRiceCombo-normal.png";
import FriedRiceSpecial from "../assets/FriedRiceSpecial-normal.png";
import ChickenWrap from "../assets/ChickenWrap-normal.png";
import PepperoniPizza from "../assets/PepperoniPizza-normal.png";
import BbqRibs from "../assets/BbqRibs-normal.png";
import GrilledChickenPlatter from "../assets/GrilledChickenPlatter-normal.png";
import SteakAndFries from "../assets/SteakAndFries-normal.png";
import SuyaBeefSkewers from "../assets/SuyaBeefSkewers-normal.png";
import LambChops from "../assets/LambChops-normal.png";
import MixedGrillCombo from "../assets/MixedGrillCombo-normal.png";
import GrilledSalmon from "../assets/GrilledSalmon-normal.png";
import ShrimpAlfredoPasta from "../assets/ShrimpAlfredoPasta-normal.png";
import FishAndChips from "../assets/FishAndChips-normal.png";
import SeafoodRice from "../assets/SeafoodRice-normal.png";
import LobsterTail from "../assets/LobsterTail-normal.png";
import CrispyCalamari from "../assets/CrispyCalamari-normal.png";
import ChocolateLavaCake from "../assets/ChocolateLavaCake-normal.png";
import CheesecakeSlice from "../assets/CheesecakeSlice-normal.png";
import IcecreamBowl from "../assets/IcecreamBowl-normal.png";
import BrownieSundae from "../assets/BrownieSundae-normal.png";
import PancakesStack from "../assets/PancakesStack-normal.png";
import FruitParfait from "../assets/FruitParfait-normal.png";
import FreshLemonade from "../assets/FreshLemonade-normal.png";
import Milkshake from "../assets/Milkshake-normal.png";
import IcedCoffee from "../assets/IcedCoffee-normal.png";
import Smoothie from "../assets/Smoothie-normal.png";
import SoftDrinks from "../assets/Softdrinks-normal.png";
import Mocktail from "../assets/Mocktail-normal.png";




export const menuItems = [
  // STARTERS (cat-1)
  {
    id: "item-1",
    name: "Crispy Chicken Wings",
    description: "Golden crispy wings tossed in bold, flavorful sauce.",
    price: 20000,
    image: CrispyChickenWings,
    cookingTime: "15 minutes",
    categoryId: "cat-1",
    slug: "crispy-chicken-wings",
    options: [
      { name: "Sauce", id: "opt-1" },
      { name: "Portion", id: "opt-2" }
    ]
  },
  {
    id: "item-2",
    name: "Garlic Bread",
    description: "Toasted bread infused with rich garlic butter.",
    price: 6000,
    image: GarlicBread,
    cookingTime: "8 minutes",
    categoryId: "cat-1",
    slug: "garlic-bread",
    options: [
      { name: "Add Cheese", id: "opt-1" },
      { name: "Crispiness", id: "opt-2" }
    ]
  },
  {
    id: "item-3",
    name: "Loaded Fries",
    description: "Crispy fries loaded with savory toppings.",
    price: 10000,
    image: LoadedFries,
    cookingTime: "12 minutes",
    categoryId: "cat-1",
    slug: "loaded-fries",
    options: [
      { name: "Topping", id: "opt-1" },
      { name: "Cheese Level", id: "opt-2" }
    ]
  },
  {
    id: "item-4",
    name: "Spring Rolls",
    description: "Crunchy rolls filled with flavorful ingredients.",
    price: 8000,
    image: SpringRolls,
    cookingTime: "10 minutes",
    categoryId: "cat-1",
    slug: "spring-rolls",
    options: [
      { name: "Filling", id: "opt-1" },
      { name: "Dip", id: "opt-2" }
    ]
  },
  {
    id: "item-5",
    name: "Mozzarella Sticks",
    description: "Crispy breaded mozzarella served with dip.",
    price: 9000,
    image: MozzarellaSticks,
    cookingTime: "10 minutes",
    categoryId: "cat-1",
    slug: "mozzarella-sticks",
    options: [
      { name: "Dip", id: "opt-1" }
    ]
  },
  {
    id: "item-6",
    name: "Chicken Caesar Salad",
    description: "Fresh lettuce topped with chicken and dressing.",
    price: 12000,
    image: ChickenCaesarSalad,
    cookingTime: "10 minutes",
    categoryId: "cat-1",
    slug: "chicken-caesar-salad",
    options: [
      { name: "Chicken Style", id: "opt-1" },
      { name: "Dressing", id: "opt-2" }
    ]
  },

  // MAIN COURSE (cat-2)
  {
    id: "item-7",
    name: "Classic Beef Burger",
    description: "Juicy beef burger served with your choice of side.",
    price: 18000,
    image: ClassicBeefBurger,
    cookingTime: "20 minutes",
    categoryId: "cat-2",
    slug: "classic-beef-burger",
    options: [
      { name: "Patty Size", id: "opt-1" },
      { name: "Side", id: "opt-2" }
    ]
  },
  {
    id: "item-8",
    name: "Creamy Alfredo Pasta",
    description: "Rich creamy pasta finished with your protein choice.",
    price: 17000,
    image: CreamyAlfredoPasta,
    cookingTime: "20 minutes",
    categoryId: "cat-2",
    slug: "creamy-alfredo-pasta",
    options: [
      { name: "Protein", id: "opt-1" },
      { name: "Pasta Type", id: "opt-2" }
    ]
  },
  {
    id: "item-9",
    name: "Jollof Rice Combo",
    description: "Classic smoky jollof rice paired with protein.",
    price: 15000,
    image: JollofRiceCombo,
    cookingTime: "18 minutes",
    categoryId: "cat-2",
    slug: "jollof-rice-combo",
    options: [
      { name: "Protein", id: "opt-1" },
      { name: "Spice Level", id: "opt-2" }
    ]
  },
  {
    id: "item-10",
    name: "Fried Rice Special",
    description: "Flavorful fried rice served with premium protein.",
    price: 15000,
    image: FriedRiceSpecial,
    cookingTime: "18 minutes",
    categoryId: "cat-2",
    slug: "fried-rice-special",
    options: [
      { name: "Protein", id: "opt-1" },
      { name: "Portion", id: "opt-2" }
    ]
  },
  {
    id: "item-11",
    name: "Chicken Wrap",
    description: "Soft tortilla packed with chicken and fresh veggies.",
    price: 12000,
    image: ChickenWrap,
    cookingTime: "15 minutes",
    categoryId: "cat-2",
    slug: "chicken-wrap",
    options: [
      { name: "Chicken Style", id: "opt-1" },
      { name: "Sauce", id: "opt-2" }
    ]
  },
  {
    id: "item-12",
    name: "Pepperoni Pizza",
    description: "Stone-baked pizza loaded with pepperoni and cheese.",
    price: 22000,
    image: PepperoniPizza,
    cookingTime: "25 minutes",
    categoryId: "cat-2",
    slug: "pepperoni-pizza",
    options: [
      { name: "Size", id: "opt-1" },
      { name: "Extra Cheese", id: "opt-2" }
    ]
  },

  // GRILL SPECIALS (cat-3)
  {
    id: "item-13",
    name: "BBQ Ribs",
    description: "Tender ribs glazed with smoky BBQ sauce.",
    price: 28000,
    image: BbqRibs,
    cookingTime: "30 minutes",
    categoryId: "cat-3",
    slug: "bbq-ribs",
    options: [
      { name: "Rack Size", id: "opt-1" },
      { name: "Side", id: "opt-2" }
    ]
  },
  {
    id: "item-14",
    name: "Grilled Chicken Platter",
    description: "Perfectly grilled chicken served with a side.",
    price: 18000,
    image: GrilledChickenPlatter,
    cookingTime: "22 minutes",
    categoryId: "cat-3",
    slug: "grilled-chicken-platter",
    options: [
      { name: "Spice Level", id: "opt-1" },
      { name: "Side", id: "opt-2" }
    ]
  },
  {
    id: "item-15",
    name: "Steak & Fries",
    description: "Grilled steak paired with crispy fries.",
    price: 32000,
    image: SteakAndFries,
    cookingTime: "25 minutes",
    categoryId: "cat-3",
    slug: "steak-and-fries",
    options: [
      { name: "Doneness", id: "opt-1" },
      { name: "Sauce", id: "opt-2" }
    ]
  },
  {
    id: "item-16",
    name: "Suya Beef Skewers",
    description: "Spicy Nigerian-style beef skewers grilled to perfection.",
    price: 14000,
    image: SuyaBeefSkewers,
    cookingTime: "18 minutes",
    categoryId: "cat-3",
    slug: "suya-beef-skewers",
    options: [
      { name: "Spice Level", id: "opt-1" },
      { name: "Add Extra Skewer", id: "opt-2" }
    ]
  },
  {
    id: "item-17",
    name: "Lamb Chops",
    description: "Juicy lamb chops grilled with signature seasoning.",
    price: 35000,
    image: LambChops,
    cookingTime: "28 minutes",
    categoryId: "cat-3",
    slug: "lamb-chops",
    options: [
      { name: "Side", id: "opt-1" },
      { name: "Sauce", id: "opt-2" }
    ]
  },
  {
    id: "item-18",
    name: "Mixed Grill Combo",
    description: "A hearty platter featuring multiple grilled favorites.",
    price: 40000,
    image: MixedGrillCombo,
    cookingTime: "35 minutes",
    categoryId: "cat-3",
    slug: "mixed-grill-combo",
    options: [
      { name: "Size", id: "opt-1" },
      { name: "Spice Level", id: "opt-2" }
    ]
  },

  // SEAFOOD (cat-4)
  {
    id: "item-19",
    name: "Grilled Salmon",
    description: "Fresh salmon grilled and finished with sauce.",
    price: 30000,
    image: GrilledSalmon,
    cookingTime: "25 minutes",
    categoryId: "cat-4",
    slug: "grilled-salmon",
    options: [
      { name: "Sauce", id: "opt-1" },
      { name: "Side", id: "opt-2" }
    ]
  },
  {
    id: "item-20",
    name: "Shrimp Alfredo Pasta",
    description: "Creamy Alfredo pasta loaded with juicy shrimp.",
    price: 22000,
    image: ShrimpAlfredoPasta,
    cookingTime: "22 minutes",
    categoryId: "cat-4",
    slug: "shrimp-alfredo-pasta",
    options: [
      { name: "Spice Level", id: "opt-1" },
      { name: "Extra Shrimp", id: "opt-2" }
    ]
  },
  {
    id: "item-21",
    name: "Fish & Chips",
    description: "Crispy battered fish served with golden fries.",
    price: 18000,
    image: FishAndChips,
    cookingTime: "20 minutes",
    categoryId: "cat-4",
    slug: "fish-and-chips",
    options: [
      { name: "Sauce", id: "opt-1" },
      { name: "Portion", id: "opt-2" }
    ]
  },
  {
    id: "item-22",
    name: "Seafood Rice",
    description: "Flavor-packed rice loaded with fresh seafood.",
    price: 24000,
    image: SeafoodRice,
    cookingTime: "25 minutes",
    categoryId: "cat-4",
    slug: "seafood-rice",
    options: [
      { name: "Seafood Type", id: "opt-1" },
      { name: "Spice Level", id: "opt-2" }
    ]
  },
  {
    id: "item-23",
    name: "Lobster Tail",
    description: "Succulent lobster tail served with your choice of side.",
    price: 45000,
    image: LobsterTail,
    cookingTime: "30 minutes",
    categoryId: "cat-4",
    slug: "lobster-tail",
    options: [
      { name: "Sauce", id: "opt-1" },
      { name: "Side", id: "opt-2" }
    ]
  },
  {
    id: "item-24",
    name: "Crispy Calamari",
    description: "Lightly battered calamari rings served with dip.",
    price: 15000,
    image: CrispyCalamari,
    cookingTime: "15 minutes",
    categoryId: "cat-4",
    slug: "crispy-calamari",
    options: [
      { name: "Dip", id: "opt-1" }
    ]
  },

  // DESSERTS (cat-5)
  {
    id: "item-25",
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a molten center.",
    price: 9000,
    image: ChocolateLavaCake,
    cookingTime: "12 minutes",
    categoryId: "cat-5",
    slug: "chocolate-lava-cake",
    options: [
      { name: "Ice Cream Add-on", id: "opt-1" },
      { name: "Drizzle", id: "opt-2" }
    ]
  },
  {
    id: "item-26",
    name: "Cheesecake Slice",
    description: "Creamy cheesecake topped with fruit goodness.",
    price: 8500,
    image: CheesecakeSlice,
    cookingTime: "5 minutes",
    categoryId: "cat-5",
    slug: "cheesecake-slice",
    options: [
      { name: "Topping", id: "opt-1" }
    ]
  },
  {
    id: "item-27",
    name: "Ice Cream Bowl",
    description: "Refreshing ice cream served in your favorite flavor.",
    price: 6000,
    image: IcecreamBowl,
    cookingTime: "3 minutes",
    categoryId: "cat-5",
    slug: "ice-cream-bowl",
    options: [
      { name: "Flavor", id: "opt-1" },
      { name: "Size", id: "opt-2" }
    ]
  },
  {
    id: "item-28",
    name: "Brownie Sundae",
    description: "Chocolate brownie topped with ice cream.",
    price: 8000,
    image: BrownieSundae,
    cookingTime: "8 minutes",
    categoryId: "cat-5",
    slug: "brownie-sundae",
    options: [
      { name: "Extra Chocolate", id: "opt-1" },
      { name: "Nuts", id: "opt-2" }
    ]
  },
  {
    id: "item-29",
    name: "Pancakes Stack",
    description: "Fluffy pancakes served with sweet toppings.",
    price: 8500,
    image: PancakesStack,
    cookingTime: "12 minutes",
    categoryId: "cat-5",
    slug: "pancakes-stack",
    options: [
      { name: "Syrup", id: "opt-1" },
      { name: "Fruit Add-on", id: "opt-2" }
    ]
  },
  {
    id: "item-30",
    name: "Fruit Parfait",
    description: "Layers of fresh fruit and creamy goodness.",
    price: 7000,
    image: FruitParfait,
    cookingTime: "5 minutes",
    categoryId: "cat-5",
    slug: "fruit-parfait",
    options: [
      { name: "Base", id: "opt-1" }
    ]
  },

  // DRINKS (cat-6)
  {
    id: "item-31",
    name: "Fresh Lemonade",
    description: "Refreshing lemonade made from fresh lemons.",
    price: 5000,
    image: FreshLemonade,
    cookingTime: "3 minutes",
    categoryId: "cat-6",
    slug: "fresh-lemonade",
    options: [
      { name: "Flavor", id: "opt-1" },
      { name: "Size", id: "opt-2" }
    ]
  },
  {
    id: "item-32",
    name: "Milkshake",
    description: "Creamy handcrafted milkshake in classic flavors.",
    price: 7000,
    image: Milkshake,
    cookingTime: "5 minutes",
    categoryId: "cat-6",
    slug: "milkshake",
    options: [
      { name: "Flavor", id: "opt-1" },
      { name: "Size", id: "opt-2" }
    ]
  },
  {
    id: "item-33",
    name: "Iced Coffee",
    description: "Chilled coffee blended for a smooth finish.",
    price: 6000,
    image: IcedCoffee,
    cookingTime: "4 minutes",
    categoryId: "cat-6",
    slug: "iced-coffee",
    options: [
      { name: "Flavor", id: "opt-1" },
      { name: "Size", id: "opt-2" }
    ]
  },
  {
    id: "item-34",
    name: "Smoothie",
    description: "Fresh fruit smoothie packed with flavor.",
    price: 7000,
    image: Smoothie,
    cookingTime: "5 minutes",
    categoryId: "cat-6",
    slug: "smoothie",
    options: [
      { name: "Flavor", id: "opt-1" },
      { name: "Add Protein", id: "opt-2" }
    ]
  },
  {
    id: "item-35",
    name: "Soft Drinks",
    description: "Classic chilled soft drinks served cold.",
    price: 2500,
    image: SoftDrinks,
    cookingTime: "1 minute",
    categoryId: "cat-6",
    slug: "soft-drinks",
    options: [
      { name: "Drink", id: "opt-1" },
      { name: "Size", id: "opt-2" }
    ]
  },
  {
    id: "item-36",
    name: "Mocktail",
    description: "A vibrant alcohol-free cocktail bursting with flavor.",
    price: 6500,
    image: Mocktail,
    cookingTime: "5 minutes",
    categoryId: "cat-6",
    slug: "mocktail",
    options: [
      { name: "Flavor", id: "opt-1" },
      { name: "Size", id: "opt-2" }
    ]
  }
];

