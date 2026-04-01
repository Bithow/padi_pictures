// script.js - Complete Interactive Features with HTML-based images

document.addEventListener('DOMContentLoaded', function() {
  // Get all portfolio items from HTML
  let allPortfolioItems = [];
  let currentGalleryImages = [];
  let currentIndex = 0;

  // Build portfolio data from DOM elements
  function buildPortfolioData() {
    const items = document.querySelectorAll('.portfolio-item');
    allPortfolioItems = Array.from(items).map((item, idx) => {
      return {
        id: idx,
        category: item.getAttribute('data-category'),
        img: item.getAttribute('data-img'),
        element: item
      };
    });
  }

  // Filter portfolio based on category
  function filterPortfolio(category) {
    const items = document.querySelectorAll('.portfolio-item');
    const noMsg = document.getElementById('noResultsMsg');
    let visibleCount = 0;
    
    items.forEach(item => {
      const itemCategory = item.getAttribute('data-category');
      if (category === 'all' || itemCategory === category) {
        item.style.display = 'block';
        visibleCount++;
      } else {
        item.style.display = 'none';
      }
    });
    
    if (noMsg) {
      noMsg.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  // Handle portfolio item click
  function portfolioClickHandler(e) {
    const portfolioItem = e.currentTarget;
    const category = portfolioItem.getAttribute('data-category');
    const clickedImg = portfolioItem.querySelector('.portfolio-img-wrapper img').getAttribute('src');
    
    // Get all images of the same category from HTML
    const allItems = document.querySelectorAll('.portfolio-item');
    currentGalleryImages = [];
    
    allItems.forEach(item => {
      if (item.getAttribute('data-category') === category && item.style.display !== 'none') {
        const imgSrc = item.querySelector('.portfolio-img-wrapper img').getAttribute('src');
        if (imgSrc && !imgSrc.includes('placeholder')) {
          currentGalleryImages.push(imgSrc);
        }
      }
    });
    
    // If no images found, use the clicked image
    if (currentGalleryImages.length === 0 && clickedImg) {
      currentGalleryImages = [clickedImg];
    }
    
    currentIndex = currentGalleryImages.findIndex(img => img === clickedImg);
    if (currentIndex === -1) currentIndex = 0;
    openLightbox();
  }

  // Attach click events to portfolio items
  function attachPortfolioClickEvents() {
    document.querySelectorAll('.portfolio-item').forEach(el => {
      el.removeEventListener('click', portfolioClickHandler);
      el.addEventListener('click', portfolioClickHandler);
    });
  }

  // Open lightbox
  function openLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const categoryLabel = document.getElementById('lightboxCategory');
    
    if (currentGalleryImages.length > 0) {
      lightboxImg.src = currentGalleryImages[currentIndex];
      const categoryName = getCategoryNameFromCurrent();
      categoryLabel.innerText = `${categoryName} • ${currentIndex + 1} / ${currentGalleryImages.length}`;
      lightbox.style.display = 'flex';
      document.addEventListener('keydown', keyHandler);
    }
  }

  // Get category name
  function getCategoryNameFromCurrent() {
    const currentSrc = currentGalleryImages[currentIndex];
    let category = 'Gallery';
    
    // Find which category this image belongs to
    document.querySelectorAll('.portfolio-item').forEach(item => {
      const imgSrc = item.querySelector('.portfolio-img-wrapper img').getAttribute('src');
      if (imgSrc === currentSrc) {
        const cat = item.getAttribute('data-category');
        if (cat === 'weddings') category = '💍 Weddings Gallery';
        else if (cat === 'events') category = '🎉 Events Gallery';
        else if (cat === 'portraits') category = '📷 Portraits Gallery';
        else if (cat === 'birthdays') category = '🎂 Birthdays Gallery';
      }
    });
    return category;
  }

  // Navigate through gallery
  function navigate(direction) {
    if (currentGalleryImages.length === 0) return;
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = currentGalleryImages.length - 1;
    if (currentIndex >= currentGalleryImages.length) currentIndex = 0;
    
    const lightboxImg = document.getElementById('lightboxImg');
    const categoryLabel = document.getElementById('lightboxCategory');
    lightboxImg.src = currentGalleryImages[currentIndex];
    const categoryName = getCategoryNameFromCurrent();
    categoryLabel.innerText = `${categoryName} • ${currentIndex + 1} / ${currentGalleryImages.length}`;
  }

  // Keyboard navigation
  function keyHandler(e) {
    if (document.getElementById('lightbox').style.display !== 'flex') return;
    if (e.key === 'ArrowRight') navigate(1);
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'Escape') closeLightbox();
  }

  // Close lightbox
  function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
    document.removeEventListener('keydown', keyHandler);
  }

  // Filter button logic
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filterPortfolio(this.getAttribute('data-filter'));
      });
    });
  }

  // Lightbox controls
  const closeBtn = document.querySelector('.close-lightbox');
  const lightbox = document.getElementById('lightbox');
  const prevBtn = document.getElementById('prevImage');
  const nextBtn = document.getElementById('nextImage');
  
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (prevBtn) prevBtn.addEventListener('click', () => navigate(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => navigate(1));

  // Fade-in on scroll
  function observeFadeElements() {
    const fadeElements = document.querySelectorAll('.portfolio-item, .about-wrapper, .services-grid, .testimonial-grid, .contact-booking-row, .service-card, .testimonial-card, .about-img, .contact-info, .booking-form');
    fadeElements.forEach(el => {
      if (!el.classList.contains('fade-up')) {
        el.classList.add('fade-up');
      }
    });
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
  }

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === "#" || targetId === "") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const navLinks = document.getElementById('navLinks');
        if (navLinks && navLinks.classList.contains('show')) navLinks.classList.remove('show');
      }
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('show');
    });
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target) && navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
      }
    });
  }

  // Form submission
  const bookingForm = document.getElementById('demoBookingForm');
  const feedbackSpan = document.getElementById('formFeedback');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      if (!name) {
        if (feedbackSpan) feedbackSpan.innerText = "Please enter your name.";
        return;
      }
      if (feedbackSpan) {
        feedbackSpan.innerHTML = `✨ Thanks ${name}, your demo booking request was sent! (Demo mode) We'll contact you via WhatsApp.`;
      }
      bookingForm.reset();
      setTimeout(() => {
        if (feedbackSpan) feedbackSpan.innerHTML = "";
      }, 4000);
    });
  }

  // Parallax effect
  window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
      const scrolled = window.scrollY;
      hero.style.backgroundPositionY = `${30 + scrolled * 0.08}%`;
    }
  });

  // Initialize
  buildPortfolioData();
  attachPortfolioClickEvents();
  observeFadeElements();
  
  console.log("Photography demo loaded — Add your images to the 'images' folder with the structure shown in the HTML");
});