// Importing images for the menu
import tequilaShots from '../assets/images/menu/tequila_shots.jpg';
import sunriseCocktail from '../assets/images/menu/sunrise_cocktail.jpg';
import whiskeyOldFashioned from '../assets/images/menu/whiskey_old_fashioned.jpg';
import patronTequila from '../assets/images/menu/patron_tequila.jpg';
import blueLagoon from '../assets/images/menu/blue_lagoon.jpg';

// New arrivals from RAW_IMAGES
import oasisBlue from '../assets/images/menu/oasis_blue.jpg';
import margarita from '../assets/images/menu/margarita.jpg';
import mojito from '../assets/images/menu/mojito.jpg';
import longIsland from '../assets/images/menu/long_island.jpg';
import macallan12 from '../assets/images/menu/macallan_12.jpg';
import blueLabel from '../assets/images/menu/blue_label.jpg';
import hennessyVsop from '../assets/images/menu/hennessy_vsop.jpg';
import meatPie from '../assets/images/menu/meat_pie.jpg';
import samosa from '../assets/images/menu/samosa.jpg';
import springRoll from '../assets/images/menu/spring_roll.jpg';
import monster from '../assets/images/menu/monster.jpg';
import heineken from '../assets/images/menu/heineken.jpg';

// Wine Arrivals
import fourCousinsRed from '../assets/images/menu/four_cousins_red.webp';
import fourCousinsWhite from '../assets/images/menu/four_cousins_white.jpg';
import fourCousinsRose from '../assets/images/menu/four_cousins_rose.jpg';
import sweetKiss from '../assets/images/menu/sweet_kiss.jpg';
import jeanWine from '../assets/images/menu/jean_wine.jpg';

// Whiskey Collection
import firstWatch from '../assets/images/menu/first_watch.jpg';
import tullamoreDew from '../assets/images/menu/tullamore_dew.jpg';
import monkeyShoulder from '../assets/images/menu/monkey_shoulder.jpg';
import glenfiddich15 from '../assets/images/menu/glenfiddich_15.jpg';
import smallBatch1792 from '../assets/images/menu/small_batch_1792.jpg';
import glenfiddich18 from '../assets/images/menu/glenfiddich_18.jpg';
import jamesonBlackBarrel from '../assets/images/menu/jameson_black_barrel.jpg';

