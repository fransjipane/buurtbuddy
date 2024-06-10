import { getAfspraken } from "../afspraken/afsprakenService";
import {encode} from "html-entities";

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
       <h2><a href="/buddys/buddy/?id=${encode(afspraak.buddys_id)}">${
    encode(afspraak.vnaam)
  } ${encode(afspraak.naam)}</a></h2>
         <p class="type" id="type">${encode(afspraak.type.toLowerCase().replace("_"," "))}</p>
         <p class="time"><span class="date" id="date">${encode(new Date(
           afspraak.datum
         ).toLocaleDateString())}</span><span class="devider">-</span><span class="time" id="time">${encode(afspraak.tijd.substring(0,5))}</span></p>
      `;

  return li;
};

export const addAfspraakCard = (afspraak, container) =>
  container.appendChild(createAfspraakCard(afspraak));
