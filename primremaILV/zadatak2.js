const pokreni = document.getElementById("pokreni");
const pravokutnik = document.getElementById("pravokutnik");
const poruka = document.getElementById("poruka");

let timeout = null;
let pocetak = 0;
let igraUTijeku = false;
let bojaPromijenjena = false;

pokreni.addEventListener("click", function () {
  // spriječi istodobno pokretanje više testova
  if (igraUTijeku) return;

  igraUTijeku = true;
  bojaPromijenjena = false;
  pokreni.disabled = true;
  poruka.textContent = "";
  pravokutnik.classList.remove("zeleno");
  pravokutnik.textContent = "Čekaj...";

  // nasumično čekanje 2-5 sekundi
  const cekanje = 2000 + Math.random() * 3000;
  timeout = setTimeout(function () {
    pravokutnik.classList.add("zeleno");
    pravokutnik.textContent = "KLIKNI!";
    pocetak = Date.now();
    bojaPromijenjena = true;
  }, cekanje);
});

pravokutnik.addEventListener("click", function () {
  if (!igraUTijeku) return;

  if (!bojaPromijenjena) {
    // klik prije promjene boje
    clearTimeout(timeout);
    poruka.textContent = "Prerano!";
  } else {
    // mjerenje vremena reakcije
    const vrijeme = Date.now() - pocetak;
    poruka.textContent = "Vrijeme reakcije: " + vrijeme + " ms";
  }

  // omogući ponovno pokretanje
  igraUTijeku = false;
  pokreni.disabled = false;
  pravokutnik.classList.remove("zeleno");
  pravokutnik.textContent = "Ponovno?";
});
