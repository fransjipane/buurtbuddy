export const getAfspraken = async () => {
  return await fetch(`${import.meta.env.VITE_API_URL}/afspraken`)
    .then((response) => {
      if (response.ok) {
        return response.json();
      } else throw new Error("Response was not ok");
    })
    .then((data) => {
      console.log(data.data.result);
      return data.data.result;
    })
    .catch((err) => console.error(err));
};

export const postAfspraak = async (payload) => {
  return fetch(`${import.meta.env.VITE_API_URL}/afspraken`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      console.log(data);
      if (data.status === "error") {
        const summaryContainer = document.querySelector(".summary-container");
        summaryContainer.innerHTML = "<h2>Er is een probleem</h2><ul class='errorSummary'></ul>"
        const summaryList = document.querySelector(".errorSummary")
        const li = document.createElement("li")
        li.innerHTML = `<p>${data.message}</p>`
        summaryList.appendChild(li)
      }

      if (data.status === "success") {
        const form = document.querySelector("form#appointment");
        form.innerHTML = `
              <p><em>Bedankt voor je afspraak!</em></p>
          `;
      }
    })
    .catch((err) => console.error(err));
};