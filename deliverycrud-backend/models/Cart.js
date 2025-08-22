// models/Cart.js
export default class Cart {
  constructor(userId, items = []) {
    this.userId = userId;
    this.items = items;
  }

  addItem(item) {
    this.items.push(item);
  }

  // ...más lógica según tu app
}