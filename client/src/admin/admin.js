import { FormValidator } from "../js/formValidator";

const form = document.querySelector("#buddyForm");
console.log(form)

const formValidator = new FormValidator(form);
console.log(formValidator)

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