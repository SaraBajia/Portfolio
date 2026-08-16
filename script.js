// language toggle
  const body = document.body;
  const btnFr = document.getElementById('btn-fr');
  const btnEn = document.getElementById('btn-en');
  btnFr.addEventListener('click', () => {
    body.classList.remove('lang-en'); body.classList.add('lang-fr');
    btnFr.classList.add('active'); btnEn.classList.remove('active');
  });
  btnEn.addEventListener('click', () => {
    body.classList.remove('lang-fr'); body.classList.add('lang-en');
    btnEn.classList.add('active'); btnFr.classList.remove('active');
  });

  // barcode generation
  const barcode = document.querySelector('.barcode');
  if(barcode){
    const bars = 46;
    for(let i=0;i<bars;i++){
      const bar = document.createElement('span');
      const w = Math.random() > 0.7 ? 4 : 2;
      const h = 60 + Math.random()*40;
      bar.style.width = w + 'px';
      bar.style.height = h + '%';
      barcode.appendChild(bar);
    }
  }

  // scroll reveal
  //const revealEls = document.querySelectorAll('.reveal');
  //const io = new IntersectionObserver((entries) => {
    //entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  //}, {threshold:0.15});
  //revealEls.forEach(el => io.observe(el));