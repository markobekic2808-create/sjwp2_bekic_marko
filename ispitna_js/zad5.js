const crveno = document.getElementById("crveno");
const zuto = document.getElementById("zuto");
const zeleno = document.getElementById("zeleno");

const stanja = ["crveno", "crveno+zuto", "zeleno", "zuto"];

const semafor = {
  trenutnoSvjetlo: null,

  promijeniSvjetlo: function () {
    const indeks = stanja.indexOf(this.trenutnoSvjetlo);
    this.trenutnoSvjetlo = stanja[(indeks + 1) % stanja.length];
    this.prikazi();
  },

  prikazi: function () {
    crveno.classList.toggle(
      "upaljeno",
      this.trenutnoSvjetlo.includes("crveno"),
    );
    zuto.classList.toggle("upaljeno", this.trenutnoSvjetlo.includes("zuto"));
    zeleno.classList.toggle(
      "upaljeno",
      this.trenutnoSvjetlo.includes("zeleno"),
    );
  },
};

let timer = null;

function izvrsiPromjenu() {
  semafor.promijeniSvjetlo();
  timer = setTimeout(izvrsiPromjenu, 2000);
}

document.getElementById("pokreni").addEventListener("click", function () {
 
  if (timer === null) {
    izvrsiPromjenu();
  }
});

document.getElementById("zaustavi").addEventListener("click", function () {
  clearTimeout(timer);
  timer = null;
});
