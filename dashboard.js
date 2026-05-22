const form = document.getElementById("travelForm");
const resultBox = document.getElementById("resultBox");

const travelersContainer = document.getElementById("travelersContainer");
const minorsContainer = document.getElementById("minorsContainer");
const petsContainer = document.getElementById("petsContainer");

const summaryContent = document.getElementById("summaryContent");

/* =========================
   FUNCIONES GENERALES
========================= */

/* ACORDEÓN */

function setupAccordion(card){

  const header = card.querySelector(".accordion-header");
  const content = card.querySelector(".accordion-content");

  header.addEventListener("click", (e) => {

    if(e.target.classList.contains("delete-btn")) return;

    if(content.style.display === "block"){
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }

  });

}

/* =========================
   REORDENAR NOMBRES
========================= */

function reorderTravelers(){

  const cards =
  travelersContainer.querySelectorAll(".dynamic-card");

  cards.forEach((card, index) => {

    card.querySelector(".accordion-title")
    .textContent = `▼ Acompañante ${index + 1}`;

  });

}

function reorderMinors(){

  const cards =
  minorsContainer.querySelectorAll(".dynamic-card");

  cards.forEach((card, index) => {

    card.querySelector(".accordion-title")
    .textContent = `▼ Menor de Edad ${index + 1}`;

  });

}

function reorderPets(){

  const cards =
  petsContainer.querySelectorAll(".dynamic-card");

  cards.forEach((card, index) => {

    card.querySelector(".accordion-title")
    .textContent = `▼ Mascota ${index + 1}`;

  });

}

/* =========================
   AGREGAR ACOMPAÑANTE
========================= */

document.getElementById("addTraveler")
.addEventListener("click", () => {

  const travelerCount =
  travelersContainer.querySelectorAll(".dynamic-card").length + 1;

  const div = document.createElement("div");

  div.classList.add("dynamic-card");

  div.innerHTML = `

    <div class="accordion-header">

      <span class="accordion-title">
        ▼ Acompañante ${travelerCount}
      </span>

      <button type="button" class="delete-btn">
        Eliminar
      </button>

    </div>

    <div class="accordion-content">

      <div class="grid">

        <div class="input-group">
          <label>Nombre Completo</label>
          <input type="text" class="traveler-name">
        </div>

        <div class="input-group">
          <label>RUN / Pasaporte</label>
          <input type="text" class="traveler-run">
        </div>

        <div class="input-group">
          <label>Fecha de Nacimiento</label>
          <input type="date" class="traveler-birth">
        </div>

        <div class="input-group">
          <label>País de Origen</label>
          <input type="text" class="traveler-country">
        </div>

      </div>

    </div>
  `;

  div.querySelector(".delete-btn")
  .addEventListener("click", () => {

    div.remove();

    reorderTravelers();

  });

  setupAccordion(div);

  travelersContainer.appendChild(div);

});

/* =========================
   AGREGAR MENOR
========================= */

document.getElementById("addMinor")
.addEventListener("click", () => {

  const minorCount =
  minorsContainer.querySelectorAll(".dynamic-card").length + 1;

  const div = document.createElement("div");

  div.classList.add("dynamic-card");

  div.innerHTML = `

    <div class="accordion-header">

      <span class="accordion-title">
        ▼ Menor de Edad ${minorCount}
      </span>

      <button type="button" class="delete-btn">
        Eliminar
      </button>

    </div>

    <div class="accordion-content">

      <div class="grid">

        <div class="input-group">
          <label>Nombre</label>
          <input type="text" class="minor-name">
        </div>

        <div class="input-group">
          <label>RUN / Pasaporte</label>
          <input type="text" class="minor-run">
        </div>

        <div class="input-group">
          <label>Fecha de Nacimiento</label>
          <input type="date" class="minor-birth">
        </div>

        <div class="input-group">
          <label>País de Origen</label>
          <input type="text" class="minor-country">
        </div>

      </div>

    </div>
  `;

  div.querySelector(".delete-btn")
  .addEventListener("click", () => {

    div.remove();

    reorderMinors();

  });

  setupAccordion(div);

  minorsContainer.appendChild(div);

});

/* =========================
   AGREGAR MASCOTA
========================= */

