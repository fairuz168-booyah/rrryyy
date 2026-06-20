document.addEventListener('DOMContentLoaded', function() {
    const pages = document.querySelectorAll('.page');
    let current = 0;
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const counter = document.getElementById('pageCounter');

    function showPage(index) {
        if (index < 0 || index >= pages.length) return;
        pages.forEach((page, i) => {
            page.classList.toggle('active', i === index);
        });
        if (counter) {
            counter.innerText = 'Halaman ' + (index + 1) + ' dari ' + pages.length;
        }
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            if (current > 0) {
                current--;
                showPage(current);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            if (current < pages.length - 1) {
                current++;
                showPage(current);
            }
        });
    }

    const bukaBtn = document.getElementById('bukaKenangan');
    if (bukaBtn) {
        bukaBtn.addEventListener('click', function() {
            current = 1;
            showPage(current);

            audio.play().catch(() => {
                console.log('musik bisa diatur');
            });
        });
    }

    showPage(0);
});

     const audio = new Audio('lagu.mp3');
        audio.loop = true;
        let isPlaying = false;

        const playButton = document.getElementById('play-music');
        playButton.addEventListener('click', () => {
            if (isPlaying) {
                audio.pause();
                playButton.textContent = '🎵';
            } else {
                audio.play();
                playButton.textContent = '⏸️';
            }
            isPlaying = !isPlaying;
        });

        
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');


document.querySelectorAll('.foto-grid img').forEach(img => {
    img.addEventListener('click', function() {
        lightbox.style.display = 'flex';
        lightboxImg.src = this.src;
    });
});

closeLightbox.addEventListener('click', function() {
    lightbox.style.display = 'none';
});


lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        lightbox.style.display = 'none';
    }
});