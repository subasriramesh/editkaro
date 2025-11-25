// Enhanced script: tilt effect, staggered reveal, filter animations, improved lightbox controls
document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('.card'));
  const lightbox = document.getElementById('lightbox');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightbox = document.getElementById('closeLightbox');

  // Initialize: staggered reveal
  cards.forEach((c, i) => {
    c.setAttribute('data-visible','false');
    setTimeout(() => {
      c.classList.add('fade-in-up');
      c.setAttribute('data-visible','true');
    }, 80 * i);
  });

  // Filtering with smooth transitions
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelector('.filter-btn.active')?.classList.remove('active');
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      // animate out then filter
      cards.forEach((c, idx) => {
        const category = c.dataset.category;
        if(filter === 'all' || category === filter){
          // show with small delay for smoothness
          setTimeout(()=>{ c.style.display = ''; c.setAttribute('data-visible','true'); }, idx * 30);
        } else {
          c.setAttribute('data-visible','false');
          setTimeout(()=>{ c.style.display = 'none'; }, 220);
        }
      });
    });
  });

  // Card tilt effect
  cards.forEach(card => {
    const media = card.querySelector('.media');
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx) / (rect.width/2);
      const dy = (e.clientY - cy) / (rect.height/2);
      const rx = dy * 6; // tilt x
      const ry = dx * -8; // tilt y
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });

    // Hover video preview (muted)
    const video = media.querySelector('video');
    const playBtn = media.querySelector('.play-btn');
    playBtn.classList.add('pulse');

    media.addEventListener('mouseenter', () => {
      try{ video.currentTime = 0; video.play(); }catch(e){}
    });
    media.addEventListener('mouseleave', () => {
      try{ video.pause(); video.currentTime = 0; }catch(e){}
    });

    // click to open lightbox
    playBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      openLightbox(card);
    });
    media.addEventListener('click', () => openLightbox(card));
  });

  function openLightbox(card){
    const src = card.querySelector('video source').getAttribute('src');
    const title = card.querySelector('.card-body h3').innerText;
    // build source cleanly
    lightboxVideo.pause();
    lightboxVideo.innerHTML = '';
    const s = document.createElement('source');
    s.src = src;
    s.type = 'video/mp4';
    lightboxVideo.appendChild(s);
    lightboxCaption.textContent = title;
    lightbox.setAttribute('aria-hidden','false');
    lightboxVideo.load();
    lightboxVideo.play().catch(()=>{});
    // trap focus
    closeLightbox.focus();
  }

  closeLightbox.addEventListener('click', closeLB);
  lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) closeLB();
  });

  function closeLB(){
    lightbox.setAttribute('aria-hidden','true');
    try{ lightboxVideo.pause(); lightboxVideo.currentTime = 0; }catch(e){}
    lightboxVideo.innerHTML = '';
  }

  // keyboard support
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && lightbox.getAttribute('aria-hidden') === 'false') closeLB();
  });
});
