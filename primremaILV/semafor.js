const semafor = {
  boja: "crvena",
  trajanje: 30, // sekunde
  ukljucen: false,

  promijeniBoju(novaBoja) {
    if (!this.ukljucen) return;

    const trajanja = { crvena: 30, žuta: 3, zelena: 25 };
    this.boja = novaBoja;
    this.trajanje = trajanja[novaBoja];
    this.prikaziStanje();
  },

  ukljuci() {
    this.ukljucen = true;
    this.prikaziStanje();
  },

  iskljuci() {
    this.ukljucen = false;
    this.prikaziStanje();
  },

  prikaziStanje() {
    const svjetla = { crvena: "crveno", žuta: "zuto", zelena: "zeleno" };

    for (const boja in svjetla) {
      const aktivno = this.ukljucen && this.boja === boja;
      document.getElementById(svjetla[boja]).classList.toggle("aktivno", aktivno);
    }

    document.getElementById("stanje").textContent = this.ukljucen
      ? `Semafor je uključen. Boja: ${this.boja}, trajanje: ${this.trajanje} s`
      : "Semafor je isključen.";
  }
};

document.getElementById("btnUkljuci").addEventListener("click", () => semafor.ukljuci());
document.getElementById("btnIskljuci").addEventListener("click", () => semafor.iskljuci());
document.getElementById("btnCrvena").addEventListener("click", () => semafor.promijeniBoju("crvena"));
document.getElementById("btnZuta").addEventListener("click", () => semafor.promijeniBoju("žuta"));
document.getElementById("btnZelena").addEventListener("click", () => semafor.promijeniBoju("zelena"));

semafor.prikaziStanje();