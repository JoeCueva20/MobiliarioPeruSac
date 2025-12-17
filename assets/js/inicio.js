// ****************************************************************************************************/
// ********************************************Boton Navbar********************************************/
// ****************************************************************************************************/
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".brutalist-btn");

  buttons.forEach(button => {
    button.addEventListener("mousemove", e => {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const moveX = (x / rect.width - 0.3) * 10;
      const moveY = (y / rect.height - 0.3) * 20;

      button.style.transform = `translate(${moveX / 3}px, ${moveY / 3}px)`;
    });

    button.addEventListener("mouseleave", () => {
    button.style.transform = "translate(0, 0)";
    });
  });
});

// ****************************************************************************************************/
// ********************************************Boton hamburguesa********************************************/
// ****************************************************************************************************/

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});


// ****************************************************************************************************/
// *************************************Activamos el carrusel******************************************/
// ****************************************************************************************************/

document.addEventListener('DOMContentLoaded', function() {
window.addEventListener('load', function() {
    
    const slides = document.querySelectorAll('.container_section_list_carrusel_pictures');
    const indicators = document.querySelectorAll('.indicators');
    let currentSlide = 0;
    let autoPlayInterval = null;

    function init() {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));
        slides[0].classList.add('active');
        indicators[0].classList.add('active');
    }

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            clearInterval(autoPlayInterval);
            currentSlide = index;
            showSlide(currentSlide);
            autoPlayInterval = setInterval(nextSlide, 7000);
        });
    });

    init();
    autoPlayInterval = setInterval(nextSlide, 7000);
});
})



// ****************************************************************************************************/
// ***************************************Activamos el scroll******************************************/
// ****************************************************************************************************/


const scrollContainer = document.querySelector('.container_section_wrapper_general');

let isDown = false;
let startX;
let scrollLeft;

scrollContainer.addEventListener('mousedown', (e) => {
    isDown = true;
    scrollContainer.classList.add('active');
    e.preventDefault(); 
    
    startX = e.pageX - scrollContainer.offsetLeft;
    scrollLeft = scrollContainer.scrollLeft;
});

scrollContainer.addEventListener('mouseleave', () => {
    isDown = false;
    scrollContainer.classList.remove('active');
});

scrollContainer.addEventListener('mouseup', () => {
    isDown = false;
    scrollContainer.classList.remove('active');
});

scrollContainer.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollContainer.offsetLeft;
    const walk = (x - startX) * 2.5;
    scrollContainer.scrollLeft = scrollLeft - walk;
});

// ****************************************************************************************************/
// **********************************Activamos la entrada a seccion************************************/
// ****************************************************************************************************/


const sectionStart = document.querySelector('.container_section_start_general');
const sectionContent = document.querySelector('.container_section_start_subgeneral');

const observerStart = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sectionContent.classList.add('visible');
        observerStart.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

if (sectionStart) observerStart.observe(sectionStart);


// ****************************************************************************************************/
// ********************************** ctivamos el carrito del form ************************************/
// ****************************************************************************************************/
 const form = document.getElementById("contactForm");
  const submitButton = document.getElementById("submitButton");
  const buttonText = submitButton.querySelector(".button-text");
  const successText = submitButton.querySelector(".success-text");

  submitButton.addEventListener("click", () => {
    const name = form.querySelector("#name").value.trim();
    const company = form.querySelector("#company").value.trim();
    const email = form.querySelector("#email").value.trim();
    const phone = form.querySelector("#phone").value.trim();
    const subject = form.querySelector("#subject").value.trim();
    const message = form.querySelector("#message").value.trim();

    if (!name || !company || !email || !phone || !subject || !message) {
      submitButton.classList.add("shake");
      setTimeout(() => submitButton.classList.remove("shake"), 500);
      return;
    }

    if (submitButton.classList.contains("loading") || submitButton.classList.contains("success")) return;

    buttonText.style.opacity = "0";
    submitButton.classList.add("loading");

    setTimeout(() => {
      submitButton.classList.remove("loading");
      submitButton.classList.add("success");
    }, 1800);

    setTimeout(() => {
      submitButton.classList.remove("success");
      buttonText.style.opacity = "1";
      form.reset();
    }, 3800);
  });

// ****************************************************************************************************/
// ************************************* Activamos boton Flotante *************************************/
// ****************************************************************************************************/

const whatsappBtn = document.getElementById("whatsapp-btn");
const whatsappPopup = document.getElementById("whatsapp-popup");

whatsappBtn.addEventListener("click", () => {
  whatsappPopup.classList.toggle("active");
});


// ****************************************************************************************************/
// ************************************* Activamos fondo flotante *************************************/
// ****************************************************************************************************/

let currentSlidesTwo = 0;

function openProject(id) {
  const modal = document.getElementById('modal-' + id);
  modal.style.display = 'flex';

  currentSlidesTwo = 0;
  showSlide(currentSlidesTwo, id);

  document.onkeydown = function(e) {
    if (e.key === 'Escape') closeProject(id);
    if (e.key === 'ArrowLeft') changeSlide(-1, id);
    if (e.key === 'ArrowRight') changeSlide(1, id);
  };

  window.onclick = function(e) {
    if (e.target === modal) closeProject(id);
  };
}

function closeProject(id) {
  const modal = document.getElementById('modal-' + id);
  modal.style.display = 'none';
  document.onkeydown = null;
  window.onclick = null;
}

function changeSlide(direction, id) {
  const slides = document.querySelectorAll(`#modal-${id} .slide`);
  slides[currentSlidesTwo].classList.remove('active');
  currentSlidesTwo = (currentSlidesTwo + direction + slides.length) % slides.length;
  slides[currentSlidesTwo].classList.add('active');
}

function showSlide(index, id) {
  const slides = document.querySelectorAll(`#modal-${id} .slide`);
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
}

// ****************************************************************************************************/
// ************************************* Evento de click brochure *************************************/
// ****************************************************************************************************/

function comingSoon(e) {
  e.preventDefault();
  alert("Proximamente disponible para descargar.");
}

// ****************************************************************************************************/
// ************************************* Muestra de TextoFooter ***************************************/
// ****************************************************************************************************/

document.addEventListener("DOMContentLoaded", () => {
  const titles = document.querySelectorAll(".animate-title");

  titles.forEach(title => {
    const text = title.getAttribute("data-animate");
    title.textContent = "";
    text.split("").forEach((letter, index) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.style.animationDelay = `${index * 0.05}s`;
      title.appendChild(span);
    });
    title.classList.add("bounce-in");
  });
});





