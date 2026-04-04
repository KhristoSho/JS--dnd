import Controller from "./controller";
import RendersTodo from "./renders";
import StateCards from "./statecards";
import DnDManager from "./draganddrop";

export default class Todo {
  constructor() {
    this.controller = new Controller();
    this.rendersTodo = new RendersTodo();
    this.stateCards = new StateCards();
    this.dndManager = new DnDManager();
  }

  init() {
    this.RenderCards();
    this.addListenersOnColumns();
    document.addEventListener("mousemove", this.onMouseMove.bind(this));
    document.addEventListener("mouseup", this.onMouseUp.bind(this));
  }

  onMouseMove(e) {
    this.dndManager.onMouseMove(e);
  }

  onMouseUp(e) {
    const result = this.dndManager.onMouseUp(e);
    this.dragAndDropCard(result);
  }

  addListenersOnColumns() {
    const cards = document.querySelectorAll(".cards");

    cards.forEach((column) => {
      const addBtn = column.querySelector(".cards__bottom");

      addBtn.addEventListener("click", () => {
        this.makeFormNewCard(column);
      });
    });
  }

  makeFormNewCard(column) {
    this.rendersTodo.renderFormNewCard(column);

    const windForm = column.querySelector(".cards__add-new-card");
    const addForm = column.querySelector(".new-card-form");
    const closeWindow = column.querySelector(".btn-close");

    addForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(addForm);
      const title = formData.get("title");
      const typeColumn = column.id;

      this.controller.addNewCard(title, typeColumn);
      this.stateCards.save(this.controller);
      this.RenderCards();
      windForm.remove();
    });

    closeWindow.addEventListener("click", () => {
      windForm.remove();
    });
  }

  RenderCards() {
    const data = this.stateCards.load();
    if (!data) return;
    this.controller._types = data;

    this.rendersTodo.renderCards(this.controller);
    this.addListenerOnCard();
  }

  addListenerOnCard() {
    const cards = this.controller.cards;

    for (const card of cards) {
      const cardDOM = card.DOM;
      const cardClose = cardDOM.querySelector(".card__close");

      cardClose.addEventListener("click", () => {
        cardDOM.remove();
        this.controller.deleteCard(card);
        this.stateCards.save(this.controller);
      });

      cardDOM.addEventListener("mousedown", (e) => {
        this.dndManager.onMouseDown(e, card);
      });
    }
  }

  dragAndDropCard(data) {
    if (!data || !data.targetColumn) {
      this.dndManager.clearDraggedCard();
      return;
    }

    const { targetColumn, placeholder } = data;
    const draggedCard = this.dndManager.draggedCard;

    if (!draggedCard) return;

    const newColumnId = targetColumn.id;
    const body = targetColumn.querySelector('.cards__body');
    const cardsInBody = Array.from(body.querySelectorAll('.card:not(.dragging)'));

    let newIndex = cardsInBody.length;

    if (placeholder) {
      const children = Array.from(body.children);
      const placeholderIndex = children.indexOf(placeholder);

      let cardsBefore = 0;
      for(let i=0; i < placeholderIndex; i++) {
        if(children[i].classList.contains('card')) {
          cardsBefore++;
        }
      }
      newIndex = cardsBefore;
    }

    this.controller.moveCard(draggedCard, newColumnId, newIndex);

    this.stateCards.save(this.controller);
    this.RenderCards();
    this.dndManager.clearDraggedCard();
  }
}
