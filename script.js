// ===================================
// NAVIGATION FUNCTIONALITY
// ===================================

// Mobile menu toggle
const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

mobileMenu.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  // Animate hamburger to X
  const bars = mobileMenu.querySelectorAll(".bar");
  bars[0].style.transform = navLinks.classList.contains("active")
    ? "rotate(-45deg) translate(-5px, 6px)"
    : "none";
  bars[1].style.opacity = navLinks.classList.contains("active") ? "0" : "1";
  bars[2].style.transform = navLinks.classList.contains("active")
    ? "rotate(45deg) translate(-5px, -6px)"
    : "none";
});

// Close mobile menu when clicking a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    const bars = mobileMenu.querySelectorAll(".bar");
    bars[0].style.transform = "none";
    bars[1].style.opacity = "1";
    bars[2].style.transform = "none";
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll("section");
const navLinksAll = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinksAll.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });

  // Add scrolled class to navbar
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===================================
// INTERSECTION OBSERVER ANIMATIONS
// ===================================

const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // Animate skill bars when visible
      if (entry.target.classList.contains("skills")) {
        animateSkillBars();
      }

      // Animate stats when visible
      if (entry.target.classList.contains("about")) {
        animateStats();
      }
    }
  });
}, observerOptions);

// Observe all sections
sections.forEach((section) => {
  observer.observe(section);
});

// ===================================
// SKILL BARS ANIMATION
// ===================================

let skillBarsAnimated = false;

function animateSkillBars() {
  if (skillBarsAnimated) return;

  const skillProgressBars = document.querySelectorAll(".skill-progress");

  skillProgressBars.forEach((bar) => {
    const progress = bar.getAttribute("data-progress");
    setTimeout(() => {
      bar.style.width = progress + "%";
    }, 100);
  });

  skillBarsAnimated = true;
}

// ===================================
// STATS COUNTER ANIMATION
// ===================================

let statsAnimated = false;

function animateStats() {
  if (statsAnimated) return;

  const statNumbers = document.querySelectorAll(".stat-number");

  statNumbers.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-target"));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        stat.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        stat.textContent = target + "+";
      }
    };

    updateCounter();
  });

  statsAnimated = true;
}

// ===================================
// SMOOTH SCROLL ENHANCEMENT
// ===================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      const offsetTop = target.offsetTop - 80; // Account for fixed navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// ===================================
// CONTACT FORM HANDLING
// ===================================

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form data
  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  // Show success message (you would typically send this to a backend)
  showNotification(
    "¡Mensaje enviado con éxito! Me pondré en contacto pronto.",
    "success"
  );

  // Reset form
  contactForm.reset();

  // In a real application, you would send this data to your backend
  console.log("Form submitted:", { name, email, message });
});

// ===================================
// NOTIFICATION SYSTEM
// ===================================

function showNotification(message, type = "success") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Style the notification
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${
          type === "success"
            ? "linear-gradient(135deg, #10b981, #059669)"
            : "linear-gradient(135deg, #ef4444, #dc2626)"
        };
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 350px;
        font-family: 'Inter', sans-serif;
        font-weight: 500;
    `;

  // Add to body
  document.body.appendChild(notification);

  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease-out";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 5000);
}

// Add animation styles
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// PARALLAX EFFECT FOR HERO ORBS
// ===================================

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const orbs = document.querySelectorAll(".gradient-orb");

  orbs.forEach((orb, index) => {
    const speed = 0.5 + index * 0.2;
    orb.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ===================================
// TYPING EFFECT FOR HERO SUBTITLE (Optional Enhancement)
// ===================================

function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.textContent = "";

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }

  type();
}

// Uncomment to enable typing effect
// window.addEventListener('load', () => {
//     const subtitle = document.querySelector('.hero-subtitle');
//     const originalText = subtitle.textContent;
//     typeWriter(subtitle, originalText, 80);
// });

// ===================================
// CURSOR TRAIL EFFECT (Advanced Enhancement)
// ===================================

const cursorTrail = [];
const trailLength = 20;

document.addEventListener("mousemove", (e) => {
  cursorTrail.push({ x: e.clientX, y: e.clientY });

  if (cursorTrail.length > trailLength) {
    cursorTrail.shift();
  }
});

// ===================================
// PERFORMANCE: LAZY LOADING IMAGES
// ===================================

if ("loading" in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach((img) => {
    img.src = img.dataset.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement("script");
  script.src =
    "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
  document.body.appendChild(script);
}

// ===================================
// THEME TOGGLE (Light/Dark) - Optional
// ===================================

// Uncomment to add theme toggle functionality
// const themeToggle = document.createElement('button');
// themeToggle.className = 'theme-toggle';
// themeToggle.innerHTML = '🌙';
// themeToggle.style.cssText = `
//     position: fixed;
//     bottom: 30px;
//     right: 30px;
//     width: 50px;
//     height: 50px;
//     border-radius: 50%;
//     background: linear-gradient(135deg, #3b82f6, #8b5cf6);
//     border: none;
//     cursor: pointer;
//     font-size: 1.5rem;
//     box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
//     z-index: 1000;
//     transition: all 0.3s ease;
// `;

// document.body.appendChild(themeToggle);

// themeToggle.addEventListener('click', () => {
//     document.body.classList.toggle('light-theme');
//     themeToggle.innerHTML = document.body.classList.contains('light-theme') ? '☀️' : '🌙';
// });

// ===================================
// INITIALIZE ON LOAD
// ===================================

window.addEventListener("load", () => {
  // Add loaded class to body for animations
  document.body.classList.add("loaded");

  // Hide loading screen if you have one
  const loader = document.querySelector(".loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
    }, 300);
  }

  console.log("🚀 Portfolio loaded successfully!");
});

// ===================================
// EASTER EGG: KONAMI CODE
// ===================================

let konamiCode = [];
const konamiPattern = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

document.addEventListener("keydown", (e) => {
  konamiCode.push(e.key);
  konamiCode.splice(
    -konamiPattern.length - 1,
    konamiCode.length - konamiPattern.length
  );

  if (konamiCode.join("").includes(konamiPattern.join(""))) {
    activateEasterEgg();
  }
});

function activateEasterEgg() {
  showNotification(
    "🎉 ¡Código Konami activado! ¡Eres un verdadero geek!",
    "success"
  );

  // Apply rainbow effect to page
  document.body.style.animation = "rainbow 5s linear infinite";

  setTimeout(() => {
    document.body.style.animation = "";
  }, 5000);
}

// Add rainbow animation
const rainbowStyle = document.createElement("style");
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);
