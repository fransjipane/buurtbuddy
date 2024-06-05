import { deleteBuddy } from "../buddys/buddyService";
import { getBuddys } from "../buddys/buddyService";

const openDetailPage = function (buddyID) {
  window.location.href = `../buddy/?id=${buddyID}`;
};

const buddyContainer = document.querySelector(
  ".buddy-cards:not(.buddy-cards-admin)"
);
const buddyContainerAdmin = document.querySelector(".buddy-cards-admin");

export const loadBuddys = async () => {
  return getBuddys()
   .then((buddys) => {
     if (buddyContainer) buddyContainer.innerHTML = ``;
     if (buddyContainerAdmin) buddyContainerAdmin.innerHTML = ``;
     buddys.forEach((buddy) => {
       if (buddyContainer) {
         addBuddyCardDefault(buddy, buddyContainer);
       } else {
         addBuddyCardAdmin(buddy, buddyContainerAdmin);
       }
     });
   })
   .catch((err) => console.error(err));
};


const createBuddyCardDefault = function (buddy) {
  const li = document.createElement("li");

  li.innerHTML = `
        <div class="info">
          <div class="name">
            <h2>${buddy.vnaam} ${buddy.naam}</h2>
          </div>
          <div class="adres">
            <span class="label">Adres:</span>
            <span>${buddy.straat} ${buddy.huisnummer} ${buddy.gemeente} ${
    buddy.postcode
  }</span>
          </div>
          <div class="age">
            <span class="label">Leeftijd:</span>
            <span>${buddy.leeftijd}</span>
          </div>
          <div class="type">
            <span class="label">Ondersteunt bij:</span>
            <span>${buddy.type.toLowerCase()}</span>
          </div>
        </div>
        <div class="photo-link">
          <figure>
            <img src="${buddy.afbeelding}" alt="Portretfoto van ${buddy.vnaam}">
          </figure>
          <a href="/buddys/buddy/" class="read-more">Lees meer</a>
          <a href="/buddys/buddy/" class="overlay-link">Lees meer</a>
        </div>
      `;

  // Voeg event listeners toe aan de links binnen de buddy card
  const links = li.querySelectorAll("a");
  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openDetailPage(buddy.id); // Gebruik de daadwerkelijke buddy ID
    });
  });

  return li;
};

const createBuddyCardAdmin = function (buddy) {
  const li = document.createElement("li");

  li.innerHTML = `
          <div class="info">
            <div class="name">
              <h2>${buddy.vnaam} ${buddy.naam}</h2>
            </div>
            <div class="adres">
              <span class="label">Adres:</span>
              <span>${buddy.straat} ${buddy.huisnummer} ${buddy.gemeente} ${
    buddy.postcode
  }</span>
            </div>
            <div class="age">
              <span class="label">Leeftijd:</span>
              <span>${buddy.leeftijd}</span>
            </div>
            <div class="type">
              <span class="label">Ondersteunt bij:</span>
              <span>${buddy.type.toLowerCase()}</span>
            </div>
          </div>
          <div class="photo-link">
            <figure>
              <img src="${buddy.afbeelding}" alt="Portretfoto van ${
    buddy.vnaam
  }">
            </figure>
            <button class="read-more" id="delete-buddy">Verwijder buddy</button>
          </div>
        `;

  const link = li.querySelector("#delete-buddy");
  link.addEventListener("click", () => {
    deleteBuddy(buddy.id)
      .then(() => {
        return loadBuddys();
      })
      .catch((err) => console.error(err));
  });

  return li;
};

export const addBuddyCardDefault = (buddy, container) =>
  container.appendChild(createBuddyCardDefault(buddy));

export const addBuddyCardAdmin = (buddy, container) =>
  container.appendChild(createBuddyCardAdmin(buddy));

