/* Galerie de photos interactive et accessible */

// Appelée par onmouseover et onfocus : affiche l'image dans la grande zone
function upDate(previewPic) {
  console.log("Événement déclenché : survol ou focus sur l'image");
  console.log("alt = " + previewPic.alt + " | src = " + previewPic.src);

  var zone = document.getElementById("image");
  zone.innerHTML = previewPic.alt;
  zone.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Appelée par onmouseleave et onblur : remet la zone à son état initial
function unDo() {
  console.log("Événement déclenché : la souris ou le focus a quitté l'image");

  var zone = document.getElementById("image");
  zone.style.backgroundImage = "url('')";
  zone.innerHTML = "Survolez une image ci-dessous pour l'afficher ici.";
}

// Appelée par onload : ajoute tabindex à chaque image pour l'accès clavier
function addTabFocus() {
  console.log("Événement onload déclenché : la page est chargée");

  var images = document.querySelectorAll(".preview");

  for (var i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("tabindex ajouté à l'image " + (i + 1));
  }
}
