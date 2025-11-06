// ===============================
// Typing Animation for Home Section
// ===============================
const typingText = document.getElementById("typing-text");
const roles = ["Front-End Developer...", "Web Designer..."];
let roleIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
  const current = roles[roleIndex];
  if (!deleting) {
    typingText.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeEffect, 1000);
      return;
    }
  } else { 
    typingText.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeEffect, deleting ? 50 : 120);
}
typeEffect();


// ===============================
// Navbar Active Link + Smooth Scroll
// ===============================
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY + 120;
  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      const id = section.getAttribute("id");
      navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) link.classList.add("active");
      });
    }
  });
});

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      const top = target.offsetTop - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});


// ===============================
// Theme Toggle (Dark / Light Mode)
// ===============================
const themeToggle = document.getElementById("theme-toggle");
const icon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  if (document.body.classList.contains("light-mode")) {
    icon.classList.replace("bx-moon", "bx-sun");
  } else {
    icon.classList.replace("bx-sun", "bx-moon");
  }
});


// ===============================
// Progress Bar Animation (Skills)
// ===============================
// Animate progress bars when the section is visible
const progressBars = document.querySelectorAll(".progress-fill");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      progressBars.forEach(bar => {
        const percent = bar.getAttribute("data-percent");
        bar.style.width = percent + "%";
        bar.textContent = percent + "%";
      });
      observer.disconnect();
    }
  });
}, { threshold: 0.3 });

if (progressBars.length > 0) observer.observe(progressBars[0]);



// ===============================
// Scroll Reveal Animation
// ===============================
const revealElements = document.querySelectorAll(
  ".skill-card, .cert-card, .project-card, .contact-box"
);

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.85;
  revealElements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) el.classList.add("show");
  });
});

// Add CSS for reveal animation dynamically
// Fade-in animation for certificates
const certificates = document.querySelectorAll(".certificate");

const certObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.3 });

certificates.forEach(cert => certObserver.observe(cert));

// Add CSS for animation dynamically
const certStyle = document.createElement("style");
certStyle.textContent = `
  .certificate {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
  }
  .certificate.show {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(certStyle);

// ===============================
// Mobile Menu Toggle
// ===============================
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active");
  // toggle icon style
  menuIcon.classList.toggle("bx-x");
});


// ===============================
// EmailJS Contact Form
// ===============================
const contactForm = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm("service_h50gatm", "template_gohq7re", this)
      .then(() => {
        statusMessage.textContent = "✅ Message sent successfully!";
        statusMessage.style.color = "lime";
        contactForm.reset();
      })
      .catch((error) => {
        console.error("Error:", error);
        statusMessage.textContent = "❌ Failed to send message. Please try again.";
        statusMessage.style.color = "red";
      });
  });
}
