export class FormValidator {
  form;
  validators = [];
  errors = [];
  constructor(form) {
    this.form = form;
    this.form.addEventListener("submit", (event) => this.onSubmit(event));
  }

  addValidator(validator) {
    this.validators.push({
      ...validator,
      field: this.form.elements[validator.name],
    });
  }

  validate() {
    this.validators.forEach((validator) => {
      if (this.errors.find((error) => error.name === validator.name)) {
        return;
      }

      if (!validator.method(validator.field)) {
        this.errors.push(validator);
      }
    });
    return this.errors.length === 0;
  }

  createInlineError(error) {
    const span = document.createElement("span");

    span.classList.add("field-error");
    span.innerText = "*";
    span.setAttribute("id", error.name + "-error");

    return span;
  }

  showInlineErros() {
    this.errors.forEach((error) => {
      const errorElement = this.createInlineError(error);

      // is Node or NodeList?
      if (error.field instanceof Node) {
        error.field.classList.add("invalid");
        error.field.setAttribute("aria-invalid", "true");
        error.field.setAttribute("aria-describedby", errorElement.id);
        error.field.labels.forEach((label) => {
          label.appendChild(errorElement);
        });
      } else if (error.field instanceof NodeList) {
        error.field.forEach((node) => {
          node.classList.add("invalid");
          node.setAttribute("aria-describedby", errorElement.id);
          node.setAttribute("aria-invalid", "true");
        });
        const fieldSet = error.field[0].closest("fieldset");
        const legend = fieldSet?.querySelector("legend");
        if (legend) {
          legend.appendChild(errorElement);
        }
      }
    });
  }

  removeInlineErrors() {
    this.errors = [];
    const elements = this.form.querySelectorAll(".field-error");
    elements.forEach((element) => element.remove());

    // zoek alle elementen met class invalid
    this.form.querySelectorAll(".invalid").forEach((element) => {
      element.removeAttribute("aria-invalid");
      element.removeAttribute("aria-describedby");
      element.classList.remove("invalid");
    });
  }

  showSummary() {
    const summaryContainer = document.querySelector("form .summary-container");
    summaryContainer.setAttribute("role", "group");
    summaryContainer.setAttribute("tabindex", "1");
    summaryContainer.setAttribute("aria-labelledby","errorSummary-heading")
    summaryContainer.focus();

    const summaryHeader = document.createElement("h2");
    summaryHeader.textContent = "Er is een probleem";
    summaryHeader.id = "errorSummary-heading"
    summaryContainer.appendChild(summaryHeader);

    const summaryList = document.createElement("ul");
    summaryContainer.appendChild(summaryList);

    this.errors.forEach((error) => {
      const summaryListItem = document.createElement("li");
      const summaryText = document.createElement("p");
      summaryListItem.appendChild(summaryText);
      summaryList.appendChild(summaryListItem);
      summaryText.innerText = error.message;
      summaryList.classList.add("errorSummary");
    });
  }

  resetSummary() {
    const summaryList = document.querySelector(".errorSummary");
    const summaryHeader = document.querySelector(".summary-container h2")
    if (!summaryList) return;
    summaryList.remove();
    summaryHeader.remove();
  }

  onSubmit(event) {
    this.removeInlineErrors();
    this.resetSummary();

    if (this.validate() === false) {
      event.preventDefault();
      this.showInlineErros();
      this.showSummary();
      event.stopImmediatePropagation();
    }
  }
}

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
