const shakes = [
  {
    name: "Midnight Cocoa",
    desc: "70% dark Belgian chocolate with a signature sea salt finish.",
    price: "$8.50",
    category: "chocolate",
  },
  {
    name: "Hazelnut Heaven",
    desc: "Roasted Piedmont hazelnuts and silky milk chocolate fudge.",
    price: "$8.50",
    category: "chocolate",
  },
  {
    name: "Minty Choco",
    desc: "Cool peppermint infusion with jagged dark chocolate chips.",
    price: "$8.00",
    category: "chocolate",
  },
  {
    name: "Caramel Crunch",
    desc: "Buttery salted caramel topped with handmade toffee bits.",
    price: "$8.50",
    category: "chocolate",
  },
  {
    name: "Double Choco Fudge",
    desc: "Thick brownie batter chunks and triple-churned chocolate cream.",
    price: "$9.00",
    category: "chocolate",
  },
  {
    name: "Strawberry Bliss",
    desc: "Fresh farm strawberries with a hint of vanilla bean and organic honey.",
    price: "$7.00",
    category: "fruit",
  },
  {
    name: "Mango Tango",
    desc: "Sun-ripened Alphonso mangoes blended with creamy Greek yogurt.",
    price: "$7.50",
    category: "fruit",
  },
  {
    name: "Berry Blast",
    desc: "A vibrant mix of blueberries, raspberries, and blackberries.",
    price: "$8.0",
    category: "fruit",
  },
  {
    name: "Peach Perfect",
    desc: "7olden peaches and a swirl of wildflower nectar.",
    price: "$7.00",
    category: "fruit",
  },
  {
    name: "Pineapple Punch",
    desc: "Tropical pineapple with a zesty lime touch and coconut milk.",
    price: "$7.50",
    category: "fruit",
  },
];

function createMenu(shake) {
    const card = document.createElement("div");
    card.classList.add("menuItem");

    const title =document.createElement("h3");
    title.textContent = shake.name;

    const description = document.createElement("p");
    description.textContent = shake.desc;

    const priceTag = document.createElement("span");
    priceTag.classList.add("price");
    priceTag.textContent = shake.price;

    card.append(title, description, priceTag);
    return card;
}

export function loadMenu() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    const menuWrapper = document.createElement("div");
    menuWrapper.classList.add("mainMenuContent");

    const grid = document.createElement("div");
    grid.classList.add("menuGrid");

    shakes.forEach(shake => {
        const item = createMenu(shake);
        grid.appendChild(item);
    });

    menuWrapper.appendChild(grid);
    content.appendChild(menuWrapper);
}