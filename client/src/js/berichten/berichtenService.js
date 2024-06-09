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
    .then((response) => response.json())
    .then((data) => {
      return data;
    })
    .catch((err) => console.error(err));
};
