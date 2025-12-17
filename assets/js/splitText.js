const titulo = document.getElementById("titulo-mobiliario");
const texto = titulo.textContent.trim();
titulo.textContent = "";

const letterDelayStep = 0.08;
const letterBaseDelay = 1.2; 
const letterAnimDuration = 0.8; 

const logoAnimDuration = 1.5;
const subtitleDelay = 2.2; 
const subtitleDuration = 1.5;

const encogerDuration = 0.3;
const redirectAfterEncoger = encogerDuration * 1000;

[...texto].forEach((letra, i) => {
  const span = document.createElement("span");
  span.textContent = letra;
  const delaySec = i * letterDelayStep + letterBaseDelay;
  span.style.animationDelay = `${delaySec}s`;
  titulo.appendChild(span);
});

const lastLetterIndex = Math.max(0, texto.length - 1);
const lastLetterEnd = lastLetterIndex * letterDelayStep + letterBaseDelay + letterAnimDuration;

const subtitleEnd = subtitleDelay + subtitleDuration;

const maxEndSeconds = Math.max(lastLetterEnd, logoAnimDuration, subtitleEnd);

const bufferMs = 120;
const totalMsBeforeExit = Math.round(maxEndSeconds * 1000) + bufferMs;

setTimeout(() => {
  const container = document.querySelector(".mobiliario-container");
  const body = document.body;

  body.classList.add("fade-out");
  container.classList.add("encoger");

  setTimeout(() => {
    window.location.href = "inicio.html";
  }, redirectAfterEncoger);
}, totalMsBeforeExit);