
    // <!-- Counter Animation Script -->
 


        // Service

// This was built using aat.js: https://github.com/TahaSh/aat

document.addEventListener("DOMContentLoaded", function () {
  const { ScrollObserver, valueAtPercentage } = aat;
  
  const cardsContainer = document.querySelector('.cards');
  const cards = document.querySelectorAll('.card');

  if (cardsContainer && cards.length > 0) {
      cardsContainer.style.setProperty('--cards-count', cards.length);
      cardsContainer.style.setProperty('--card-height', `${cards[0].clientHeight}px`);
  
      Array.from(cards).forEach((card, index) => {
          const offsetTop = 20 + index * 20;
          card.style.paddingTop = `${offsetTop}px`;
  
          if (index === cards.length - 1) return;
  
          const toScale = 1 - (cards.length - 1 - index) * 0.1;
          const nextCard = cards[index + 1];
          const cardInner = card.querySelector('.card__inner');
  
          ScrollObserver.Element(nextCard, {
              offsetTop,
              offsetBottom: window.innerHeight - card.clientHeight
          }).onScroll(({ percentageY }) => {
              cardInner.style.scale = valueAtPercentage({
                  from: 1,
                  to: toScale,
                  percentage: percentageY
              });
              cardInner.style.filter = `brightness(${valueAtPercentage({
                  from: 1,
                  to: 0.6,
                  percentage: percentageY
              })})`;
          });
      });
  }

  // Hover effect
  const icon = document.querySelector(".sumj");
  const textBox = document.querySelector(".sunpo");

  if (icon && textBox) {
      icon.addEventListener("mouseover", () => {
          textBox.style.display = "block";
      });

      icon.addEventListener("mouseout", () => {
          textBox.style.display = "none";
      });
  }

  // Service Section Carousel
  let next = document.querySelector('.next');
  let prev = document.querySelector('.prev');

  if (next && prev) {
      next.addEventListener('click', function(){
          let items = document.querySelectorAll('.desitem');
          document.querySelector('.slidey').appendChild(items[0]);
      });

      prev.addEventListener('click', function(){
          let items = document.querySelectorAll('.desitem');
          document.querySelector('.slidey').prepend(items[items.length - 1]);
      });
  }

  // Navigation redirection
  const navigateBtn = document.getElementById("navigateBtn");
  if (navigateBtn) {
      navigateBtn.addEventListener("click", function() {
          window.location.href = "./contact.html";
      });
  }

  // Scroll to section on navigation click
  function handleNavigation(event, sectionId) {
      event.preventDefault();
      if (window.location.pathname.includes("index.html") || window.location.pathname === "/") {
          scrollToSection(sectionId);
      } else {
          window.location.href = `index.html#${sectionId}`;
      }
  }

  function scrollToSection(sectionId) {
      const section = document.getElementById(sectionId);
      if (section) {
          setTimeout(() => {
              section.scrollIntoView({ behavior: "smooth" });
          }, 500);
      }
  }

  const aboutLink = document.querySelector('a[href="#about"]');
  const chooseLink = document.querySelector('a[href="#choose"]');

  if (aboutLink) {
      aboutLink.addEventListener("click", (e) => handleNavigation(e, "about"));
  }
  if (chooseLink) {
      chooseLink.addEventListener("click", (e) => handleNavigation(e, "choose"));
  }

  const sectionIdFromURL = window.location.hash.replace("#", "");
  if (sectionIdFromURL) {
      scrollToSection(sectionIdFromURL);
  }
});








