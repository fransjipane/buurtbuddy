import { FormValidator } from "../js/formValidator";

const form = document.querySelector("#buddyForm");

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
      const allowedExtensions = ["jpg", "jpeg", "png"];
      if (field.files.length === 0) return false;
      const fileExtension = field.files[0].name.split('.').pop().toLowerCase();
      return allowedExtensions.includes(fileExtension);
  },
  message: "Alleen bestanden van het type jpg of png zijn toegestaan",
});


