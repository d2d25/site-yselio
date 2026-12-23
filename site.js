// Filtres de la liste des projets
const boutons = document.querySelectorAll('.filtres button');
const projets = document.querySelectorAll('.blocs li');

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

// Easter egg : d'où viennent les couleurs
const MOT = 'yselio';
const dialogue = document.getElementById('empreinte');

async function empreinte(mot) {
  const octets = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(mot));
  return [...new Uint8Array(octets)].map((o) => o.toString(16).padStart(2, '0')).join('');
}

async function ouvrir() {
  if (!dialogue || dialogue.open) return;
  dialogue.showModal();
  let h;
  try {
    h = await empreinte(MOT);
  } catch (e) {
    h = '18808f2d75a9bc99c2e7a071ec835cd37a63d171dfaaf3a6ea80fdf0b9356c27';
  }
  const tranches = [0, 6, 12, 18, 24].map((i) => h.slice(i, i + 6));
  document.getElementById('hash').innerHTML =
    tranches.map((t) => `<span style="background:#${t}">${t}</span>`).join('') + h.slice(30);
  document.getElementById('nuances').innerHTML =
    tranches.map((t, i) => `<div><i style="background:#${t}"></i><b>#${t}</b>caractères ${i * 6 + 1}–${i * 6 + 6}</div>`).join('');
}

document.querySelector('.palette')?.addEventListener('click', ouvrir);

// Taper « yselio » n'importe où sur la page ouvre aussi le panneau
let frappe = '';
document.addEventListener('keydown', (e) => {
  if (e.key.length !== 1 || e.target.closest('input, textarea')) return;
  frappe = (frappe + e.key.toLowerCase()).slice(-MOT.length);
  if (frappe === MOT) ouvrir();
});

console.log(
  '%c yselio %c sha256("yselio") = 18808f 2d75a9 bc99c2 e7a071 ec835c …\nLes couleurs du site sortent de là. Tape « yselio » sur la page pour en savoir plus.',
  'background:#18808f;color:#fff;font-weight:bold;padding:2px 6px',
  'color:#ec835c'
);
