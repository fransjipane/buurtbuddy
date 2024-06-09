import { getBuddys } from "../buddys/buddyService.js"
import { getCoordinates } from "../leaflet"
import { addMarker } from "../leaflet"
import map from "../leaflet"
 

export const LoadBuddysMap = async () => {
    getBuddys()
    .then((buddys) => {
        buddys.forEach(buddy => {
            const address = `${buddy.straat} ${buddy.huisnummer}, ${buddy.gemeente}, ${buddy.postcode}, Belgium`
            console.log(address)
            addMarker(buddy,address)
        });
    })
}

LoadBuddysMap()