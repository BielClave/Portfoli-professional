/* Validació del formulari de contacte (demostratiu: no s'envia res) */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formulari-contacte');
  const resultat = document.getElementById('resultat');
  const comptador = document.getElementById('comptador');

  // Per a cada camp: caràcters que s'eliminen en escriure i funció que retorna l'error (o '')
  const regles = {
    nom: {
      prohibits: /[^A-Za-zÀ-ÖØ-öø-ÿ·'\- ]/g,
      error: v => !v ? 'Escriu el teu nom i cognoms.'
        : v.length < 3 ? 'El nom ha de tenir com a mínim 3 caràcters.'
        : !v.includes(' ') ? 'Escriu també com a mínim un cognom.' : ''
    },
    correu: {
      prohibits: /\s/g,
      error: v => !v ? 'Escriu la teva adreça electrònica.'
        : !/^[\w.%+\-]+@[\w.\-]+\.[A-Za-z]{2,}$/.test(v) ? 'El format ha de ser nom@servidor.domini' : ''
    },
    assumpte: {
      prohibits: /[<>]/g,
      error: v => v.length < 5 ? "L'assumpte ha de tenir com a mínim 5 caràcters." : ''
    },
    missatge: {
      prohibits: /[<>]/g,
      error: v => v.length < 20 ? `El missatge ha de tenir com a mínim 20 caràcters (en falten ${20 - v.length}).` : ''
    }
  };

  // Mostra o amaga l'error d'un camp i retorna si és vàlid
  const valida = camp => {
    const error = regles[camp.id].error(camp.value.trim());
    document.getElementById('error-' + camp.id).textContent = error;
    camp.classList.toggle('es-invalid', !!error);
    camp.classList.toggle('es-valid', !error);
    camp.setAttribute('aria-invalid', !!error);
    return !error;
  };

  for (const id in regles) {
    const camp = form.elements[id];

    // Filtre en temps real: elimina els caràcters no permesos i els espais inicials
    camp.addEventListener('input', () => {
      const net = camp.value.replace(regles[id].prohibits, '').replace(/^\s+/, '').replace(/ {2,}/g, ' ');
      if (net !== camp.value) camp.value = net;
      if (id === 'missatge') comptador.textContent = camp.value.length + '/500';
      if (camp.classList.contains('es-invalid')) valida(camp);
    });

    // Comprova el camp quan l'usuari en surt
    camp.addEventListener('blur', () => camp.value && valida(camp));
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const invalids = Object.keys(regles).map(id => form.elements[id]).filter(c => !valida(c));

    if (invalids.length) {
      resultat.className = 'missatge-resultat ko';
      resultat.textContent = "Revisa els camps marcats en vermell abans d'enviar el formulari.";
      invalids[0].focus();
      return;
    }

    resultat.className = 'missatge-resultat ok';
    resultat.textContent = `Gràcies, ${form.elements.nom.value.trim().split(' ')[0]}! Les dades són correctes, però el formulari és demostratiu i el missatge no s'ha enviat.`;
    form.reset();
    comptador.textContent = '0/500';
    form.querySelectorAll('.es-valid').forEach(c => c.classList.remove('es-valid'));
  });
});
