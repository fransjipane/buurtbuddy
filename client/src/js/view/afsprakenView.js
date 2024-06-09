import { getAfspraken } from "../afspraken/afsprakenService";

const afsprakenContainer = document.querySelector(".appointments ul");

export const loadAfspraken = async () => {
  return getAfspraken()
    .then((afspraaken) => {
      afsprakenContainer.innerHTML = ``;

      afspraaken.forEach((afspraak) => {
        addAfspraakCard(afspraak, afsprakenContainer);
      });
    })
    .catch((err) => console.error(err));
};

const createAfspraakCard = function (afspraak) {
  const li = document.createElement("li");

  li.innerHTML = `
       <h2><a href="/buddys/buddy/?id=${afspraak.buddys_id}">${
    afspraak.vnaam
  } ${afspraak.naam}</a></h2>
         <p class="type" id="type">${afspraak.type.toLowerCase()}</p>
         <p class="time"><span class="date" id="date">${new Date(
           afspraak.datum
         ).toLocaleDateString()}</span><span class="devider">-</span><span class="time" id="time">${afspraak.tijd.substring(0,5)}</span></p>
      `;

  return li;
};

export const addAfspraakCard = (afspraak, container) =>
  container.appendChild(createAfspraakCard(afspraak));
