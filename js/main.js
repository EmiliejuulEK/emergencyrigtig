console.log("JS loaded");

const key = document.querySelector("#Layerkey");
const phone = document.querySelector("#Layerphone");
const lock = document.querySelector("#Layerlock");

// referencer til infografik knapper

const btn_key = document.querySelector("#btn_key");
const btn_phone = document.querySelector("#btn_phone");
const btn_lock = document.querySelector("#btn_lock");

//darkmode//
const html = document.querySelector("html");
const btn = document.querySelector("#theme-btn");

function toggleTheme() {
  // Toggle "dark" på <html> elementet
  html.classList.toggle("dark");
}

btn?.addEventListener("click", toggleTheme);

//eventListeners

btn_key?.addEventListener("click", infoKey);
btn_phone?.addEventListener("click", infoPhone);
btn_lock?.addEventListener("click", infoLock);

key?.addEventListener("click", infoKey);
phone?.addEventListener("click", infoPhone);
lock?.addEventListener("click", infoLock);

function infoKey() {
  console.log("Layerkey");
  document.querySelector(".info-text > h2").textContent = "Ekstra-nøgle";
  document.querySelector(".info-subheadline").textContent = "Har du en ekstra-nøgle?";
  document.querySelector("#efficiency").innerHTML = "Dette er den billigeste løsning, hvis du har en nøgle et sted / hos nogen?";
}

function infoPhone() {
  console.log("Layerphone");
  document.querySelector(".info-text > h2").textContent = "Ring til nogen";
  document.querySelector(".info-subheadline").textContent = "Er der nogen omkring dig som har en ekstra-nøgle? Hvis ja - ring til denne person";
  document.querySelector("#efficiency").innerHTML = "Billig løsning. Husk altid at have en nøgle, som ikke er hjemme hos dig selv.";
}

function infoLock() {
  console.log("Layerlock");
  document.querySelector(".info-text > h2").textContent = "Låsesmed";
  document.querySelector(".info-subheadline").textContent = "Hvis du ikke har andre muligheder, kan du altid ringe til en låsesmed ";
  document.querySelector("#efficiency").innerHTML = "Denne løsning virker altid, men koster også i tid og penge";
}

//

btn_key?.addEventListener("mouseover", highlightKey);
btn_phone?.addEventListener("mouseover", highlightPhone);
btn_lock?.addEventListener("mouseover", highlightLock);

btn_key?.addEventListener("mouseout", de_light);
btn_phone?.addEventListener("mouseout", de_light);
btn_lock?.addEventListener("mouseout", de_light);

// knapper

function highlightKey() {
  btn_key.style.filter = "brightness(1.4)";
}

function highlightPhone() {
  btn_phone.style.filter = "brightness(1.4)";
}

function highlightLock() {
  btn_lock.style.filter = "brightness(1.4)";
}

// svg

function highlightKey() {
  key.style.filter = "brightness(1.4)";
}

function highlightPhone() {
  phone.style.filter = "brightness(1.4)";
}

function highlightLock() {
  lock.style.filter = "brightness(1.4)";
}
