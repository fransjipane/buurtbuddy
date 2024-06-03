// Fetch functie om buddy gegevens op te halen
export const getBuddys = () =>
    fetch(`http://localhost:3000/api/v1/buddys`)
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
  
  // Functie om een buddy card te creëren
  const createBuddyCard = function (buddy) {
    const li = document.createElement("li");
  
    const openDetailPage = function (buddyID) {
      window.location.href = `../buddy/?id=${buddyID}`;
    };
  
    li.innerHTML = `
      <div class="info">
        <div class="name">
          <h2>${buddy.vnaam} ${buddy.naam}</h2>
        </div>
        <div class="adres">
          <span class="label">Adres:</span>
          <span>${buddy.straat} ${buddy.huisnummer} ${buddy.gemeente} ${buddy.postcode}</span>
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
          <img src="/img/buddy-picture.png" alt="Portretfoto van Buddy">
        </figure>
        <a href="/buddys/buddy/" class="read-more">Lees meer</a>
        <a href="/buddys/buddy/" class="overlay-link">Lees meer</a>
      </div>
    `;
  
    // Voeg event listeners toe aan de links binnen de buddy card
    const links = li.querySelectorAll('a');
    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        openDetailPage(buddy.id); // Gebruik de daadwerkelijke buddy ID
      });
    });
  
    return li;
  };
  
  const buddyContainer = document.querySelector(".buddy-cards");
  
  // Functie om een buddy card toe te voegen aan de container
  export const addBuddyCard = (buddy, container) =>
    container.appendChild(createBuddyCard(buddy));
  
  // Fetch de buddies en voeg ze toe aan de container
  getBuddys()
    .then((buddys) =>
      buddys.forEach((buddy) => addBuddyCard(buddy, buddyContainer))
    )
    .catch((err) => console.error(err));
  