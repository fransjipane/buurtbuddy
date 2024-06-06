// Fetch functie om buddy gegevens op te halen
export const getBuddys = async () => {
  return await fetch(`${import.meta.env.VITE_API_URL}/buddys`)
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
        const p = document.createElement("p");
        p.classList.add("field-error");
        summaryContainer.appendChild(p);
        p.textContent = data.message;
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
