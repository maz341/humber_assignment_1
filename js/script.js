// My Projects i extracted using AI from github and made it into an array
// My Github Profile github
// https://github.com/maz341

/*
Here now i am immitating i am getting my projects from api
*/

/* GET PROJECTS */

const projectContainer = document.getElementById('projectContainer');

fetch('data/projects.json')
  .then(function (response) {
    return response.json();
  })

  .then(function (projects) {
    projects.forEach(function (project) {
      projectContainer.innerHTML += `

                <div class="project-card">

                    <img src="${project.image}" alt="${project.name}">

                    <h3>${project.name}</h3>

                    <p>${project.description}</p>

                    <p>${project.technology}</p>

                    <a href="${project.link}" target="_blank">
                        View Project
                    </a>

                </div>

            `;
    });
  });

/* SEARCH PROJECTS */

const search = document.getElementById('search');

const result = document.getElementById('result');

const noResults = document.getElementById('noResults');

search.addEventListener('input', function () {
  let searchText = search.value.toLowerCase();

  let cards = document.querySelectorAll('.project-card');
  result.innerHTML = search.value;

  let found = 0;

  cards.forEach(function (card) {
    let projectName = card.textContent.toLowerCase();

    if (projectName.includes(searchText)) {
      card.style.display = 'block';

      found++;
    } else {
      card.style.display = 'none';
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
