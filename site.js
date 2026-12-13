// Filtres de la liste des projets
const boutons = document.querySelectorAll('.filtres button');
const projets = document.querySelectorAll('.liste li');

boutons.forEach((bouton) => {
  bouton.addEventListener('click', () => {
    const filtre = bouton.dataset.filtre;
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b === bouton)));
    projets.forEach((p) => {
      p.hidden = filtre !== 'tous' && !p.dataset.type.split(' ').includes(filtre);
    });
  });
});

document.getElementById('annee').textContent = new Date().getFullYear();
