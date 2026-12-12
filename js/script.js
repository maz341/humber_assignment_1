// My Projects i extracted using AI from github and made it into an array
// My Github Profile github
// https://github.com/maz341

/* PROJECT DATA */

const projects = [
  {
    name: 'Farlo',
    description:
      'A booking platform for real-world experiences like dining and activities.',
    image:
      'https://play-lh.googleusercontent.com/bHSTmg_xkGnrnWP9STe58JzLTSyd00YaIcQNN5DnYQErP8dvuwDFpO038ji_atVZgHAjndCIsZAuktMHTXRuUQ=w832-h470-rw',
    technology: 'React Native, TypeScript',
    link: 'https://maazkamal.ca/',
    source: 'Portfolio',
  },

  {
    name: 'Miservo',
    description: 'A mobile document platform with secure in-app subscriptions.',
    image:
      'https://play-lh.googleusercontent.com/NvwcWgxFkIKzKdMivCLt6frEctcKWBIdhRK5TTaFs6mzo8w-s-kbadGTtM_jI77GA9Y10EFOg-UU9Eo6LSSStg=w832-h470-rw',
    technology: 'Flutter, Dart',
    link: 'https://maazkamal.ca/',
    source: 'Portfolio',
  },

  {
    name: 'Spiders Mobility',
    description: 'A transportation application for mobility services.',
    image: 'https://spiders.sa/assets/hero-bg.jpg',
    technology: 'Flutter, Google Cloud',
    link: 'https://maazkamal.ca/',
    source: 'Portfolio',
  },

  {
    name: 'Fake Police Calls',
    description:
      'A parenting application with simulated calls and custom timers.',
    image:
      'https://play-lh.googleusercontent.com/-Qm4cgcm8bkQO0r-UNsHsC5prvctP3ZnD8BgCG3PVY2Xc5F96iSwkaEizAXA9G_5LLOptU6vmaKhyLcwMjFv=w832-h470-rw',
    technology: 'Flutter, Dart',
    link: 'https://maazkamal.ca/',
    source: 'Portfolio',
  },

  {
    name: 'EatEasy',
    description: 'A food ordering application.',
    image:
      'https://raw.githubusercontent.com/maz341/EatEasy/main/assets/logo.png',
    technology: 'Flutter, Dart',
    link: 'https://github.com/maz341/EatEasy',
    source: 'GitHub',
  },

  {
    name: 'Charity Finder',
    description: 'An application to find charities and support organizations.',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=600',
    technology: 'React Native, JavaScript',
    link: 'https://github.com/maz341/CharityFinder',
    source: 'GitHub',
  },

  {
    name: 'Choco',
    description: 'A clone of the Choco application.',
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=600',
    technology: 'Flutter, Dart',
    link: 'https://github.com/maz341/Choco',
    source: 'GitHub',
  },

  {
    name: 'Coffee Shop',
    description: 'A coffee application that displays coffee products.',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600',
    technology: 'React Native, TypeScript',
    link: 'https://github.com/maz341/CoffeeShop',
    source: 'GitHub',
  },

  {
    name: 'Facebook Redesign',
    description: 'A redesign of the Facebook application.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600',
    technology: 'React Native, JavaScript',
    link: 'https://github.com/maz341/FacebookRedesign',
    source: 'GitHub',
  },

  {
    name: 'MiniTasker',
    description: 'An application to organize and manage daily tasks.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600',
    technology: 'React Native, JavaScript',
    link: 'https://github.com/maz341/MiniTasker',
    source: 'GitHub',
  },
];

/* DISPLAY PROJECTS */

const projectContainer = document.getElementById('projectContainer');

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

/* SEARCH PROJECTS */

const search = document.getElementById('search');

const noResults = document.getElementById('noResults');

search.addEventListener('input', function () {
  let searchText = search.value.toLowerCase();

  let cards = document.querySelectorAll('.project-card');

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
