const learnMoreBtn = document.getElementById("learnMoreBtn");
const form = document.getElementById("enquiryForm");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

learnMoreBtn.addEventListener("click", () => {
  alert("She Can Foundation supports women through education, training, and community support.");
});

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const userData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value
  };

  console.log("Enquiry Details:", userData);
  alert("Enquiry submitted successfully!");
  form.reset();
});