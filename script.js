const mainSections = getSections("[data-section-link]");    // [data-section-link] finds elements marked with that HTML attribute.
const projectSections = getSections(".project-list a");    // .project-list a finds every link inside the project list.

function getSections(selector) {
  const sections = [];
  // 'link' holds a reference to the <a> element we're visiting.
  for (const link of document.querySelectorAll(selector)) {
    // For <a href="#example-1">, link.hash gives us the string "#example-1".
    // querySelector uses that string to find the article with id="example-1".
    const section = document.querySelector(link.hash);
    sections.push({ link, section });
  }

  return sections;
}

// Receives one list of pairs and a distance in pixels from the top of the window.
function highlightCurrent(sections, switchPoint) {
  let currentLink = null;
   

  // Pull the clickable link and its destination out of each pair.
  for (const { link, section } of sections) {
    const box = section.getBoundingClientRect();  // Measure the section rectangle as it appears in the window right now.

    if (box.top <= switchPoint) {
      currentLink = link;
    }
  }

  for (const { link } of sections) {
    if (link === currentLink) {
       // Give the winning link aria-current="location"
      link.setAttribute("aria-current", "location");
       // Clear the highlight from every other link in this group.
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function updateCurrentSection() {
  const switchPoint = window.innerHeight / 4;

  highlightCurrent(mainSections, switchPoint);
  highlightCurrent(projectSections, switchPoint);
}

// subscribe updateCurrentSection() tp events such as resizing window or scroll
window.addEventListener("scroll", updateCurrentSection);
window.addEventListener("resize", updateCurrentSection);
updateCurrentSection();