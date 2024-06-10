import { deleteBuddy } from "../buddys/buddyService";
import { getBuddys } from "../buddys/buddyService";
import {encode} from "html-entities";

const buddyContainer = document.querySelector(
  ".buddy-cards:not(.buddy-cards-admin)"
);
const buddyContainerAdmin = document.querySelector(".buddy-cards-admin");
const buddyListHeader = document.querySelector(".buddys h1")

export const loadBuddys = async (searchQuery = "", filterQuery = "", sortQuery = "") => {
  return getBuddys(searchQuery, filterQuery, sortQuery)
   .then((buddys) => {
     if (buddyContainer) buddyContainer.innerHTML = ``;
     if (buddyContainer && buddys.length === 0) {
      buddyContainer.innerHTML = `<p>Er zijn geen zoekresultaten gevonden voor "${decodeURIComponent(searchQuery).replace(/\+/g, " ")}"</p>`
      if(filterQuery.length > 0 ) buddyContainer.innerHTML = `
      <p>Er zijn geen zoekresultaten gevonden voor "${decodeURIComponent(searchQuery).replace(/\+/g, " ")}" met filters: ${filterQuery} </p>
      `
    }
    if(searchQuery.length > 0) {
      buddyListHeader.textContent = `Zoekresultaten: ${buddys.length}`
    } 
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
            <h2>${encode(buddy.vnaam)} ${encode(buddy.naam)}</h2>
          </div>
          <div class="adres">
            <span class="label">Adres:</span>
            <span>${encode(buddy.straat)} ${encode(buddy.huisnummer)} ${encode(buddy.gemeente)} ${
    encode(buddy.postcode)
  }</span>
          </div>
          <div class="age">
            <span class="label">Leeftijd:</span>
            <span>${encode(buddy.leeftijd)}</span>
          </div>
          <div class="type">
            <span class="label">Ondersteunt bij:</span>
            <span>${encode(buddy.type.toLowerCase().replace("_"," "))}</span>
          </div>
        </div>
        <div class="photo-link">
          <figure>
            <img src="${encode(buddy.afbeelding)}" alt="Portretfoto van ${encode(buddy.vnaam)}">
          </figure>
          <a href="/buddys/buddy/?id=${encode(buddy.id)}" class="read-more">Lees meer</a>
          <a href="/buddys/buddy/?id=${encode(buddy.id)}" class="overlay-link">Lees meer</a>
        </div>
      `;

  return li;
};

const createBuddyCardAdmin = function (buddy) {
  const li = document.createElement("li");

  li.innerHTML = `
          <div class="info">
            <div class="name">
              <h2>${encode(buddy.vnaam)} ${encode(buddy.naam)}</h2>
            </div>
            <div class="adres">
              <span class="label">Adres:</span>
              <span>${encode(buddy.straat)} ${encode(buddy.huisnummer)} ${encode(buddy.gemeente)} ${
    encode(buddy.postcode)
  }</span>
            </div>
            <div class="age">
              <span class="label">Leeftijd:</span>
              <span>${encode(buddy.leeftijd)}</span>
            </div>
            <div class="type">
              <span class="label">Ondersteunt bij:</span>
              <span>${encode(buddy.type.toLowerCase().replace("_"," "))}</span>
            </div>
          </div>
          <div class="photo-link">
            <figure>
              <img src="${encode(buddy.afbeelding)}" alt="Portretfoto van ${
    encode(buddy.vnaam)
  }">
            </figure>
            <button class="read-more" id="delete-buddy"><span class="sr-only">Verwijder buddy</span></button>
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

