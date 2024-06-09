import { FormValidator } from "./formValidator.js";
import { postBuddy } from "./buddys/buddyService.js";
import { getBuddys } from "./buddys/buddyService.js";
import { showValidationErrors } from "./formValidator.js";

const buddyContainer = document.querySelector(".buddy-cards");

const form = document.querySelector("#buddyForm");

const formValidator = new FormValidator(form);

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
  name: "straat",
  method: (field) => field.value.trim().length > 0,
  message: "Straat is een verplicht veld",
});

formValidator.addValidator({
  name: "huisnummer",
  method: (field) => field.value.trim().match(/^\d{1,3}$/),
  message: "Huisnummer mag maximaal 3 cijfers bevatten",
});

formValidator.addValidator({
  name: "gemeente",
  method: (field) => field.value.trim().length > 0,
  message: "Gemeente is een verplicht veld",
});

formValidator.addValidator({
  name: "postcode",
  method: (field) => field.value.trim().match(/^\d{4}$/),
  message: "Postcode bestaat uit maximum 4 cijfers",
});

formValidator.addValidator({
  name: "leeftijd",
  method: (field) => field.value > 0 && field.value < 100,
  message: "Leeftijd moet groter zijn dan 0 en kleiner dan 100",
});

formValidator.addValidator({
  name: "beschrijving",
  method: (field) => field.value.trim().length > 0,
  message: "Beschrijving is een verplicht veld",
});

formValidator.addValidator({
  name: "beschrijving",
  method: (field) => field.value.length <= 350,
  message: "Beschrijving mag maximaal 350 tekens bevatten",
});

formValidator.addValidator({
  name: "type",
  method: (field) => field.value.trim().length > 0,
  message: "Kies een type ondersteuning",
});

formValidator.addValidator({
  name: "afbeelding",
  method: (field) => {
    const imageExtensionsPattern = /\.(jpg|jpeg|png|gif|bmp|svg)$/i;
    return imageExtensionsPattern.test(field.value.trim());
  },
  message: "URL van de afbeelding moet een geldige afbeelding zijn",
});

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData.entries());

  data.buddy_sinds = new Date().toISOString().slice(0, 10);

  data.type = data.type.replace(/\s+/g, "_")

  postBuddy(data).then((data) => {
    if (data.status === "success") {
      form.reset();
      form.innerHTML = `
      <div class="text">
      <h2>Voeg een buddy toe</h2>
      <p><em>Buddy succesvol toegevoegd!</em></p>
      </div>
      `;
    } else {
      showValidationErrors(data.message);
    }
  })
  .catch(err => console.error(err)) 
}); 