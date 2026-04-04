export default class DnDManager {
  constructor() {
    this.draggedCard = null;
    this.shiftX = null;
    this.shiftY = null;
    this.placeholder = null;
  }

  onMouseDown(e, card) {
    e.preventDefault();
    if (e.button === 2) return;
    if (e.target.closest(".card__close")) return;

    const cardDOM = card.DOM;
    const rectCard = cardDOM.getBoundingClientRect();

    this.draggedCard = card;
    this.initX = rectCard.left;
    this.initY = rectCard.top;
    this.shiftX = e.clientX - rectCard.left;
    this.shiftY = e.clientY - rectCard.top;

    this.createPlaceholder();

    cardDOM.classList.add("dragging");
    cardDOM.style.width = rectCard.width + "px";
    cardDOM.style.opacity = "0.4";
    document.body.style.cursor = "grabbing";
  }

  onMouseMove(e) {
    if (!this.draggedCard) return;

    const card = this.draggedCard;
    const cardDOM = card.DOM;

    cardDOM.style.position = "fixed";
    cardDOM.style.left = e.clientX - this.shiftX + "px";
    cardDOM.style.top = e.clientY - this.shiftY + "px";

    this.movePlaceholder(e);
  }

  onMouseUp(e) {
    if (!this.draggedCard) return null;

    const targetColumn = this.placeholder
      ? this.placeholder.closest(".cards")
      : e.target.closest(".cards");

    document.body.style.cursor = "";
    return {
      targetColumn,
      placeholder: this.placeholder,
    };
  }

  clearDraggedCard() {
    if (this.draggedCard) {
      const cardDOM = this.draggedCard.DOM;
      cardDOM.style.position = "";
      cardDOM.style.left = "";
      cardDOM.style.top = "";
      cardDOM.style.width = "";
      cardDOM.style.opacity = "";
      cardDOM.classList.remove("dragging");
    }

    if (this.placeholder) {
      this.placeholder.remove();
      this.placeholder = null;
    }

    this.draggedCard = null;
  }

  createPlaceholder() {
    if (this.placeholder) return;
    this.placeholder = document.createElement('div');
    this.placeholder.className = 'drop-placeholder';
  }

  movePlaceholder(e) {
    if (!this.placeholder) return;

    const columns = document.querySelectorAll('.cards');
    let closestColumn = null;
    let closestCard = null;
    let closestOffset = Number.NEGATIVE_INFINITY;

    columns.forEach(column => {
      const rect = column.getBoundingClientRect();
      if (e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top && e.clientY <= rect.bottom) {
        closestColumn = column;
      }
    });

    if (!closestColumn) {
      if (this.placeholder.parentNode) {
        this.placeholder.remove();
      }
      return;
    }
    const body = closestColumn.querySelector('.cards__body');
    if (this.placeholder.parentNode !== body) {
      body.appendChild(this.placeholder);
    }

    const cardsInColumn = Array.from(body.querySelectorAll('.card:not(.dragging)'));
    let inserted = false;

    for (const card of cardsInColumn) {
      const box = card.getBoundingClientRect();
      const offset = e.clientY - box.top - box.height / 2;

      if (offset < 0) {
        body.insertBefore(this.placeholder, card);
        inserted = true;
        break;
      }
    }
    if (!inserted) {
      body.appendChild(this.placeholder);
    }
  }


}
