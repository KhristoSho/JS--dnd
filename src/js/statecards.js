export default class StateCards {
  save(controller) {
    const data = JSON.stringify(controller._types);
    localStorage.setItem("data", data);
  }

  load() {
    const rawData = localStorage.getItem("data");
    const data = JSON.parse(rawData);
    return data;
  }
}
