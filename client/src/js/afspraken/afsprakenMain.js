import { FormValidator } from "../formValidator.js";

const form = document.querySelector("#appointment");
const modal = document.querySelector("dialog");
const openButton = document.querySelector("#modalButton");
const closeButton = document.querySelector("#closeModal");

const formValidator = new FormValidator(form);

console.log(form);

formValidator.addValidator({
  name: "date",
  method: (field) => field.value.trim().length > 0,
  message: "Datum is een verplicht veld",
});
formValidator.addValidator({
  name: "time",
  method: (field) => field.value.trim().length > 0,
  message: "Tijd is een verplicht veld",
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
