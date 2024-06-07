import { FormValidator } from "../formValidator.js";
import { loadBerichten } from "../view/berichtenView.js";

const form = document.querySelector("#message");
const modal = document.querySelector("dialog");
const openButton = document.querySelector("#modalButton");
const closeButton = document.querySelector("#closeModal");

const formValidator = new FormValidator(form);

console.log(form);

loadBerichten();

formValidator.addValidator({
  name: "vnaam",
  method: (field) => field.value.trim().length > 0,
  message: "Voornaam is een verplicht veld",
});
formValidator.addValidator({
  name: "naam",
  method: (field) => field.value.trim().length > 0,
  message: "Naam is een verplicht veld",
});

formValidator.addValidator({
  name: "message",
  method: (field) => field.value.trim().length > 0,
  message: "Bericht is een verplicht veld",
});

formValidator.addValidator({
  name: "message",
  method: (field) => field.value.length <= 350,
  message: "Bericht mag maximaal 300 characters bevatten",
});

openButton.addEventListener("click", () => {
  modal.showModal();
});

// "Close" button closes the dialog
closeButton.addEventListener("click", () => {
  modal.close();
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.close();
  }
});
