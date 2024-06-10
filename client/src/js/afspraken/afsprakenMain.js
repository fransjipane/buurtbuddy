import { FormValidator } from "../formValidator.js";
import { postAfspraak } from "./afsprakenService.js";
import { showValidationErrors } from "../formValidator.js";

const form = document.querySelector("#appointment");
const modal = document.querySelector("dialog");
const modalHeader = document.querySelector(".modal-header")
const openButton = document.querySelector("#modalButton");
const closeButton = document.querySelector("#closeModal");

const formValidator = new FormValidator(form);

console.log(form);

formValidator.addValidator({
  name: "datum",
  method: (field) => field.value.trim().length > 0,
  message: "Datum is een verplicht veld",
});
formValidator.addValidator({
  name: "tijd",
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

const dateInput = document.querySelector("#datum");

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
const minDate = `${year}-${month}-${day}`;

dateInput.min = minDate;

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());

  const urlParams = new URLSearchParams(window.location.search);
  const buddyID = urlParams.get("id");

  data.buddys_id = buddyID;

  postAfspraak(data)
  .then((data) => {
    console.log(data)
    if (data.status === "success") {
      form.reset();
      if(!document.querySelector(".confirmMessage")) {
        const confirmMessage = document.createElement("p")
        confirmMessage.innerHTML = `<em>Bedankt voor je afspraak!</p>`;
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
  }).catch((err) => console.error(err));
});
