import { getBerichten } from "../berichten/berichtenService";

const berichtenContainer = document.querySelector(".messages ul");

export const loadBerichten = async () => {
  return getBerichten()
    .then((berichten) => {
      berichtenContainer.innerHTML = ``;

      berichten.forEach((bericht) => {
        addBerichtCard(bericht, berichtenContainer);
      });
    })
    .catch((err) => console.error(err));
};

const createBerichtCard = function (bericht) {
  const li = document.createElement("li");

  li.innerHTML = `
       <h2>${bericht.vnaam} ${bericht.naam}</h2>
              <p class="message">
               ${bericht.bericht}
              </p>
              <p class="time">
                <span class="date" id="date">${new Date(
                  bericht.datum_gepost
                ).toLocaleDateString()}</span
                ><span class="devider">-</span
                ><span class="time" id="time">${bericht.tijd_gepost.substring(0,5)}</span>
              </p>
            </li>
      `;

  return li;
};

export const addBerichtCard = (bericht, container) =>
  container.appendChild(createBerichtCard(bericht));
