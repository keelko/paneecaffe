import { Product } from './types';

export const PRODUCTS: Product[] = [
  // Hamburger
  {
    id: 1, name: "Classico", price: 8, menuPrice: 13, category: 'hamburger',
    description: "Hamburger di manzo, provola, insalata, pomodoro e bacon.",
    image: "https://i.imgur.com/OVfvy38.png",
    ingredients: ["Hamburger di Manzo", "Provola", "Insalata", "Pomodoro", "Bacon"],
  },
  {
    id: 2, name: "Cheeseburger", price: 8, menuPrice: 13, category: 'hamburger',
    description: "Hamburger di manzo, cheddar, bacon, cipolla caramellata, insalata e pomodoro.",
    image: "https://i.imgur.com/9o4INDA.png",
    ingredients: ["Hamburger di Manzo", "Cheddar", "Bacon", "Cipolla Caramellata", "Insalata", "Pomodoro"],
  },
  {
    id: 3, name: "Signore degli Anelli", price: 8, menuPrice: 13, category: 'hamburger',
    description: "Hamburger di manzo, provola, bacon, anelli di cipolla, maionese e salsa bbq.",
    image: "https://i.imgur.com/CqHkAQD.png",
    ingredients: ["Hamburger di Manzo", "Provola", "Bacon", "Anelli di Cipolla", "Maionese", "Salsa BBQ"],
  },
  {
    id: 4, name: "Smash Classic", price: 10, menuPrice: 15, category: 'hamburger',
    description: "Doppio smashburger da 90g, provola, cipolla caramellata, bacon e cavolo alla senape.",
    image: "https://www.todis.it/wp-content/uploads/2020/05/giornata-mondiale-dell-hamburger-.jpg",
    ingredients: ["Doppio Smashburger 90g", "Provola", "Cipolla Caramellata", "Bacon", "Cavolo alla Senape"],
  },
  {
    id: 5, name: "Smash American", price: 10, menuPrice: 15, category: 'hamburger',
    description: "Doppio smashburger da 90g, cheddar, crispy bacon, cetriolini e salsa cane's.",
    image: "https://www.weschenfelder.co.uk/media/catalog/product/cache/081295594fd1eee1136b1c80aa92137e/image/4522a0/american-burger-mix.png",
    ingredients: ["Doppio Smashburger 90g", "Cheddar", "Crispy Bacon", "Cetriolini", "Salsa Cane's"],
  },
  {
    id: 6, name: "Smash Pork", price: 12, menuPrice: 17, category: 'hamburger',
    description: "Smashburger da 90g, pulled pork, cheddar, bacon e salsa cane's.",
    image: "https://www.deliciousmagazine.co.uk/wp-content/uploads/2023/07/2023D121_SMASHBURGERS_PORK_1__.jpg",
    ingredients: ["Smashburger 90g", "Pulled Pork", "Cheddar", "Bacon", "Salsa Cane's"],
  },
  // Sandwiches di Maiale
  {
    id: 7, name: "Hot Dog", price: 7, menuPrice: 12, category: 'sandwich-maiale',
    description: "Wurstel di maiale affumicato, cheddar, bacon, ketchup o senape.",
    image: "https://www.ristorazioneitalianamagazine.it/CMS/wp-content/uploads/2018/07/hot-dog.jpg",
    ingredients: ["Wurstel di Maiale Affumicato", "Cheddar", "Bacon", "Ketchup o Senape"],
  },
  {
    id: 8, name: "Big Pork", price: 10, menuPrice: 15, category: 'sandwich-maiale',
    description: "Maialino cotto a bassa temperatura in forno a legna, cheddar e bacon.",
    image: "https://i.imgur.com/PRWzlj6.png",
    ingredients: ["Maialino a bassa temperatura", "Cheddar", "Bacon"],
  },
  {
    id: 9, name: "Pork Mustard", price: 10, menuPrice: 15, category: 'sandwich-maiale',
    description: "Maialino cotto a bassa temperatura nella birra e rub, cavolo alla senape.",
    image: "https://nugget-markets-01.s3.us-west-1.amazonaws.com/nugget/p/mustard-seared-burger-3vptepl5i523hj70.jpg",
    ingredients: ["Maialino cotto nella birra", "Cavolo alla Senape"],
  },
  // Sandwiches di Pollo
  {
    id: 10, name: "Pec Chicken", price: 8, menuPrice: 13, category: 'sandwich-pollo',
    description: "Petto di pollo panato e fritto, provola, insalata e tzatziki.",
    image: "https://www.corriere.it/methode_image/2020/10/28/Cucina/Foto%20Cucina%20-%20Trattate/shek-ok-kuAF-U3220602884114kU-593x443@Corriere-Web-Sezioni.jpg",
    ingredients: ["Petto di Pollo Panato", "Provola", "Insalata", "Tzatziki"],
  },
  {
    id: 11, name: "Chicken Crunch", price: 8, menuPrice: 13, category: 'sandwich-pollo',
    description: "Pollo alla paprika pastellato e fritto, insalata, stealth fries e salsa allo yogurt.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdzQMMdZFvixyTftitVKWQu0NC2G62chNb3g&s",
    ingredients: ["Pollo alla Paprika", "Insalata", "Stealth Fries", "Salsa allo Yogurt"],
  },
  {
    id: 12, name: "Pol - Corn", price: 8, menuPrice: 13, category: 'sandwich-pollo',
    description: "Pollo impanato nei corn flakes, salsa yogurt, pomodoro, insalata e salsa sweet chili.",
    image: "https://www.corriere.it/methode_image/2020/10/28/Cucina/Foto%20Cucina%20-%20Trattate/shek-ok-kuAF-U3220602884114kU-593x443@Corriere-Web-Sezioni.jpg",
    ingredients: ["Pollo impanato nei Corn Flakes", "Salsa Yogurt", "Pomodoro", "Insalata", "Salsa Sweet Chili"],
  },
  // Veggy
  {
    id: 13, name: "Veggy", price: 8, menuPrice: 13, category: 'veggy',
    description: "Provola panata e fritta, hummus di ceci, pomodoro piastrato, lattuga e maionese vegana. Possibilità di sostituzione con hamburger vegano (+1€).",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdzQMMdZFvixyTftitVKWQu0NC2G62chNb3g&s",
    ingredients: ["Provola Panata e Fritta", "Hummus di Ceci", "Pomodoro Piastrato", "Lattuga", "Maionese Vegana"],
  },
  // Menu Kids & Junior
  {
    id: 14, name: "Menù Kids", price: 10, category: 'kids-junior',
    description: "Miniburger, ketchup, maionese, patatine fritte e bibita.",
    image: "https://www.oldwildwest.it/hyve/image/6a8934ad-c9f7-49ef-8682-e30dfcf1edb6/web/0/0?resizeMode=Scale&code=kKfh1I5mwp5rAp5BIuPI_SEnR6IAo6ppCxTPCiaH_0s=&v=638851409037651531",
    ingredients: ["Miniburger", "Ketchup", "Maionese", "Patatine Fritte", "Bibita"],
  },
  {
    id: 15, name: "Menù Junior", price: 12, category: 'kids-junior',
    description: "Hamburger, cheddar, bacon, patatine fritte, ketchup/maionese e bibita.",
    image: "https://www.sonnysbbq.com/wp-content/uploads/2023/10/menu-kids-meals-hamburger-lg.jpg",
    ingredients: ["Hamburger", "Cheddar", "Bacon", "Patatine Fritte", "Ketchup/Maionese", "Bibita"],
  },
  // Chips
  {
    id: 16, name: "Patate Classiche", price: 4, category: 'chips',
    description: "Porzione di patatine fritte classiche.",
    image: "https://www.unburger.it/public/Magazzino/Articoli/tm_228E0PT0patateclassiche.jpg",
  },
  {
    id: 17, name: "Patate Bacon e Cheddar", price: 6, category: 'chips',
    description: "Patatine fritte con bacon croccante e cheddar fuso.",
    image: "https://i.pinimg.com/564x/99/ef/61/99ef6108856f69e7ddf2a5f84549092d.jpg",
  },
  {
    id: 18, name: "Patate Pulled Pork e Cheddar", price: 8, category: 'chips',
    description: "Patatine fritte con pulled pork, cheddar fuso e salsa bbq.",
    image: "https://www.unburger.it/public/Magazzino/Articoli/JIK4E23Aclassichecheddar.jpg",
  },
  // Starter
  {
    id: 19, name: "Alette di Pollo Fritte (6pz)", price: 5, category: 'starter',
    description: "Alette di pollo croccanti e saporite.",
    image: "https://www.mcdonalds.it/sites/default/files/products/chicken_wings-isolated.png",
  },
  {
    id: 20, name: "Nuggets di Pollo (6pz)", price: 5, category: 'starter',
    description: "Bocconcini di pollo panati e fritti.",
    image: "https://www.fattoincasadabenedetta.it/wp-content/uploads/2020/10/onion-rings-3-2.jpg",
  },
  {
    id: 21, name: "Anelli di Cipolla e Salsa Crispy (8pz)", price: 5, category: 'starter',
    description: "Anelli di cipolla in pastella con salsa crispy.",
    image: "https://cdn.cook.stbm.it/thumbnails/ricette/144/144691/hd750x421.jpg",
  },
  {
    id: 22, name: "Baby Crunch (6pz)", price: 6, category: 'starter',
    description: "Stick di pollo panati e fritti con salsa cane's.",
    image: "https://www.giallozafferano.it/images/ricette/6/614/foto_hd/hd650x433_wm.jpg",
  },
  // Box
  {
    id: 23, name: "Baby Crunch Box", price: 10, category: 'box',
    description: "Stick di pollo panati e fritti, patatine fritte, anelli di cipolla e salsa cane's.",
    image: "https://media-cldnry.s-nbcnews.com/image/upload/newscms/2025_38/2120086/bobby-flay-bacon-crunchburger-2x1-zz-250916.jpg",
  },
  {
    id: 24, name: "Chicken Box", price: 12, category: 'box',
    description: "Componi la tua box scegliendo 3 tipi di pollo: Alette (5pz), Nuggets (5pz), Baby crunch (5pz), Stick di pollo ai corn flakes (5pz). Comprende salse cane's, tzatziki, bbq.",
    image: "https://cdn11.bigcommerce.com/s-md08sa89d8/images/stencil/1280x1280/products/1814/2330/64c6821e11e5240ae2f6899c_Chicken-Box-Premium-p-500__42216.1697546014.png?c=2",
  },
  // Dolci
  {
    id: 25, name: "Donuts", price: 3, category: 'dolci',
    description: "Ciambella fritta e glassata, vari gusti disponibili.",
    image: "https://ricetta.it/Uploads/Imgs/ciambelle-fritte_.jpg.webp",
  },
  // Salse
  {
    id: 26, name: "Salsa Cane's", price: 1, category: 'salse', description: "La nostra salsa speciale.", image: "https://picsum.photos/seed/canes/600/400",
  },
  {
    id: 27, name: "Salsa Crispy", price: 1, category: 'salse', description: "Salsa croccante e saporita.", image: "https://picsum.photos/seed/crispy/600/400",
  },
  {
    id: 28, name: "Salsa Tzatziki", price: 1, category: 'salse', description: "Salsa greca a base di yogurt e cetrioli.", image: "https://picsum.photos/seed/tzatziki/600/400",
  },
  // Bibite
  {
    id: 29, name: "Coca Cola", price: 2.50, description: "Lattina da 33cl.", image: "https://it.coca-colahellenic.com/it/portafoglio-prodotti/esplora-i-nostri-brand/coca_cola-zero-zuccheri/_jcr_content/root/container_1983591148/teaser_copy.coreimg.jpeg/1733400022005/coca-cola-zero-2023.jpeg", category: 'drink',
  },
  {
    id: 30, name: "Fanta", price: 2.50, description: "Lattina da 33cl.", image: "https://www.dolcesardegna.it/1039-thickbox_default/fanta-orange-cl-33x24-lattina-bassa.jpg", category: 'drink',
  },
  {
    id: 31, name: "Sprite", price: 2.50, description: "Lattina da 33cl.", image: "https://americanuncle.it/cdn/shop/products/SpriteLymoande.png?v=1591760901", category: 'drink',
  },
  {
    id: 32, name: "Acqua Minerale", price: 1.50, description: "Bottiglietta da 50cl, naturale.", image: "https://primia.digitelematica.org/photo/2023/07/03/4/main/photo/pim-00000008030582010472-main-20230703-123346.jpg", category: 'drink',
  },
  {
    id: 33, name: "Acqua Frizzante", price: 1.50, description: "Bottiglietta da 50cl, frizzante.", image: "https://m.media-amazon.com/images/I/31l2EWwUVHL._UF894,1000_QL80_.jpg", category: 'drink',
  },
  {
    id: 34, name: "Nastro Azzurro", price: 3.00, description: "Birra in bottiglia da 33cl.", image: "https://cdn.prod.website-files.com/65a006e3c8c66bc43e0e107e/65aff855c7032a06ff340f3f_Birra%20senza%20tappo.png", category: 'drink',
  },
];