export const menuData = {
  categories: [
    "All",
    "SOFT DRINK",
    "BEER",
    "WINE",
    "WHISKEY",
    "COGNAC",
    "CHAMPAGNE",
    "APRẺITIF/ TEQUILA",
    "GIN",
    "TOTS",
    "MOCKTAILS",
    "COCKTAILS",
    "BREAFAST",
    "MAIN COURSE",
    "FINGER BITES",
    "SALADS",
    "SANDWICH/BURGER",
    "DESSERT",
    "HOT STATERS",
    "NIGERIAN CUISINE",
    "ALCOHOL",
  ],
  items: [
    // --- WINES ---
    { id: 31, name: "Four Cousins White", price: 20000, category: "WINE", image: fourCousinsWhite, description: "A crisp, refreshing white wine with delicate fruit notes." },
    { id: 32, name: "Four Cousins Rosé", price: 20000, category: "WINE", image: fourCousinsRose, description: "Elegant and floral rosé with a smooth finish." },
    { id: 33, name: "Four Cousins Red", price: 20000, category: "WINE", image: fourCousinsRed, description: "Rich, full-bodied sweet red wine, a true favorite." },
    { id: 34, name: "Sweet Kiss", price: 20000, category: "WINE", image: sweetKiss, description: "A beautifully balanced sweet wine with a romantic touch." },
    { id: 35, name: "Chateau St Jean", price: 20000, category: "WINE", image: jeanWine, description: "Premium selected house specialty wine." },

    // --- WHISKEY COLLECTION ---
    { id: 37, name: "First Watch", price: 40000, category: "WHISKEY", image: firstWatch, description: "Smooth American whiskey with rich caramel notes." },
    { id: 38, name: "Tullamore Dew", price: 45000, category: "WHISKEY", image: tullamoreDew, description: "Triple-distilled Irish whiskey, exceptionally smooth." },
    { id: 39, name: "Monkey Shoulder", price: 80000, category: "WHISKEY", image: monkeyShoulder, description: "A superb blended malt Scotch whisky, smooth and rich." },
    { id: 25, name: "Macallan (12 yrs.)", price: 150000, category: "WHISKEY", image: macallan12, description: "Exquisite sherry oak cask aged Highland single malt." },
    { id: 40, name: "Glenfiddich (15 yrs.)", price: 170000, category: "WHISKEY", image: glenfiddich15, description: "Aged in three types of oak casks for a complex flavor." },
    { id: 41, name: "Small Batch 1792", price: 210000, category: "WHISKEY", image: smallBatch1792, description: "Premium small batch bourbon with exceptional character." },
    { id: 42, name: "Glenfiddich (18 yrs.)", price: 250000, category: "WHISKEY", image: glenfiddich18, description: "Award-winning single malt aged for 18 years." },
    { id: 26, name: "Johnnie Walker Blue Label", price: 950000, category: "WHISKEY", image: blueLabel, description: "An unrivalled masterpiece—an exquisite combination of Scotland's rarest whiskies." },
    { id: 43, name: "Jameson Black Barrel", price: 70000, category: "WHISKEY", image: jamesonBlackBarrel, description: "Charred barrel aged Irish whiskey with rich, smooth taste." },

    // --- SIGNATURE COCKTAILS ---
    { id: 17, name: "Tequila Sunrise", price: 5500, category: "COCKTAILS", image: sunriseCocktail, description: "A stunning sunrise in a glass with tequila, orange juice, and grenadine." },
    { id: 18, name: "Blue Oasis Lagoon", price: 6000, category: "COCKTAILS", image: oasisBlue, description: "Our signature vibrant blue blend, refreshing and tropical." },
    { id: 22, name: "Classic Mojito", price: 5000, category: "COCKTAILS", image: mojito, description: "Fresh mint, lime, and premium white rum for the ultimate refresh." },
    { id: 23, name: "Oasis Margarita", price: 5500, category: "COCKTAILS", image: margarita, description: "The perfect balance of tart lime and premium tequila." },
    { id: 24, name: "Long Island Ice Tea", price: 7000, category: "COCKTAILS", image: longIsland, description: "A potent and legendary blend of five spirits." },

    // --- PREMIUM SPIRITS ---
    { id: 19, name: "Classic Old Fashioned", price: 7500, category: "WHISKEY", image: whiskeyOldFashioned, description: "Premium bourbon poured over a crystal-clear ice sphere." },
    { id: 36, name: "Hennessy VSOP", price: 110000, category: "COGNAC", image: hennessyVsop, description: "Harmoniously balanced, reflecting the know-how of Hennessy Master Blenders." },

    // --- TEQUILA ---
    { id: 20, name: "Patron Silver Shot", price: 5000, category: "APRẺITIF/ TEQUILA", image: tequilaShots, description: "A perfect pour of Patron Silver served with fresh lime and salt." },
    { id: 21, name: "Patron Reposado Bottle", price: 120000, category: "APRẺITIF/ TEQUILA", image: patronTequila, description: "The full experience. Ultra-premium Patron Reposado for the table." },

    // --- FINGER BITES ---
    { id: 27, name: "Signature Meat Pie", price: 2500, category: "FINGER BITES", image: meatPie, description: "Golden, flaky crust filled with savory seasoned minced meat." },
    { id: 28, name: "Classic Samosas", price: 2000, category: "FINGER BITES", image: samosa, description: "Crispy triangular pastries filled with spiced vegetables." },
    { id: 29, name: "Crispy Spring Rolls", price: 2000, category: "FINGER BITES", image: springRoll, description: "Light and crunchy rolls with a delicious vegetable filling." },
    { id: 15, name: "Peppered Snail", price: 8000, category: "FINGER BITES", description: "Crunchy snails tossed in a spicy pepper sauce." },

    // --- REFRESHMENTS ---
    { id: 10, name: "Monster Energy", price: 2500, category: "SOFT DRINK", image: monster, description: "Unleash the beast with a chilled Monster energy drink." },
    { id: 30, name: "Heineken Bottle", price: 3000, category: "BEER", image: heineken, description: "The world-renowned premium Dutch pilsner." },
    { id: 1, name: "Water", price: 1000, category: "SOFT DRINK", description: "Pure, refreshing bottled mineral water." },
    { id: 2, name: "Coke", price: 1500, category: "SOFT DRINK", description: "Classic Coca-Cola, served chilled." },

    // --- MAIN ---
    { id: 14, name: "Grilled Croaker Fish", price: 12500, category: "MAIN COURSE", description: "Freshly caught croaker, spicy marinated and flame-grilled." },
    { id: 16, name: "Smoky Jollof Rice", price: 4500, category: "NIGERIAN CUISINE", description: "Our signature Nigerian Jollof with a perfect smoky finish." },
  ]
};
