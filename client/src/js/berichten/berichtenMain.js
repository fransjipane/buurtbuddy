import { FormValidator } from "../formValidator.js";
import { loadBerichten } from "../view/berichtenView.js";
import { postBericht } from "./berichtenService.js";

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

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());

  data.datum_gepost = new Date().toISOString().slice(0, 10);
  data.tijd_gepost = new Date().toTimeString().slice(0,5)

  postBericht(data).then(() => {
    loadBerichten();
    setTimeout(() => {
      form.innerHTML = `
      <div class="summary-container" role="group" tabindex="1" aria-labelledby="errorSummary-heading"></div>
            <div>
              <label for="vnaam">
                <span class="field-label">Voornaam</span>
              </label>
              <input
                type="text"
                name="vnaam"
                id="vnaam"
                required
                autofocus
                tabindex="0"
                autocomplete="given-name"
              />
            </div>
            <div>
              <label for="naam">
                <span class="field-label">Naam</span>
              </label>
              <input
                type="text"
                name="naam"
                id="naam"
                required
                autocomplete="family-name"
              />
            </div>
            <div>
              <label for="bericht">
                <span class="field-label">Bericht (max 300 characters)</span>
              </label>
              <textarea rows="7" cols="50" name="bericht" id="message" required>
              </textarea>
            </div>
            <div class="submit-row">
              <div>
                <button type="submit">Verzend</button>
              </div>
            </div>
      `
      modal.close()
    },3000)
  }).catch(err => console.error(err))
});
