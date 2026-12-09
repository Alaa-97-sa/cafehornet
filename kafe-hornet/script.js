const form = document.querySelector("#booking-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const guestInput = document.querySelector("#guests");
const dateInput = document.querySelector("#date");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const guestError = document.querySelector("#guests-error");
const dateError = document.querySelector("#date-error");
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

    //Date
    const date = dateInput.value;
    if (dateInput.value.trim() === "") {
      dateError.classList.remove("hidden");
      allOk = false;
    } else {
      dateError.classList.add("hidden");
    }

    //Confirmation
    if (allOk) {
      confirmation.textContent =
        "Tack " +
        nameInput.value.trim() +
        " för din bokning! " +
        " Du har bokat bord för " +
        guestInput.value +
        " den " +
        dateInput.value +
        ". Du får en bekräftelse på " +
        emailInput.value +
        " inom kort.";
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
