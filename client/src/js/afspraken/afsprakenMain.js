import { FormValidator } from "../formValidator.js";
import { postAfspraak } from "./afsprakenService.js";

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

const dateInput = document.querySelector("#date")

const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
const minDate = `${year}-${month}-${day}`

dateInput.min = minDate;

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());

  const urlParams = new URLSearchParams(window.location.search);
  const buddyID = urlParams.get("id");

  console.log(buddyID)

  data.buddys_id = buddyID;

  postAfspraak(data)
    .then(() => {
      setTimeout(() => {
        form.innerHTML = `
     <div class="summary-container" role="group" tabindex="1" aria-labelledby="errorSummary-heading"></div>
            <div>
              <label for="date">
                <span class="field-label">Datum</span>
              </label>
              <input type="date" name="date" id="date" >
            </div>
            <div>
              <label for="time">
                <span class="field-label">Tijd</span>
              </label>
              <select id="time" name="time">
              <option value="" selected disabled>Kies een tijdstip</option>
              <option value="11:00">11:00</option>
              <option value="13:30">13:30</option>
              <option value="15:00">15:00</option>
              <option value="17:00">17:00</option>
              <option value="18:00">18:00</option>
            </select>
            </div>
            <div class="submit-row">
              <div>
                <button type="submit">Bevestig</button>
              </div>
            </div>
      `;
        modal.close();
      }, 3000);
    })
    .catch((err) => console.error(err));
});


