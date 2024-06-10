import { FormValidator } from "../formValidator.js";
import { loadBerichten } from "../view/berichtenView.js";
import { postBericht } from "./berichtenService.js";
import { showValidationErrors } from "../formValidator.js";

const form = document.querySelector("#messageForm");
const modal = document.querySelector("dialog");
const modalHeader = document.querySelector(".modal-header")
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
  name: "bericht",
  method: (field) => field.value.trim().length > 0,
  message: "Bericht is een verplicht veld",
});

formValidator.addValidator({
  name: "bericht",
  method: (field) => field.value.length <= 350,
  message: "Bericht mag maximaal 300 characters bevatten",
});

openButton.addEventListener("click", () => {
  modal.showModal();
});

closeButton.addEventListener("click", () => {
  modal.close();
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.close();
  }
});

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());

  data.datum_gepost = new Date().toISOString().slice(0, 10);
  data.tijd_gepost = new Date().toTimeString().slice(0,5)

  postBericht(data).then((data) => {
    console.log(data)
    loadBerichten();
    if (data.status === "success") {
      form.reset();
      if(!document.querySelector(".confirmMessage")) {
        const confirmMessage = document.createElement("p")
        confirmMessage.innerHTML = `<em>Bericht succesvol geplaatst!</p>`;
        confirmMessage.classList.add("confirmMessage")
        modalHeader.appendChild(confirmMessage)  
      }
      form.style.display = "none"
      setTimeout(() => {
        document.querySelector(".confirmMessage").remove()
        form.style.display = "block"
        modal.close();
      }, 3000);
    } else {
      showValidationErrors(data.message);
    }
  }).catch(err => console.error(err))
});
