// Fetch functie om buddy gegevens op te halen
export const getBuddys = async (searchQuery, filterQuery,sortQuery) => {
  return await fetch(`${import.meta.env.VITE_API_URL}/buddys?search=${searchQuery}&filter=${filterQuery}&sort=${sortQuery}`)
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

export const postBuddy = async (payload) => {
  return fetch(`${import.meta.env.VITE_API_URL}/buddys`, {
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
        const form = document.querySelector("form");
        form.innerHTML = `
        <div class="text">
            <h2 id="registerTitle">Voeg een buddy toe</h2>
            <p><em>Buddy succesvol toegevoegd!</em></p>
          </div>
        `;
      }
    })
    .catch((err) => console.error(err));
};

export const deleteBuddy = async (id) => {
  return fetch(`${import.meta.env.VITE_API_URL}/buddys/${id}`, {
    method: "DELETE",
  })
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      console.log(data);
      return data.status;
    })
    .catch((err) => console.error(err));
};
