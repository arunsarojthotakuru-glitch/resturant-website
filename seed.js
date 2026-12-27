const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
require('dotenv').config();

const MenuItem = require('./models/MenuItem');

const items = [
  // STARTERS
  { name: 'Bruschetta al Pomodoro', description: 'Toasted sourdough with heirloom tomatoes, fresh basil, garlic and extra virgin olive oil', price: 450, category: 'starter', available: true },
  { name: 'Burrata e Prosciutto', description: 'Creamy burrata with aged Parma ham, fig compote and rocket leaves', price: 750, category: 'starter', available: true },
  { name: 'Zuppa di Mare', description: 'Classic Italian seafood soup with clams, mussels, prawns and saffron broth', price: 850, category: 'starter', available: true },
  { name: 'Carpaccio di Manzo', description: 'Thinly sliced beef tenderloin with truffle oil, capers, parmesan shavings and lemon', price: 950, category: 'starter', available: true },
  { name: 'Funghi Trifolati', description: 'Sautéed wild mushrooms with garlic, thyme and crispy polenta', price: 550, category: 'starter', available: true },
  { name: 'Caprese Classica', description: 'Buffalo mozzarella, vine-ripened tomatoes, fresh basil and aged balsamic glaze', price: 650, category: 'starter', available: true },

  // MAINS
  { name: 'Tagliatelle al Tartufo Nero', description: 'Handmade egg tagliatelle with black truffle, butter and aged Parmigiano Reggiano', price: 1800, category: 'main', available: true },
  { name: 'Risotto ai Frutti di Mare', description: 'Carnaroli rice with lobster, scallops, prawns and bisque reduction', price: 2200, category: 'main', available: true },
  { name: 'Osso Buco alla Milanese', description: 'Slow braised veal shank with gremolata, saffron risotto and natural jus', price: 2800, category: 'main', available: true },
  { name: 'Branzino all Acqua Pazza', description: 'Mediterranean sea bass poached in tomato broth with olives, capers and herbs', price: 2400, category: 'main', available: true },
  { name: 'Filetto di Manzo', description: 'Prime beef tenderloin with porcini crust, truffle mashed potato and red wine jus', price: 3200, category: 'main', available: true },
  { name: 'Pappardelle al Cinghiale', description: 'Wide ribbon pasta with slow-cooked wild boar ragù and pecorino', price: 1600, category: 'main', available: true },
  { name: 'Gnocchi al Gorgonzola', description: 'Pillowy potato gnocchi in creamy gorgonzola sauce with toasted walnuts and pears', price: 1400, category: 'main', available: true },
  { name: 'Linguine all Astice', description: 'Linguine with fresh half lobster, cherry tomatoes, white wine and bisque', price: 2600, category: 'main', available: true },
  { name: 'Saltimbocca alla Romana', description: 'Veal escalope with sage and Prosciutto di Parma, Marsala wine sauce', price: 2000, category: 'main', available: true },
  { name: 'Pizza Tartufo e Funghi', description: 'Wood-fired pizza with black truffle cream, wild mushrooms, taleggio and fresh rocket', price: 1600, category: 'main', available: true },

  // DESSERTS
  { name: 'Tiramisù della Casa', description: 'Classic house tiramisù with Savoiardi, mascarpone, espresso and cocoa', price: 650, category: 'dessert', available: true },
  { name: 'Panna Cotta al Limone', description: 'Silky lemon panna cotta with mixed berry coulis and candied zest', price: 550, category: 'dessert', available: true },
  { name: 'Cannolo Siciliano', description: 'Crispy pastry shell with ricotta cream, pistachios and candied orange peel', price: 600, category: 'dessert', available: true },
  { name: 'Soufflé al Cioccolato', description: 'Warm dark chocolate soufflé with Madagascan vanilla gelato', price: 850, category: 'dessert', available: true },
  { name: 'Gelato Artigianale', description: 'Three scoops of artisanal gelato — pistachio, stracciatella and hazelnut', price: 500, category: 'dessert', available: true },
  { name: 'Torta della Nonna', description: 'Traditional Italian custard tart with pine nuts and powdered sugar', price: 580, category: 'dessert', available: true },

  // DRINKS
  { name: 'Acqua Minerale', description: 'Still or sparkling mineral water — San Pellegrino or Acqua Panna', price: 200, category: 'drink', available: true },
  { name: 'Limonata Artigianale', description: 'Fresh squeezed lemon juice with mint, sugar syrup and sparkling water', price: 350, category: 'drink', available: true },
  { name: 'Aperol Spritz', description: 'Classic Italian aperitivo — Aperol, Prosecco and a splash of soda', price: 650, category: 'drink', available: true },
  { name: 'Negroni', description: 'Campari, sweet vermouth and gin — stirred and served over ice with orange peel', price: 750, category: 'drink', available: true },
  { name: 'Bellini', description: 'White peach purée and Prosecco — the original Venice cocktail', price: 700, category: 'drink', available: true },
  { name: 'Espresso', description: 'Single or double shot of our house blend Italian roast', price: 180, category: 'drink', available: true },
  { name: 'Cappuccino', description: 'Double espresso with velvety steamed milk and a dusting of cocoa', price: 280, category: 'drink', available: true },
  { name: 'Barolo DOCG', description: 'Glass of premium Barolo — the king of Italian wines, aged 5 years', price: 1200, category: 'drink', available: true },
  { name: 'Chianti Classico', description: 'Glass of Chianti Classico Riserva from Tuscany with rich cherry notes', price: 850, category: 'drink', available: true },
  { name: 'Prosecco DOC', description: 'Chilled glass of Valdobbiadene Prosecco Superiore — crisp and elegant', price: 700, category: 'drink', available: true },
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected to MongoDB');
  await MenuItem.deleteMany({});
  await MenuItem.insertMany(items);
  console.log('✅ Menu seeded with', items.length, 'items!');
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});