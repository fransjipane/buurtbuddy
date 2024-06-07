// Fetch functie om buddy gegevens op te halen
export const getBerichten = async () => {
  return await fetch(`${import.meta.env.VITE_API_URL}/berichten`)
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

export const postBericht = async (payload) => {
  return fetch(`${import.meta.env.VITE_API_URL}/berichten`, {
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
        const form = document.querySelector("form#message");
        form.innerHTML = `
              <p><em>Bericht succesvol geplaatst!</em></p>
          `;
      }
    })
    .catch((err) => console.error(err));
};
