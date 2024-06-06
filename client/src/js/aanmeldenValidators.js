import FormValidator from "./formValidator.js"

const form = document.querySelector("#aanmeldenForm");

const formValidator = new FormValidator(form);

formValidator.addValidator({
  name: "voornaam",
  method: (field) => field.value.trim().length > 0,
  message: "Voornaam is een verplicht veld",
});
formValidator.addValidator({
  name: "naam",
  method: (field) => field.value.trim().length > 0,
  message: "Naam is een verplicht veld",
});

formValidator.addValidator({
  name: "email",
  method: (field) =>
    field.value
      .trim()
      .match(
        /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
      ),
  message: "E-mail voldoet niet aan het patroon",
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
  name: "wachtwoord",
  method: (field) => /^[a-zA-Z0-9]{8,15}$/.test(field.value),
  message:
    "Wachtwoord mag enkel letters en cijfers bevatten en moet tussen 8 en 15 tekens lang zijn",
});

formValidator.addValidator({
  name: "bevestig-wachtwoord",
  method: (field) => {
    const wachtwoordVeld = document.querySelector("#wachtwoord");
    return field.value === wachtwoordVeld.value;
  },
  message: "De ingevoerde wachtwoorden komen niet overeen",
});

formValidator.addValidator({
  name: "gegevens",
  method: (field) => field.checked,
  message:
    "U moet akkoord gaan met het opslaan van uw gegevens om door te gaan.",
});

console.log(formValidator);
console.log(formValidator.validate());
console.log(formValidator.errors);