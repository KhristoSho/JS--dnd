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
    for (let [column, cards] of Object.entries(this._types)) {
      const filtered = cards.filter((_card) => _card.id !== card.id);
      this._types[column].length = 0;
      this._types[column].push(...filtered);
    }
  }

  changeColumn(card, targetColumn, targetCard) {
    this.deleteCard(card);
    if (!targetCard) {
      this.addNewCard(card.title, targetColumn.id);
      return;
    }
    let index;

    for (let i = 0; i < this._types[targetColumn.id].length; i++) {
      if (this._types[targetColumn.id][i].id == targetCard.id) {
        index = i;
        break;
      }
    }
    this.addNewCard(card.title, targetColumn.id, index);
  }
}
