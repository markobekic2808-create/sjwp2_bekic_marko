const pitanja = [
  { pitanje: "Koji je glavni grad Hrvatske?", odgovori: ["Split", "Zagreb", "Rijeka"], tocan: 1 },
  { pitanje: "Koliko je 7 × 8?", odgovori: ["56", "54", "64"], tocan: 0 },
  { pitanje: "Koja je najduža rijeka u Hrvatskoj?", odgovori: ["Drava", "Kupa", "Sava"], tocan: 2 },
  { pitanje: "Koji je planet najbliži Suncu?", odgovori: ["Venera", "Merkur", "Mars"], tocan: 1 },
  { pitanje: "Što je HTML?", odgovori: ["Označni jezik", "Operacijski sustav", "Baza podataka"], tocan: 0 }
];

const VRIJEME_ZA_ODGOVOR = 10; // sekunde

const kvizDiv = document.getElementById("kviz");
const rezultatDiv = document.getElementById("rezultat");
const brojPitanja = document.getElementById("brojPitanja");
const vrijeme = document.getElementById("vrijeme");
const naslovPitanja = document.getElementById("pitanje");
const odgovoriDiv = document.getElementById("odgovori");
const poruka = document.getElementById("poruka");
const bodovi = document.getElementById("bodovi");
const novaIgra = document.getElementById("novaIgra");

let trenutno = 0;
let tocniOdgovori = 0;
let preostalo = 0;
let timer;

function prikaziPitanje() {
  const p = pitanja[trenutno];

  brojPitanja.textContent = `Pitanje ${trenutno + 1} / ${pitanja.length}`;
  naslovPitanja.textContent = p.pitanje;
  poruka.textContent = "";
  odgovoriDiv.innerHTML = "";

  p.odgovori.forEach(function (odgovor, indeks) {
    const gumb = document.createElement("button");
    gumb.textContent = odgovor;
    gumb.addEventListener("click", function () {
      provjeriOdgovor(indeks);
    });
    odgovoriDiv.appendChild(gumb);
  });

  preostalo = VRIJEME_ZA_ODGOVOR;
  odbrojavaj();
}

function odbrojavaj() {
  vrijeme.textContent = `Preostalo vrijeme: ${preostalo} s`;

  if (preostalo === 0) {
    provjeriOdgovor(null); // vrijeme isteklo
    return;
  }

  timer = setTimeout(function () {
    preostalo--;
    odbrojavaj();
  }, 1000);
}

function provjeriOdgovor(odabrani) {
  clearTimeout(timer);

  const p = pitanja[trenutno];
  const gumbi = odgovoriDiv.querySelectorAll("button");

  gumbi.forEach(function (gumb) {
    gumb.disabled = true;
  });
  gumbi[p.tocan].classList.add("tocno");

  if (odabrani === p.tocan) {
    tocniOdgovori++;
    poruka.textContent = "Točno!";
  } else if (odabrani === null) {
    poruka.textContent = "Vrijeme je isteklo!";
  } else {
    gumbi[odabrani].classList.add("netocno");
    poruka.textContent = "Netočno!";
  }

  setTimeout(sljedecePitanje, 2000);
}

function sljedecePitanje() {
  trenutno++;

  if (trenutno < pitanja.length) {
    prikaziPitanje();
  } else {
    prikaziRezultat();
  }
}

function prikaziRezultat() {
  kvizDiv.classList.add("skriveno");
  rezultatDiv.classList.remove("skriveno");
  bodovi.textContent = `Točnih odgovora: ${tocniOdgovori} / ${pitanja.length}`;
}

function pokreniIgru() {
  trenutno = 0;
  tocniOdgovori = 0;
  rezultatDiv.classList.add("skriveno");
  kvizDiv.classList.remove("skriveno");
  prikaziPitanje();
}

novaIgra.addEventListener("click", pokreniIgru);
pokreniIgru();