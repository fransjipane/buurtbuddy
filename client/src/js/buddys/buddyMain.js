import { addBuddyCardDefault } from "../view/buddyList";
import { addBuddyCardAdmin } from "../view/buddyList";
import { getBuddys } from "./buddyService";

const buddyContainer = document.querySelector(".buddy-cards:not(.buddy-cards-admin)");
const buddyContainerAdmin = document.querySelector(".buddy-cards-admin")

getBuddys()
  .then((buddys) =>
    buddys.forEach((buddy) =>
        { if(buddyContainer) {
            addBuddyCardDefault(buddy, buddyContainer)
         }
         else {
            addBuddyCardAdmin(buddy,buddyContainerAdmin)
         }
        })
  )
  .catch((err) => console.error(err));