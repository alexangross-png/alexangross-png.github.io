// Menu latéral (pages années / décennies / championnats)
(function () {
  var sidenav = document.getElementById("Sidenav");
  var openBtn = document.getElementById("openBtn");
  var closeBtn = document.getElementById("closeBtn");
  if (!sidenav || !openBtn || !closeBtn) return;

  openBtn.addEventListener("click", function (e) {
    e.preventDefault();
    sidenav.classList.add("active");
  });
  closeBtn.addEventListener("click", function (e) {
    e.preventDefault();
    sidenav.classList.remove("active");
  });
})();
