// Демонстрационный ассортимент одежды. Цены заданы для исследования.
const priceInventory = [
  {
    "id": "clothes-windbreaker-01",
    "title": "Ветровка Nike Windrunner",
    "price": 2000,
    "images": [
      "clothes-002.jpg"
    ]
  },
  {
    "id": "clothes-windbreaker-02",
    "title": "Ветровка Nike",
    "price": 2700,
    "images": [
      "clothes-009.jpg"
    ]
  },
  {
    "id": "clothes-windbreaker-03",
    "title": "Ветровка Nike Windrunner",
    "price": 3500,
    "images": [
      "clothes-010.jpg"
    ]
  },
  {
    "id": "clothes-windbreaker-04",
    "title": "Ветровка Nike",
    "price": 4200,
    "images": [
      "clothes-011.jpg"
    ]
  },
  {
    "id": "clothes-windbreaker-05",
    "title": "Ветровка Adidas Adicolor",
    "price": 4900,
    "images": [
      "clothes-012.jpg"
    ]
  },
  {
    "id": "clothes-windbreaker-06",
    "title": "Ветровка Adidas 3-Stripes",
    "price": 5700,
    "images": [
      "clothes-015.jpg"
    ]
  },
  {
    "id": "clothes-windbreaker-07",
    "title": "Ветровка Adidas",
    "price": 6500,
    "images": [
      "clothes-020.jpg"
    ]
  },
  {
    "id": "clothes-windbreaker-08",
    "title": "Ветровка Puma Archive",
    "price": 7400,
    "images": [
      "clothes-027.jpg"
    ]
  },
  {
    "id": "clothes-windbreaker-09",
    "title": "Ветровка Puma Essentials",
    "price": 8500,
    "images": [
      "clothes-028.jpg"
    ]
  },
  {
    "id": "clothes-windbreaker-10",
    "title": "Ветровка Puma Classics",
    "price": 9900,
    "images": [
      "clothes-031.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-01",
    "title": "Футболка Nike Swoosh",
    "price": 500,
    "images": [
      "clothes-036.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-02",
    "title": "Футболка Nike Dri-FIT",
    "price": 750,
    "images": [
      "clothes-041.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-03",
    "title": "Футболка Mango Logo",
    "price": 990,
    "images": [
      "clothes-047.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-04",
    "title": "Футболка Mango",
    "price": 1200,
    "images": [
      "clothes-049.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-05",
    "title": "Футболка Mango Logo",
    "price": 1500,
    "images": [
      "clothes-050.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-06",
    "title": "Футболка Mango",
    "price": 1900,
    "images": [
      "clothes-053.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-07",
    "title": "Футболка Levi’s Original",
    "price": 2300,
    "images": [
      "clothes-060.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-08",
    "title": "Футболка Levi’s Original",
    "price": 2700,
    "images": [
      "clothes-068.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-09",
    "title": "Футболка Levi’s Housemark",
    "price": 3100,
    "images": [
      "clothes-069.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-10",
    "title": "Футболка Levi’s Housemark",
    "price": 3500,
    "images": [
      "clothes-070.jpg"
    ]
  },
  {
    "id": "clothes-jeans-01",
    "title": "Джинсы Zara Straight",
    "price": 5000,
    "images": [
      "clothes-071.jpg"
    ]
  },
  {
    "id": "clothes-jeans-02",
    "title": "Джинсы Zara",
    "price": 5700,
    "images": [
      "clothes-074.jpg"
    ]
  },
  {
    "id": "clothes-jeans-03",
    "title": "Джинсы Zara",
    "price": 6400,
    "images": [
      "clothes-075.jpg"
    ]
  },
  {
    "id": "clothes-jeans-04",
    "title": "Джинсы H&M Slim",
    "price": 7200,
    "images": [
      "clothes-082.jpg"
    ]
  },
  {
    "id": "clothes-jeans-05",
    "title": "Джинсы H&M Straight",
    "price": 7900,
    "images": [
      "clothes-085.jpg"
    ]
  },
  {
    "id": "clothes-jeans-06",
    "title": "Джинсы H&M Skinny",
    "price": 8600,
    "images": [
      "clothes-089.jpg"
    ]
  },
  {
    "id": "clothes-jeans-07",
    "title": "Джинсы Levi’s 511",
    "price": 9400,
    "images": [
      "clothes-094.jpg"
    ]
  },
  {
    "id": "clothes-jeans-08",
    "title": "Джинсы Levi’s Classic Straight",
    "price": 10200,
    "images": [
      "clothes-098.jpg"
    ]
  },
  {
    "id": "clothes-jeans-09",
    "title": "Джинсы Levi’s 541",
    "price": 11100,
    "images": [
      "clothes-102.jpg"
    ]
  },
  {
    "id": "clothes-jeans-10",
    "title": "Джинсы Levi’s 505",
    "price": 12000,
    "images": [
      "clothes-105.jpg"
    ]
  },
  {
    "id": "clothes-puffer-01",
    "title": "Пуховик Gant Alta",
    "price": 15000,
    "images": [
      "clothes-106.jpg"
    ]
  },
  {
    "id": "clothes-puffer-02",
    "title": "Пуховик Gant Active Cloud",
    "price": 16500,
    "images": [
      "clothes-110.jpg"
    ]
  },
  {
    "id": "clothes-puffer-03",
    "title": "Пуховик Gant Active Cloud",
    "price": 18000,
    "images": [
      "clothes-115.jpg"
    ]
  },
  {
    "id": "clothes-puffer-04",
    "title": "Пуховик Gant Alta",
    "price": 19500,
    "images": [
      "clothes-116.jpg"
    ]
  },
  {
    "id": "clothes-puffer-05",
    "title": "Пуховик Salomon Outline",
    "price": 21000,
    "images": [
      "clothes-118.jpg"
    ]
  },
  {
    "id": "clothes-puffer-06",
    "title": "Пуховик Salomon Outline",
    "price": 22500,
    "images": [
      "clothes-119.jpg"
    ]
  },
  {
    "id": "clothes-puffer-07",
    "title": "Пуховик Salomon Elixir Ultra",
    "price": 24000,
    "images": [
      "clothes-122.png"
    ]
  },
  {
    "id": "clothes-puffer-08",
    "title": "Пуховик Salomon Elixir Micro",
    "price": 26000,
    "images": [
      "clothes-127.jpg"
    ]
  },
  {
    "id": "clothes-puffer-09",
    "title": "Пуховик Tommy Hilfiger Essential",
    "price": 28000,
    "images": [
      "clothes-130.jpg"
    ]
  },
  {
    "id": "clothes-puffer-10",
    "title": "Пуховик Tommy Hilfiger",
    "price": 30000,
    "images": [
      "clothes-132.jpg"
    ]
  },
  {
    "id": "clothes-puffer-11",
    "title": "Пуховик Tommy Hilfiger Alaska",
    "price": 32000,
    "images": [
      "clothes-137.jpg"
    ]
  },
  {
    "id": "clothes-puffer-12",
    "title": "Пуховик Tommy Hilfiger",
    "price": 34000,
    "images": [
      "clothes-139.jpg"
    ]
  },
  {
    "id": "clothes-puffer-13",
    "title": "Пуховик Boss Omaris",
    "price": 36000,
    "images": [
      "clothes-144.jpg"
    ]
  },
  {
    "id": "clothes-puffer-14",
    "title": "Пуховик Boss Bironto",
    "price": 38000,
    "images": [
      "clothes-150.jpg"
    ]
  },
  {
    "id": "clothes-puffer-15",
    "title": "Пуховик Boss с капюшоном",
    "price": 40000,
    "images": [
      "clothes-151.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-11",
    "title": "Футболка Nike",
    "price": 400,
    "images": [
      "clothes-037.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-12",
    "title": "Футболка Nike",
    "price": 550,
    "images": [
      "clothes-038.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-13",
    "title": "Футболка Mango",
    "price": 650,
    "images": [
      "clothes-052.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-14",
    "title": "Футболка Mango",
    "price": 850,
    "images": [
      "clothes-058.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-15",
    "title": "Футболка Levi’s",
    "price": 950,
    "images": [
      "clothes-059.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-16",
    "title": "Футболка Levi’s",
    "price": 1050,
    "images": [
      "clothes-061.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-17",
    "title": "Футболка Levi’s",
    "price": 1150,
    "images": [
      "clothes-065.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-18",
    "title": "Футболка Levi’s",
    "price": 1250,
    "images": [
      "clothes-066.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-19",
    "title": "Футболка Levi’s",
    "price": 1350,
    "images": [
      "clothes-067.jpg"
    ]
  },
  {
    "id": "clothes-tshirt-20",
    "title": "Футболка Mango",
    "price": 1450,
    "images": [
      "clothes-048.jpg"
    ]
  }
];
const pricePreviousItem = priceInventory[9];
const priceItems = priceInventory.filter(item => item !== pricePreviousItem);
const departmentItems = [
  {
    "name": "Ветровки",
    "ids": [
      "clothes-windbreaker-01",
      "clothes-windbreaker-02",
      "clothes-windbreaker-03",
      "clothes-windbreaker-04",
      "clothes-windbreaker-05",
      "clothes-windbreaker-06",
      "clothes-windbreaker-07",
      "clothes-windbreaker-08",
      "clothes-windbreaker-09",
      "clothes-windbreaker-10"
    ]
  },
  {
    "name": "Футболки",
    "ids": [
      "clothes-tshirt-01",
      "clothes-tshirt-02",
      "clothes-tshirt-03",
      "clothes-tshirt-04",
      "clothes-tshirt-05",
      "clothes-tshirt-06",
      "clothes-tshirt-07",
      "clothes-tshirt-08",
      "clothes-tshirt-09",
      "clothes-tshirt-10",
      "clothes-tshirt-11",
      "clothes-tshirt-12",
      "clothes-tshirt-13",
      "clothes-tshirt-14",
      "clothes-tshirt-15",
      "clothes-tshirt-16",
      "clothes-tshirt-17",
      "clothes-tshirt-18",
      "clothes-tshirt-19",
      "clothes-tshirt-20"
    ]
  },
  {
    "name": "Джинсы",
    "ids": [
      "clothes-jeans-01",
      "clothes-jeans-02",
      "clothes-jeans-03",
      "clothes-jeans-04",
      "clothes-jeans-05",
      "clothes-jeans-06",
      "clothes-jeans-07",
      "clothes-jeans-08",
      "clothes-jeans-09",
      "clothes-jeans-10"
    ]
  },
  {
    "name": "Пуховики",
    "ids": [
      "clothes-puffer-01",
      "clothes-puffer-02",
      "clothes-puffer-03",
      "clothes-puffer-04",
      "clothes-puffer-05",
      "clothes-puffer-06",
      "clothes-puffer-07",
      "clothes-puffer-08",
      "clothes-puffer-09",
      "clothes-puffer-10",
      "clothes-puffer-11",
      "clothes-puffer-12",
      "clothes-puffer-13",
      "clothes-puffer-14",
      "clothes-puffer-15"
    ]
  }
].map(({ name, ids }) => ({ name, items: ids.map(id => priceInventory.find(item => item.id === id)) }));
const priceCategories = [
  {
    "name": "До 1 000 ₽",
    "from_": 0,
    "to": 1000
  },
  {
    "name": "1 000 – 3 000 ₽",
    "from_": 1000,
    "to": 3000
  },
  {
    "name": "3 000 – 10 000 ₽",
    "from_": 3000,
    "to": 10000
  },
  {
    "name": "10 000 – 30 000 ₽",
    "from_": 10000,
    "to": 30000
  },
  {
    "name": "От 30 000 ₽",
    "from_": 30000,
    "to": 1000000000.0
  }
].map(({ name, from_, to }) => ({ name, items: priceInventory.filter(item => item.price >= from_ && item.price < to).sort((a,b) => a.price-b.price) }));
