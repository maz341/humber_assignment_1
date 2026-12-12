/* SEARCH PROJECTS */

const search = document.getElementById('search');

const projects = document.querySelectorAll('.project-card');

const noResults = document.getElementById('noResults');

search.addEventListener('input', function () {
  let searchText = search.value.toLowerCase();

  let found = 0;

  projects.forEach(function (project) {
    let projectName = project.textContent.toLowerCase();

    if (projectName.includes(searchText)) {
      project.style.display = 'block';

      found++;
    } else {
      project.style.display = 'none';
    }
  });

  if (found === 0) {
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
  }
});

/* CONTACT FORM */

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  document.getElementById('formMessage').textContent =
    'Thank you! Your message has been received.';

  contactForm.reset();
});
