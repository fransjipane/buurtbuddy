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
    summaryContainer.setAttribute("aria-labelledby", "errorSummary-heading");
    summaryContainer.focus();

    const summaryHeader = document.createElement("h2");
    summaryHeader.textContent = "Er is een probleem";
    summaryHeader.id = "errorSummary-heading";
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
    const summaryHeader = document.querySelector(".summary-container h2");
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

const createSummaryLi = function (errorMessage) {
  const summaryList = document.querySelector(".errorSummary");
  const li = document.createElement("li");
  li.innerHTML = `<p>${errorMessage.toUpperCase()}</p>`;
  summaryList.appendChild(li);
};

export const showValidationErrors = function (errors) {
  const summaryContainer = document.querySelector(".summary-container");
  summaryContainer.innerHTML =
    "<h2>Er is een probleem</h2><ul class='errorSummary'></ul>";
  if (errors instanceof Array) {
    errors.forEach((error) => {
      createSummaryLi(error);
    });
  } else createSummaryLi(errors);
};

export default FormValidator;
