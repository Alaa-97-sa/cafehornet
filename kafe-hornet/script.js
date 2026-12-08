//(JavaScript). När man klickar på knappen kontrolleras fälten. Tomma
//obligatoriska fält får en röd ram och ett rött felmeddelande under sig, t.ex.
//"Fyll i ditt namn". Om allt är ifyllt döljs formuläret och en grön ruta visas:
//"Tack Anna! Vi har tagit emot din bokning för 4 personer den 2026-12-05 kl
//12:00. Du får en bekräftelse på anna@example.com." Namn, antal, datum, tid och
//e-post hämtas från det som fyllts i. Bredvid formuläret på dator (under på
//mobil): en ruta "Bra att veta" med tre punkter.

const form = document.querySelector("#booking-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const guestInput = document.querySelector("#guests");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const guestError = document.querySelector("#guests-error");
const confirmation = document.querySelector("#confirmation");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let allOk = true;

    //Name
    if (nameInput.value.trim() === "") {
      nameError.classList.remove("hidden");
      allOk = false;
    } else {
      nameError.classList.add("hidden");
    }

    //Email
    if (emailInput.value.includes("@")) {
      emailError.classList.add("hidden");
    } else {
      emailError.classList.remove("hidden");
      allOk = false;
    }

    //Guests
    const guests = Number(guestInput.value);
    if (guests >= 1 && guests <= 8) {
      guestError.classList.add("hidden");
    } else {
      guestError.classList.remove("hidden");
      allOk = false;
    }

    //Confirmation
    if (allOk) {
      confirmation.textContent =
        "Tack " +
        nameInput.value.trim() +
        "! Vi hör av oss till " +
        emailInput.value +
        " inom kort med bekräftelsen till din bokning.";
      confirmation.classList.remove("hidden");
    } else {
      confirmation.classList.add("hidden");
    }
  });
}

//Menyknapp

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});
