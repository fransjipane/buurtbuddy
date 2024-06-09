export const getBuddys = async (searchQuery = "", filterQuery = "", sortQuery = "") => {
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
  .then((response) => response.json())
  .then((data) => {
    return data;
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
