import Card from "./card";

export default class Controller {
  constructor() {
    this._types = {
      todo: [],
      inprogress: [],
      done: [],
    };
  }

  get cards() {
    let allCards = [];
    for (const [_, cards] of Object.entries(this._types)) {
      for (const card of cards) {
        allCards.push(card);
      }
    }
    return allCards;
  }

  addNewCard(title, typeColumn, index = null) {
    const id = Date.now();
    const card = new Card(title, id, typeColumn);

    if (index === null) {
      this._types[typeColumn].push(card);
      return;
    }

    this._types[typeColumn].splice(index, 0, card);
  }

  deleteCard(card) {
    const cards = this._types[card.process];
    const filtered = cards.filter((_card) => _card.id !== card.id);

    this._types[card.process].length = 0;
    this._types[card.process].push(...filtered);
  }
  
  moveCard(card, newColumnId, newIndex) {
    this.deleteCard(card);

    card.process = newColumnId;
    const column = this._types[newColumnId];

    if (newIndex < 0) newIndex = 0;
    if (newIndex > column.length) newIndex = column.length;

    column.splice(newIndex, 0, card);
  }
}
