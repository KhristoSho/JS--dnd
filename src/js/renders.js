export default class RendersTodo {
  renderFormNewCard(column) {
    const rectCard = column.getBoundingClientRect();
    const windForm = document.createElement("div");

    windForm.classList.add("cards__add-new-card");
    windForm.style.top = rectCard.bottom + "px";

    windForm.innerHTML = `
    <form class="new-card-form">
      <input type="text" name="title" placeholder="Enter a title for this card..." autofocus required>
      <div class="cards__add-new-card__actions">
        <button type="submit" class="btn-add">Add Card</button>
        <button type="button" class="btn-close" title="Close">&#10005;</button>
      </div>
    </form>
    `;
    column.append(windForm);
  }

  renderCards(controller) {
    for (const [typeColumn, cards] of Object.entries(controller._types)) {
      const column = document.getElementById(typeColumn);

      const body = column.querySelector(".cards__body");

      body.innerHTML = "";
      for (const card of cards) {
        const cardDiv = document.createElement("div");
        cardDiv.classList.add("card");
        cardDiv.id = card.id;
        cardDiv.innerHTML = `
          <div class="card__content">
            <span>${card.title}</span>
          </div>
          <button class="card__close">&times;</button>
        `;
        body.append(cardDiv);

        card.DOM = cardDiv;
      }
    }
  }
}
