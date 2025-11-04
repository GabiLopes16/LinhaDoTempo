// Pequena função para tornar a timeline "dinâmica": calculamos a posição vertical de cada badge/dot para ficarem espaçados corretamente.
  (function positionBadges(){
    const entries = document.querySelectorAll('.entry');
    entries.forEach((entry, i) => {
      // calcula top aproximado com base no offsetTop do card
      const badge = entry.querySelector('.badge');
      const dot = entry.querySelector('.dot');
      // badge top: alinhamos com o topo da entry mais um pequeno ajuste
      if (badge){
        badge.style.top = (entry.offsetTop + 6) + 'px';
      }
      if (dot){
        dot.style.top = (entry.offsetTop + 34) + 'px';
      }
    });
  })();

  // Reposiciona ao redimensionar
  window.addEventListener('resize', () => {
    setTimeout(() => { 
      // recalcula
      const entries = document.querySelectorAll('.entry');
      entries.forEach((entry) => {
        const badge = entry.querySelector('.badge');
        const dot = entry.querySelector('.dot');
        if (badge){
          badge.style.top = (entry.offsetTop + 6) + 'px';
        }
        if (dot){
          dot.style.top = (entry.offsetTop + 34) + 'px';
        }
      });
    }, 120);
  });