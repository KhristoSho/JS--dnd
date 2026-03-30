export default class DnDManager {
  constructor() {
    this.draggedCard = null;
    this.shiftX = null;
    this.shiftY = null;
    this.initX = null;
    this.initY = null;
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

    cardDOM.classList.add("dragging");
    cardDOM.style.width = rectCard.width + "px";
    document.body.style.cursor = "grabbing";
  }

  onMouseMove(e) {
    if (!this.draggedCard) return;

    const card = this.draggedCard;
    const cardDOM = card.DOM;

    cardDOM.style.left = e.clientX - this.shiftX + "px";
    cardDOM.style.top = e.clientY - this.shiftY + "px";
  }

  onMouseUp(e) {
    if (!this.draggedCard) return null;

    const targetColumn = e.target.closest(".cards");
    const targetCard = e.target.closest(".card");

    document.body.style.cursor = "grabbing";

    return { targetColumn, targetCard };
  }

  clearDraggedCard() {
    this.draggedCard.DOM.style.left = "";
    this.draggedCard.DOM.style.top = "";
    this.draggedCard.DOM.classList.remove("dragging");
    this.draggedCard = null;
  }
}
