// ==========================================
// 1. YOUR PERSONAL DETAILS (Edit here!)
// ==========================================
let myEmail = "nirmalagovinthan367@gmail.com";
let myPhone = "9363372360";
let bookingLiveUrl = "https://nirmalagovindhan.github.io/HOTEL_STATIC/";
let bookingRepoUrl = "https://github.com/nirmalagovindhan/HOTEL_STATIC";
let resumeUrl = "https://docs.google.com/document/d/1hfiKY-p93LYmDGLzL8mfIA2OTIaTB58ru7rWiy5UjgY/edit?usp=sharing";

// ==========================================
// 2. SET EMAIL, PHONE, RESUME & FOOTER YEAR
// ==========================================
let emailLink = document.getElementById("emailLink");
let phoneLink = document.getElementById("phoneLink");
let heroResumeBtn = document.getElementById("heroResumeBtn");
let contactResumeLink = document.getElementById("contactResumeLink");
let currentYear = document.getElementById("currentYear");

emailLink.textContent = myEmail;
emailLink.href = "mailto:" + myEmail;

phoneLink.textContent = myPhone;
phoneLink.href = "tel:" + myPhone;

heroResumeBtn.href = resumeUrl;
contactResumeLink.href = resumeUrl;

currentYear.textContent = new Date().getFullYear();

// ==========================================
// 3. MOBILE MENU OPEN / CLOSE
// ==========================================
let navToggle = document.getElementById("navToggle");
let navMenu = document.getElementById("navMenu");
let navLinks = document.querySelectorAll(".nav-link");

navToggle.addEventListener("click", function () {
  navMenu.classList.toggle("open");
});

// Close menu when a link is clicked
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    navMenu.classList.remove("open");
  });
}

// ==========================================
// 4. FILTER TECH SKILLS BY CATEGORY
// ==========================================
let filterButtons = document.querySelectorAll(".filter-btn");
let skillCards = document.querySelectorAll(".tech-category-card");

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    let selectedCategory = this.getAttribute("data-filter");

    // Highlight the clicked button
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    this.classList.add("active");

    // Show matching skill cards, fade others
    for (let k = 0; k < skillCards.length; k++) {
      let cardCategory = skillCards[k].getAttribute("data-category");

      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        skillCards[k].classList.remove("is-dimmed");
      } else {
        skillCards[k].classList.add("is-dimmed");
      }
    }
  });
}

// ==========================================
// 5. BOOKING.COM PROJECT BUTTONS
// ==========================================
let bookingLiveBtn = document.getElementById("bookingLiveBtn");
let bookingRepoBtn = document.getElementById("bookingRepoBtn");

if (bookingLiveUrl !== "") {
  bookingLiveBtn.href = bookingLiveUrl;
  bookingLiveBtn.target = "_blank";
} else {
  bookingLiveBtn.addEventListener("click", function (event) {
    event.preventDefault();
    alert("Add your Booking.com website link inside script.js!");
  });
}

if (bookingRepoUrl !== "") {
  bookingRepoBtn.href = bookingRepoUrl;
  bookingRepoBtn.target = "_blank";
} else {
  bookingRepoBtn.addEventListener("click", function (event) {
    event.preventDefault();
    alert("Add your Booking.com GitHub link inside script.js!");
  });
}

// ==========================================
// 6. COPY EMAIL BUTTON
// ==========================================
let copyEmailBtn = document.getElementById("copyEmailBtn");

copyEmailBtn.addEventListener("click", function () {
  navigator.clipboard.writeText(myEmail);
  copyEmailBtn.textContent = "Copied!";

  setTimeout(function () {
    copyEmailBtn.textContent = "Copy";
  }, 2000);
});

// ==========================================
// 7. CONTACT FORM VALIDATION
// ==========================================
let contactForm = document.getElementById("contactForm");
let formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.getElementById("senderName").value.trim();
  let email = document.getElementById("senderEmail").value.trim();
  let subject = document.getElementById("messageSubject").value.trim();
  let message = document.getElementById("messageBody").value.trim();

  if (name === "" || email === "" || subject === "" || message === "") {
    formFeedback.textContent = "Please fill in all fields.";
    formFeedback.className = "form-feedback error";
    return;
  }

  if (!email.includes("@")) {
    formFeedback.textContent = "Please enter a valid email address.";
    formFeedback.className = "form-feedback error";
    return;
  }

  formFeedback.textContent = "Thank you, " + name + "! Your message is ready.";
  formFeedback.className = "form-feedback success";

  // Open user's email app with the message
  window.location.href =
    "mailto:" + myEmail + "?subject=" + subject + "&body=" + message;

  contactForm.reset();
});
