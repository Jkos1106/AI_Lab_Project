function showSection(sectionId) {
  var sections = document.getElementsByTagName("section");

  for (var i = 0; i < sections.length; i++) {
    sections[i].hidden = true;
  }

  if (sectionId === "all") {
    for (var i = 0; i < sections.length; i++) {
      sections[i].hidden = false;
    }
  } else {
    document.getElementById(sectionId).hidden = false;
  }
  document.getElementById("back-to-top").hidden = sectionId !== "all";
}

function backToTop() {
  window.scrollTo(0, 0);
}
