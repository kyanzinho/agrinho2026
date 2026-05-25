/* =========================================
DADOS DINÂMICOS
========================================= */

const benefits = [
    {
      icon: "🌿",
      title: "Educação Ambiental",
      text: "Promovemos oficinas e ações educativas em escolas e comunidades."
    },
    {
      icon: "🌱",
      title: "Distribuição de Sementes",
      text: "Entregamos sementes para incentivar hortas urbanas e alimentação saudável."
    },
    {
      icon: "🤝",
      title: "Impacto Social",
      text: "Conectamos pessoas através de iniciativas sustentáveis."
    }
  ];
  
  const impactSlides = [
    {
      title: "Mais de 20 mil sementes distribuídas",
      text: "Transformando espaços urbanos em áreas verdes."
    },
    {
      title: "150 escolas impactadas",
      text: "Educação ambiental aplicada na prática."
    },
    {
      title: "Comunidades fortalecidas",
      text: "Projetos colaborativos em diferentes regiões."
    }
  ];
  
  const galleryItems = [
    {
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop",
      alt: "Plantação verde"
    },
    {
      image:
        "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1200&auto=format&fit=crop",
      alt: "Pessoa plantando muda"
    },
    {
      image:
        "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?q=80&w=1200&auto=format&fit=crop",
      alt: "Horta comunitária"
    }
  ];
  
  const faqItems = [
    {
      question: "Como participar do projeto?",
      answer:
        "Você pode participar através de doações, voluntariado ou ações comunitárias."
    },
    {
      question: "As sementes são gratuitas?",
      answer:
        "Sim. O objetivo é democratizar o acesso ao plantio sustentável."
    },
    {
      question: "O projeto atende escolas?",
      answer:
        "Sim. Desenvolvemos oficinas e atividades educativas."
    }
  ];
  
  /* =========================================
  RENDERIZAÇÃO DOS CARDS
  ========================================= */
  
  const benefitsGrid = document.getElementById("benefits-grid");
  
  benefits.forEach(item => {
    const card = document.createElement("article");
  
    card.classList.add("card");
  
    card.innerHTML = `
      <span class="card-icon">${item.icon}</span>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    `;
  
    benefitsGrid.appendChild(card);
  });
  
  /* =========================================
  RENDERIZAÇÃO DO CARROSSEL
  ========================================= */
  
  const carouselTrack = document.getElementById("carousel-track");
  
  impactSlides.forEach(slide => {
    const slideElement = document.createElement("article");
  
    slideElement.classList.add("slide");
  
    slideElement.innerHTML = `
      <h3>${slide.title}</h3>
      <p>${slide.text}</p>
    `;
  
    carouselTrack.appendChild(slideElement);
  });
  
  let currentSlide = 0;
  
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");
  
  function updateCarousel() {
    carouselTrack.style.transform =
      `translateX(-${currentSlide * 100}%)`;
  }
  
  nextBtn.addEventListener("click", () => {
    currentSlide =
      (currentSlide + 1) % impactSlides.length;
  
    updateCarousel();
  });
  
  prevBtn.addEventListener("click", () => {
    currentSlide =
      (currentSlide - 1 + impactSlides.length) %
      impactSlides.length;
  
    updateCarousel();
  });
  
  /* =========================================
  RENDERIZAÇÃO DA GALERIA
  ========================================= */
  
  const galleryGrid = document.getElementById("gallery-grid");
  
  galleryItems.forEach(item => {
  
    const galleryItem = document.createElement("article");
  
    galleryItem.classList.add("gallery-item");
  
    galleryItem.innerHTML = `
      <img
        src="${item.image}"
        alt="${item.alt}"
        loading="lazy"
      />
    `;
  
    galleryGrid.appendChild(galleryItem);
  
  });
  
  /* =========================================
  RENDERIZAÇÃO DO FAQ / ACORDEÃO
  ========================================= */
  
  const accordionContainer =
    document.getElementById("accordion-container");
  
  faqItems.forEach(item => {
  
    const accordionItem = document.createElement("article");
  
    accordionItem.classList.add("accordion-item");
  
    accordionItem.innerHTML = `
      <button class="accordion-header">
        ${item.question}
      </button>
  
      <div class="accordion-content">
        <p>${item.answer}</p>
      </div>
    `;
  
    accordionContainer.appendChild(accordionItem);
  
  });
  
  const accordionHeaders =
    document.querySelectorAll(".accordion-header");
  
  accordionHeaders.forEach(header => {
  
    header.addEventListener("click", () => {
  
      const item =
        header.parentElement;
  
      item.classList.toggle("active");
  
    });
  
  });
  
  /* =========================================
  ACESSIBILIDADE
  AUMENTO E REDUÇÃO DE FONTE
  ========================================= */
  
  let currentFontSize = 16;
  
  const increaseBtn =
    document.getElementById("increase-font");
  
  const decreaseBtn =
    document.getElementById("decrease-font");
  
  increaseBtn.addEventListener("click", () => {
  
    currentFontSize += 1;
  
    document.documentElement.style.fontSize =
      `${currentFontSize}px`;
  
  });
  
  decreaseBtn.addEventListener("click", () => {
  
    currentFontSize -= 1;
  
    document.documentElement.style.fontSize =
      `${currentFontSize}px`;
  
  });
  
  /* =========================================
  ALTO CONTRASTE
  ========================================= */
  
  const contrastBtn =
    document.getElementById("toggle-contrast");
  
  contrastBtn.addEventListener("click", () => {
  
    document.body.classList.toggle("high-contrast");
  
  });
  
  /* =========================================
  SCROLL REVEAL
  ========================================= */
  
  const reveals = document.querySelectorAll(".reveal");
  
  const revealOnScroll = () => {
  
    reveals.forEach(section => {
  
      const windowHeight = window.innerHeight;
  
      const revealTop =
        section.getBoundingClientRect().top;
  
      if (revealTop < windowHeight - 100) {
  
        section.classList.add("visible");
  
      }
  
    });
  
  };
  
  window.addEventListener("scroll", revealOnScroll);
  
  revealOnScroll();