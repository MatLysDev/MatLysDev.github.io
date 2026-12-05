
const aboutLink = document.querySelector('.sidebar a[href="#about"]'); // link to about text on sidebar
const projectsLink = document.querySelector('.sidebar a[href="#projects"]'); // link to project text on sidebar
const projectsSection = document.getElementById("projects"); // location of the project section so we know when we cross it

function updateCurrentSection() {
  const groundPosition = projectsSection.getBoundingClientRect().top; 
  const switchPoint = window.innerHeight / 4; // divide by 4 to give it point 3 quaters down

  if (groundPosition <= switchPoint) { // if we cross the point 
    aboutLink.removeAttribute("aria-current"); // moves the point
    projectsLink.setAttribute("aria-current", "location");
  } else {
    projectsLink.removeAttribute("aria-current");
    aboutLink.setAttribute("aria-current", "location");
  }
}

// subscribe updateCurrentSection() tp events such as resizing window or scroll
window.addEventListener("scroll", updateCurrentSection);
window.addEventListener("resize", updateCurrentSection);
updateCurrentSection();