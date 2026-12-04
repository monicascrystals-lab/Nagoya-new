export type MenuPrice = { label?: string; price: number }
export type MenuItem = { name: string; prices: MenuPrice[]; details?: string[] }
export type MenuSubcategory = { name: string; items: MenuItem[]; choice?: string }
export type MenuCategory = { name: string; subcategories: MenuSubcategory[] }

const item = (name: string, price: number, label?: string): MenuItem => ({
  name,
  prices: [{ label, price }],
})
const variants = (name: string, prices: MenuPrice[]): MenuItem => ({ name, prices })
const platter = (name: string, price: number, details: string[]): MenuItem => ({
  name,
  prices: [{ price }],
  details,
})

export const menuCategories: MenuCategory[] = [
  {
    name: 'Sushi',
    subcategories: [
      { name: 'Nigiri (2pcs)', items: [item('Salmon',32), item('Tuna',32), item('Prawn',32), item('Crab Stick',30)] },
      { name: 'Bean Curd (2pcs)', items: [item('Avocado',36), item('Salmon',32), item('Tuna',32), item('Prawn',32), item('Crab Stick',30), item('Rose Bean',50)] },
      { name: 'Maki (8pcs)', items: [item('Salmon',47), item('Tuna',47), item('Prawn',47), item('Crab Stick',44), item('Avocado',40), item('Cucumber',40), item('Tempura Prawn',47)] },
      { name: 'California Roll (8pcs)', items: [item('Smoked Salmon',64), item('Salmon',64), item('Tuna',64), item('Prawn',64), item('Crab Stick',56), item('Avocado',52), item('Vegetable',51), item('Cucumber',51), item('Tempura Prawn',64), item('Deep Fried California Roll',76)] },
      { name: 'Rainbow Roll (8pcs)', items: [item('Salmon / Tuna / Prawn',72), item('Tempura Prawn',74), item('Crab Stick',66)] },
      { name: 'Caviar Roll (8pcs)', items: [item('Salmon / Tuna / Prawn',72), item('Tempura Prawn',74), item('Crab Stick',66)] },
      { name: 'Roll Platter (8pcs)', items: [item('Salmon / Tuna / Prawn',72), item('Tempura Prawn',74), item('Crab Stick',66)] },
      { name: 'Fashion Sandwiches (8pcs)', items: [item('Vegetable',60), item('Crab Stick',66), item('Salmon',68), item('Tuna',68), item('Prawn',68), item('Rainbow',76), item('Combo Sandwich',85)] },
      { name: 'Hand Rolls (1pc)', items: [item('Vegetable',42), item('Crab Stick',44), item('Salmon',48), item('Tuna',48), item('Prawn',48), item('Tempura',57)] },
      { name: 'Roses (4pcs)', items: [item('Cucumber',47), item('Salmon',55), item('Prawn',64), item('Bamboo',68)] },
      { name: 'Sashimi (3pcs)', items: [item('Salmon',57), item('Tuna',57)] },
      { name: 'Salads', items: [item('Crabstick Salad',54), item('Salmon Salad',61), item('Prawn Salad',61), item('Tuna Salad',61)] },
      { name: 'Wasabi Parcels (8pcs)', items: [item('Crab Stick',64), item('Salmon',70), item('Tuna',70), item('Prawn',70)] },
      { name: 'Chef Specials (8pcs)', items: [item('Queen Roll',61), item('Dragon Roll',66), item('King Roll',71), item('Tiger Roll',83)] },
      { name: 'Hot Rolls', items: [item('Hot Rolls (6pcs)',76), item('Avolunch',83), item('Fried Salmon Roll',72), item('Fried Calamari Roll',81), item('Red Roll',81), item('Sushi Bowl',80)] },
      { name: 'Other Sushi Specials', items: [] },
    ],
  },
  {
    name: 'Chinese Food',
    subcategories: [
      { name: 'Starters', items: [item('Veggie Spring Roll',10), item('Chicken Spring Roll',13), item('Prawn Spring Roll',16), item('Crab Cheese Spring Roll',16), item('Baby Cucumber',40), item('BBQ Pork Steamed Bun (2pcs)',32), item('Steamed Dumpling (pork/chicken/beef, 10pcs)',60)] },
      { name: 'Soups', items: [item('Miso',35), item('Veggie & Tofu or Chicken',35), item('Hot & Sour',35), item('Sweet Corn Chicken',35), item('Seafood',35), item('Wonton',38)] },
      { name: 'Fried Rice or Noodles', items: [item('Plain',40), item('Veggie',43), item('Beef',57), item('Chicken',57), item('Pork',57), item('Shrimps',66), item('Seafood',65), item('NaGoYa (seafood, pork, shrimps)',70), item('Fried Ramen (chicken/beef/pork)',80)] },
      { name: 'Chop Suey', choice: 'Choice of fried rice, noodles or steamed rice.', items: [item('Beef Chop Suey',65), item('Chicken Chop Suey',65), item('Seafood Chop Suey',68), item('Veggie Chop Suey',55)] },
      { name: 'Pork', choice: 'Choice of fried rice, noodles or steamed rice.', items: [item('Sweet & Sour Pork',65), item('Ribs Ginger Garlic',91), item('Sliced Pork with Veggies',76), item('Crispy Pork Spicy Sauce',76), item('Pork With Potato',76), item('Sizzling Pork',85), item('Deep Fried Pork (egg, veggies)',100)] },
      { name: 'Beef', choice: 'Choice of fried rice, noodles or steamed rice.', items: [item('Sweet & Sour Beef',75), item('Beef With Green Pepper',75), item('Beef Black Pepper Sauce',78), item('Beef With Pineapple',78), item('Beef With Spring Onion',78), item('Beef With Oyster Sauce',78), item('Crispy Beef Spicy Sauce',78), item('Beef With Potato',78), item('Hot Beef Spicy',78), item('Beef Sizzling',85), item('Shanghai Steak (fillet 180g)',96), item('Beef Fillet Teppanyaki',96), item('Hot Beef Soup Noodles',100)] },
      { name: 'Chicken', choice: 'Choice of fried rice, noodles or steamed rice.', items: [item('Sweet & Sour Chicken',65), item('Chicken Cashew Nuts',78), item('Chicken Curry',65), item('Chicken Black Pepper Sauce',74), item('Chicken Black Bean Chilli',75), item('Chicken Mayo & Pineapple',75), item('Chicken With Chilli Sauce',75), item('Chicken With Veggie',75), item('Hot Pepper Chicken',75), item('Crispy Chicken Spicy Sauce',75), item('Kung Pao Chicken',75), item('Sprite Chicken',80), item('Chicken Teppanyaki',85), item('3 Cup Chicken (egg, veggies)',100)] },
      { name: 'Seafood', choice: 'Choice of fried rice, noodles or steamed rice.', items: [item('Sweet & Sour Hake Fillet',76), item('Chop Suey Hake Fillet',76), item('Sliced Hake Chilli Garlic',76), item('Calamari Garlic With Chilli Sauce',78), item('Fried Calamari Rings With Chilli Garlic',78), item('Prawn Curry',80), item('Prawns With Cashew Nuts',86), item('Calamari Black Bean Sauce',88), variants('Sweet & Sour Prawns', [{label:'6pcs',price:78},{label:'10pcs',price:108}]), variants('Prawns With Chilli Garlic', [{label:'6pcs',price:86},{label:'10pcs',price:118}])] },
      { name: 'Duck', choice: 'Choice of fried rice, noodles or steamed rice.', items: [item('Duck With Oyster Sauce',89), item('Duck Spring Onion',90), item('Sprite Duck',90)] },
      { name: 'Foo Yong', choice: 'Choice of fried rice, noodles or steamed rice.', items: [item('Egg Foo Yong',60), item('Beef Foo Yong',70), item('Prawn Foo Yong',70)] },
      { name: 'Vegetarian', choice: 'Choice of fried rice, noodles or steamed rice.', items: [item('Fried Green Veggies',50), item('Mapo Tofu With Chilli',65), item('Braised Tofu With Egg, Veggies',100), item('Veg Fish With Egg, Veggies',100)] },
    ],
  },
  {
    name: 'Platters',
    subcategories: [
      { name: 'Platters', items: [
        platter('Platter 1 (14pcs)', 122, ['2pcs Bean Curd', '4pcs Roses', '8pcs California Roll']),
        platter('Platter 2 (22pcs)', 182, ['4pcs Nigiri', '8pcs California Roll', '2pcs Bean Curd', '8pcs Rainbow Roll']),
        platter('Platter 3 (20pcs)', 185, ['4pcs Roses', '8pcs California Roll', '8pcs Fashion Sandwich']),
        platter('Platter 4 (20pcs)', 225, ['4pcs Roses', '8pcs Queen Roll', '2pcs Bean Curd', '2pcs Nigiri', '4pcs Sashimi']),
        platter('Platter 5 (36pcs)', 260, ['4pcs Bean Curd', '8pcs Fashion Sandwich', '8pcs California Roll', '8pcs Maki', '8pcs Fried Salmon Roll']),
        platter('Platter 6 (52pcs)', 340, ['4pcs Roses', '8pcs Rainbow Roll', '8pcs Fashion Sandwich', '16pcs California Roll', '16pcs Maki']),
        platter('Family Platter (86pcs)', 730, ['8pcs Nigiri', '24pcs Maki', '16pcs California Roll', '8pcs Rainbow Roll', '8pcs King Roll', '8pcs Fashion Sandwiches', '8pcs Roses', '6pcs Sashimi']),
      ] },
    ],
  },
  {
    name: 'Desserts',
    subcategories: [
      { name: 'Desserts', items: [item('Fortune Cookie',7), item('Bow Tie (2pcs)',20), item('Deep Fried Ice Cream',45)] },
    ],
  },
]
