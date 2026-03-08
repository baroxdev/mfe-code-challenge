import faker from "faker";

const cart = `<h1>Cart</h1><p>You have ${faker.random.number()} items in your cart.</p>`;

document.querySelector("#cart").innerHTML = cart;
