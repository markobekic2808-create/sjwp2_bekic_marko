for (let i = 0; i < document.querySelectorAll(".drum").length; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", function () {
    let buttonInerHtml = this.textContent;
    console.log(buttonInerHtml);
    makeSound(buttonInerHtml);
    buttonAnimation(buttonInerHtml);
  });
}
/*tipkovnica*/
document.addEventListener("keydown", function (event) {
  /*console.log(event);*/
  makeSound(event.key);
  buttonAnimation(event.key);
});

function makeSound(key) {
  switch (key) {
    case "w":
      let tom1 = new Audio("sounds/tom-1.mp3");
      tom1.play();
      prikaz.textContent = "Pritisnuta tipka: " + key;
      break;

    case "a":
      let tom2 = new Audio("sounds/tom-2.mp3");
      tom2.play();
      prikaz.textContent = "Pritisnuta tipka: " + key;
      break;

    case "s":
      let tom3 = new Audio("sounds/tom-3.mp3");
      tom3.play();
      prikaz.textContent = "Pritisnuta tipka: " + key;
      break;

    case "d":
      let tom4 = new Audio("sounds/tom-4.mp3");
      tom4.play();
      prikaz.textContent = "Pritisnuta tipka: " + key;
      break;
  }
}