document.getElementById("addPet")
.addEventListener("click", () => {

  const petCount =
  petsContainer.querySelectorAll(".dynamic-card").length + 1;

  const div = document.createElement("div");

  div.classList.add("dynamic-card");

  div.innerHTML = `

    <div class="accordion-header">

      <span class="accordion-title">
        ▼ Mascota ${petCount}
      </span>

      <button type="button" class="delete-btn">
        Eliminar
      </button>

    </div>

    <div class="accordion-content">

      <div class="grid">

        <div class="input-group">
          <label>Tipo Mascota</label>
          <input type="text" class="pet-type">
        </div>

        <div class="input-group">
          <label>Nombre Mascota</label>
          <input type="text" class="pet-name">
        </div>

      </div>

    </div>
  `;

  div.querySelector(".delete-btn")
  .addEventListener("click", () => {

    div.remove();

    reorderPets();

  });

  setupAccordion(div);

  petsContainer.appendChild(div);

});

/* =========================
   GENERAR RESUMEN + QR
========================= */

form.addEventListener("submit", function(e){

  e.preventDefault();

  resultBox.style.display = "block";

  let summaryHTML = "";

  /* VIAJERO PRINCIPAL */

  const mainName =
  document.getElementById("mainName").value;

  const mainRun =
  document.getElementById("mainRun").value;

  const mainBirth =
  document.getElementById("mainBirth").value;

  const mainCountry =
  document.getElementById("mainCountry").value;

  const mainPlate =
  document.getElementById("mainPlate").value;

  summaryHTML += `

  <div class="summary-block">

    <h3>Viajero Principal</h3>

    <p><strong>Nombre:</strong> ${mainName}</p>

    <p><strong>RUN:</strong> ${mainRun}</p>

    <p><strong>Fecha Nacimiento:</strong> ${mainBirth}</p>

    <p><strong>País:</strong> ${mainCountry}</p>

    <p><strong>Patente:</strong> ${mainPlate}</p>

  </div>
  `;

  /* ACOMPAÑANTES */

  const travelerCards =
  travelersContainer.querySelectorAll(".dynamic-card");

  travelerCards.forEach((card, index) => {

    const name =
    card.querySelector(".traveler-name").value;

    const run =
    card.querySelector(".traveler-run").value;

    const birth =
    card.querySelector(".traveler-birth").value;

    const country =
    card.querySelector(".traveler-country").value;

    summaryHTML += `

    <div class="summary-block">

      <h3>Acompañante ${index + 1}</h3>

      <p><strong>Nombre:</strong> ${name}</p>

      <p><strong>RUN:</strong> ${run}</p>

      <p><strong>Fecha Nacimiento:</strong> ${birth}</p>

      <p><strong>País:</strong> ${country}</p>

    </div>
    `;
  });

  /* MENORES */

  const minorCards =
  minorsContainer.querySelectorAll(".dynamic-card");

  minorCards.forEach((card, index) => {

    const name =
    card.querySelector(".minor-name").value;

    const run =
    card.querySelector(".minor-run").value;

    const birth =
    card.querySelector(".minor-birth").value;

    const country =
    card.querySelector(".minor-country").value;

    summaryHTML += `

    <div class="summary-block">

      <h3>Menor ${index + 1}</h3>

      <p><strong>Nombre:</strong> ${name}</p>

      <p><strong>RUN:</strong> ${run}</p>

      <p><strong>Fecha Nacimiento:</strong> ${birth}</p>

      <p><strong>País:</strong> ${country}</p>

    </div>
    `;
  });

  /* MASCOTAS */

  const petCards =
  petsContainer.querySelectorAll(".dynamic-card");

  petCards.forEach((card, index) => {

    const type =
    card.querySelector(".pet-type").value;

    const name =
    card.querySelector(".pet-name").value;

    summaryHTML += `

    <div class="summary-block">

      <h3>Mascota ${index + 1}</h3>

      <p><strong>Tipo:</strong> ${type}</p>

      <p><strong>Nombre:</strong> ${name}</p>

    </div>
    `;
  });

  summaryContent.innerHTML = summaryHTML;

  document.getElementById("qrcode").innerHTML = "";

  new QRCode(document.getElementById("qrcode"), {
    text: "DECLARACION-ADUANA-VALIDADA",
    width: 180,
    height: 180
  });

});