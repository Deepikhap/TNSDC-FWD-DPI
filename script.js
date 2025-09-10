// Simple contact form validation & response

document.getElementById("contactForm").addEventListener("submit", function (e) {

  e.preventDefault();

  // Grab form values

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  if (name && email && message) {

    document.getElementById("form-status").textContent =

      "Thank you, " + name + "! Your message has been sent.";

    document.getElementById("contactForm").reset();

  } else {

    document.getElementById("form-status").textContent =

      "Please fill out all fields.";

  }

});