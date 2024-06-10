import {encode} from "html-entities";

const urlParams = new URLSearchParams(window.location.search);
const cardId = urlParams.get('id');

const buddyContainer = document.querySelector("section.buddy")
const h1 = document.querySelector("h1")
const h2 = document.querySelector("dialog h2")
const span = document.querySelector("#buddy-name")
const description = document.querySelector("p.description")
const img = document.querySelector(".buddy-image figure img")
const imgDiv = document.querySelector(".buddy-image")
const adress = document.querySelector("#adres")
const age = document.querySelector("#leeftijd")
const type = document.querySelector("#ondersteuning")
const date = document.querySelector("#startdatum")

fetch(`${import.meta.env.VITE_API_URL}/buddys/${cardId}`)
  .then(response => response.json())
  .then(data => {
    const buddyInfo = data.data
    console.log(buddyInfo)

    if(data.status === "error") {
      buddyContainer.innerHTML = `<p>${data.message}</p>`
    }

    h1.textContent = encode(buddyInfo.vnaam) + " " + encode(buddyInfo.naam)
    h2.textContent = encode(buddyInfo.vnaam) + " " + encode(buddyInfo.naam)
    span.textContent = encode(buddyInfo.vnaam)
    description.textContent = encode(buddyInfo.beschrijving)
    img.src = encode(buddyInfo.afbeelding);
    img.alt = `Portretfoto van ${encode(buddyInfo.vnaam)}`
    imgDiv.style.backgroundImage = `url(${encode(buddyInfo.afbeelding)})`
    adress.textContent = encode(buddyInfo.straat) + " " + encode(buddyInfo.huisnummer) + " " + buddyInfo.gemeente + " " + buddyInfo.postcode
    age.textContent = encode(buddyInfo.leeftijd)
    type.textContent = encode(buddyInfo.type.toLowerCase().replace("_"," "))
    date.textContent = encode(new Date(buddyInfo.buddy_sinds).toLocaleDateString())


    if (window.innerWidth <= 768) {
        document.querySelector('.buddy-image ').style.backgroundImage = `url(${encode(buddyInfo.afbeelding)})`;
      }

  })
  .catch(error => console.error('Error:', error));

const modal = document.querySelector("dialog");
const openButton = document.querySelector("#modalButton");
const closeButton = document.querySelector("#closeModal");

  openButton.addEventListener("click", () => {
    modal.showModal();
  });
  
  closeButton.addEventListener("click", () => {
    modal.close();
  });
  
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.close();
    }
  });
