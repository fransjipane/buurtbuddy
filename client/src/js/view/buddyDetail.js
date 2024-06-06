const urlParams = new URLSearchParams(window.location.search);
const cardId = urlParams.get('id');

const buddyContainer = document.querySelector("section.buddy")

fetch(`${import.meta.env.VITE_API_URL}/buddys/${cardId}`)
  .then(response => response.json())
  .then(data => {
    const buddyInfo = data.data
    console.log(buddyInfo)

    buddyContainer.innerHTML = `
    <div class="info-img">
    <div class="buddy-info">
      <h1>${buddyInfo.vnaam} ${buddyInfo.naam}</h1>
      <h2 class="about-buddy">
        Over <span id="buddy-name">${buddyInfo.vnaam}</span>:
      </h2>
      <p class="description">
      ${buddyInfo.beschrijving}
      </p>
    </div>
    <div class="buddy-image">
      <figure>
        <img src="${buddyInfo.afbeelding}" alt="Portretfoto van ${buddyInfo.vnaam}">
      </figure>
    </div>
  </div>
  <div class="details">
    <div>
      <div>
        <h3>Adres</h3>
        <p id="adres">${buddyInfo.straat} ${buddyInfo.huisnummer} ${buddyInfo.gemeente} ${buddyInfo.postcode}</p>
      </div>
      <div>
        <h3>Leeftijd</h3>
        <p id="leeftijd">${buddyInfo.leeftijd}</p>
      </div>
    </div>
    <div>
      <div>
        <h3>Ondersteunt bij</h3>
        <p id="ondersteuning">${buddyInfo.type.toLowerCase()}</p>
      </div>
      <div>
        <h3>Buurtbuddy sinds</h3>
        <p id="startdatum">${new Date(buddyInfo.buddy_sinds).toLocaleDateString()}</p>
      </div>
    </div>
  </div>
  <div class="button-container">
    <button class="maak-afspraak">Maak een afspraak</button>
  </div>
    `

    if (window.innerWidth <= 768) {
        document.querySelector('.buddy-image ').style.backgroundImage = `url(${buddyInfo.afbeelding})`;
      }

  })
  .catch(error => console.error('Error:', error));
