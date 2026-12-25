console.log("Portfolio JavaScript is working!");

const backToTop = document.getElementById("backToTop");

// Show button when scrolling down
window.onscroll = function () {
  if (document.documentElement.scrollTop > 200) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
};

// Scroll smoothly to the top
backToTop.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const themeToggle = document.getElementById("themeToggle");

// Check saved theme when website opens
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeToggle.innerText = "🌙 Dark Mode";
}

// Change theme when button is clicked
themeToggle.onclick = function () {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
    themeToggle.innerText = "🌙 Dark Mode";
  } else {
    localStorage.setItem("theme", "dark");
    themeToggle.innerText = "☀️ Light Mode";
  }
};

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Check empty fields
  if (name === "" || email === "" || message === "") {
    formStatus.innerText = "Please fill in all fields.";
    return;
  }

  // Check email format
  if (!email.includes("@") || !email.includes(".")) {
    formStatus.innerText = "Please enter a valid email address.";
    return;
  }

  const formData = new FormData(contactForm);

  try {
    const response = await fetch("https://formspree.io/f/xljnajpg", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      formStatus.innerText = "Thank you! Your message has been sent.";
      contactForm.reset();
    } else {
      const result = await response.json();

      console.log("Formspree error:", result);

      formStatus.innerText = result.errors
        ? result.errors.map((error) => error.message).join(", ")
        : "Message could not be sent. Please try again.";
    }
  } catch (error) {
    formStatus.innerText =
      "Network error. Please check your internet connection.";
  }
});
