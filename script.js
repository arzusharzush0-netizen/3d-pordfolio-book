let currentStep = 0;
const totalSteps = 3;

/* MOBILE PAGES */

let mobilePage = 1;
const totalMobilePages = 7;

const mobilePages = [
  ".page-left",

  "#turn-1 .front-page",
  "#turn-1 .back-page",

  "#turn-2 .front-page",
  "#turn-2 .back-page",

  "#turn-3 .front-page",
  "#turn-3 .back-page",
];

/* ========================= */
/* DESKTOP BOOK */
/* ========================= */

function updateDesktopBook() {
  for (let i = 1; i <= totalSteps; i++) {
    const sheet = document.getElementById(`turn-${i}`);

    if (!sheet) continue;

    if (i <= currentStep) {
      sheet.classList.add("flipped");

      /* FLIPPED PAGE */
      sheet.style.zIndex = i;
    } else {
      sheet.classList.remove("flipped");

      /* NORMAL PAGE */
      sheet.style.zIndex = 100 - i;
    }
  }
}

/* ========================= */
/* MOBILE BOOK */
/* ========================= */

function updateMobileBook() {
  mobilePages.forEach((selector, index) => {
    const page = document.querySelector(selector);

    if (!page) return;

    if (index === mobilePage - 1) {
      page.classList.add("active");

      page.style.opacity = "1";
      page.style.pointerEvents = "auto";
      page.style.zIndex = "50";
    } else {
      page.classList.remove("active");

      page.style.opacity = "0";
      page.style.pointerEvents = "none";
      page.style.zIndex = "1";
    }
  });
}

/* ========================= */
/* UPDATE UI */
/* ========================= */

function updateBookUI() {
  const isMobile = window.innerWidth <= 992;

  if (isMobile) {
    updateMobileBook();
  } else {
    updateDesktopBook();
  }
}

/* ========================= */
/* NEXT PAGE */
/* ========================= */

function nextPage() {
  const isMobile = window.innerWidth <= 992;

  if (isMobile) {
    if (mobilePage < totalMobilePages) {
      mobilePage++;

      updateMobileBook();
    }
  } else {
    if (currentStep < totalSteps) {
      currentStep++;

      updateDesktopBook();
    }
  }
}

/* ========================= */
/* PREV PAGE */
/* ========================= */

function prevPage() {
  const isMobile = window.innerWidth <= 992;

  if (isMobile) {
    if (mobilePage > 1) {
      mobilePage--;

      updateMobileBook();
    }
  } else {
    if (currentStep > 0) {
      currentStep--;

      updateDesktopBook();
    }
  }
}

/* ========================= */
/* KEYBOARD */
/* ========================= */

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") {
    nextPage();
  }

  if (e.key === "ArrowLeft") {
    prevPage();
  }
});

/* ========================= */
/* TOUCH SWIPE */
/* ========================= */

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;

  handleSwipe();
});

function handleSwipe() {
  const swipeDistance = touchEndX - touchStartX;

  /* SWIPE LEFT */
  if (swipeDistance < -50) {
    nextPage();
  }

  /* SWIPE RIGHT */
  if (swipeDistance > 50) {
    prevPage();
  }
}

/* ========================= */
/* WHATSAPP FORM */
/* ========================= */

document.addEventListener("DOMContentLoaded", () => {
  currentStep = 0;
  mobilePage = 1;

  updateBookUI();

  const whatsappForm = document.getElementById("whatsapp-form");

  if (whatsappForm) {
    whatsappForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      /* YOUR WHATSAPP NUMBER */
      const phoneNumber = "996501626167";

      const text = `Hello, my name is ${name}

Email: ${email}

Message:
${message}`;

      const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

      window.open(whatsappURL, "_blank");

      whatsappForm.reset();
    });
  }
});

/* ========================= */
/* RESIZE */
/* ========================= */

window.addEventListener("resize", () => {
  updateBookUI();
});
