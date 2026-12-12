(function () {
  var main = document.querySelector("main");
  var headings = main.querySelectorAll("h2");
  if (headings.length === 0) return;
  var nav = document.createElement("nav");
  var title = document.createElement("strong");
  title.textContent = "Contents";
  nav.appendChild(title);
  headings.forEach(function (heading, index) {
    var id = "section-" + (index + 1);
    heading.id = id;
    var link = document.createElement("a");
    link.href = "#" + id;
    link.textContent = heading.textContent;
    nav.appendChild(link);
  });
  var intro = main.querySelectorAll("p")[1];
  intro.insertAdjacentElement("afterend", nav);
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
