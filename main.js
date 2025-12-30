const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    navToggle.classList.toggle("active");
  });

  nav.querySelectorAll("a").forEach((link, index) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      navToggle.classList.remove("active");
    });
    
    // Adiciona delay escalonado na animação dos links
    link.style.animationDelay = `${index * 0.1}s`;
  });
}

// Smooth scroll for in-page links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Efeito de highlight no scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
    }
  });
}, observerOptions);

// Aguardar DOM carregar completamente
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".section");
  
  sections.forEach((section, index) => {
    // Primeira seção já aparece visível
    if (index === 0) {
      section.classList.add("fade-in");
    }
    observer.observe(section);
  });

  // Toggle para detalhes dos tratamentos no mobile
  const treatmentToggles = document.querySelectorAll(".treatment-toggle");
  
  treatmentToggles.forEach(toggle => {
    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      const card = toggle.closest(".treatment-card");
      const details = card.querySelector(".treatment-details");
      
      // Toggle active class
      card.classList.toggle("details-open");
      
      // Atualizar texto e ícone do botão
      if (card.classList.contains("details-open")) {
        toggle.innerHTML = "Ocultar detalhes ▲";
      } else {
        toggle.innerHTML = "Ver detalhes ▼";
      }
    });
  });

  // FAQ Accordion
  const faqQuestions = document.querySelectorAll(".faq-question");
  
  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
      const faqItem = question.closest(".faq-item");
      const isActive = faqItem.classList.contains("active");
      
      // Fechar todos os outros itens
      document.querySelectorAll(".faq-item").forEach(item => {
        if (item !== faqItem) {
          item.classList.remove("active");
          item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        }
      });
      
      // Toggle do item atual
      if (isActive) {
        faqItem.classList.remove("active");
        question.setAttribute("aria-expanded", "false");
      } else {
        faqItem.classList.add("active");
        question.setAttribute("aria-expanded", "true");
      }
    });
  });
});
