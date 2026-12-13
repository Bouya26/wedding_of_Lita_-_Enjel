document.addEventListener('DOMContentLoaded', () => {
    // --- LOGIKA BUKA UNDANGAN (COVER) ---
    const cover = document.getElementById('cover');
    const mainContent = document.getElementById('main-content');
    const btnOpen = document.getElementById('btnOpen');
    const video = document.getElementById('weddingVideo');

    if (btnOpen) {
        btnOpen.addEventListener('click', () => {
            cover.classList.add('slide-up');
            mainContent.classList.remove('main-content-hidden');

            // Memutar video otomatis setelah undangan dibuka
            video.muted = false;
            video.play().catch(() => {
                // Jika browser memblokir suara, putar dalam keadaan mute
                video.muted = true;
                video.play();
            });

            // Scroll ke atas setelah cover terbuka
            window.scrollTo(0, 0);
        });
    }

    // --- LOGIKA HITUNG MUNDUR ---
    // Tanggal: 22 Desember 2026, Jam 19:00 (7 Malam)
    const weddingDate = new Date("2026-12-22T19:00:00").getTime();
    const countdownTimer = setInterval(() => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            clearInterval(countdownTimer);
            const countdownEl = document.getElementById("countdown");
            if (countdownEl) {
                countdownEl.innerHTML = "<h3 style='color:#d4af37;'>Acara Telah Berlangsung</h3>";
            }
            return;
        }

        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minutesEl = document.getElementById("minutes");
        const secondsEl = document.getElementById("seconds");

        if (daysEl && hoursEl && minutesEl && secondsEl) {
            daysEl.innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
            hoursEl.innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            minutesEl.innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            secondsEl.innerText = Math.floor((distance % (1000 * 60)) / 1000);
        }
    }, 1000);

    // --- LOGIKA VIDEO ---
    const bigPlayBtn = document.getElementById('bigPlay');
    const btnPlayPause = document.getElementById('btnPlayPause');
    const btnRewind = document.getElementById('btnRewind');
    const btnForward = document.getElementById('btnForward');
    const btnVolume = document.getElementById('btnVolume');
    const iconVolume = document.getElementById('iconVolume');
    const btnDownload = document.getElementById('btnDownload');
    const btnFullscreen = document.getElementById('btnFullscreen');
    const iconPlayPause = document.getElementById('iconPlayPause');
    const toast = document.getElementById('toast');
    const container = document.getElementById('videoContainer');

    const seekBar = document.getElementById('seekBar');
    const currentTimeText = document.getElementById('currentTime');
    const durationTimeText = document.getElementById('durationTime');

    const btnGift = document.getElementById('btnGift');
    const btnShare = document.getElementById('btnShare');
    const giftModal = document.getElementById('giftModal');
    const closeGift = document.getElementById('closeGift');
    const btnCopyRek = document.getElementById('btnCopyRek');
    const rekeningText = document.getElementById('rekeningText');

    function formatTime(seconds) {
        if (isNaN(seconds)) return "0:00";
        const min = Math.floor(seconds / 60);
        const sec = Math.floor(seconds % 60);
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }

    if (video) {
        video.addEventListener('loadedmetadata', () => {
            durationTimeText.textContent = formatTime(video.duration);
            seekBar.max = Math.floor(video.duration);
        });

        video.addEventListener('timeupdate', () => {
            seekBar.value = video.currentTime;
            currentTimeText.textContent = formatTime(video.currentTime);
        });

        video.addEventListener('play', () => {
            bigPlayBtn.classList.add('hidden');
            iconPlayPause.innerHTML = `<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>`;
        });

        video.addEventListener('pause', () => {
            iconPlayPause.innerHTML = `<path d="M8 5v14l11-7z"/>`;
        });

        video.addEventListener('click', () => { container.classList.toggle('show-controls'); });

        seekBar.addEventListener('input', () => { video.currentTime = seekBar.value; });

        function updateVolumeIcon() {
            if (video.muted) {
                iconVolume.innerHTML = `<path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>`;
            } else {
                iconVolume.innerHTML = `<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>`;
            }
        }

        btnVolume.addEventListener('click', () => {
            video.muted = !video.muted;
            updateVolumeIcon();
            if (!video.muted) showToast('🔊 Suara dinyalakan');
            else showToast('🔇 Suara dimatikan');
        });

        bigPlayBtn.addEventListener('click', () => {
            video.muted = false;
            updateVolumeIcon();
            video.play();
        });

        btnPlayPause.addEventListener('click', () => {
            if (video.paused) {
                video.muted = false;
                updateVolumeIcon();
                video.play();
            } else { video.pause(); }
        });

        btnRewind.addEventListener('click', () => { video.currentTime -= 10; });
        btnForward.addEventListener('click', () => { video.currentTime += 10; });

        // --- FULLSCREEN (DIPERBAIKI UNTUK HP) ---
        btnFullscreen.addEventListener('click', () => {
            if (!document.fullscreenElement) {
                if (video.webkitEnterFullscreen) { // iOS/Safari
                    video.webkitEnterFullscreen();
                } else if (video.requestFullscreen) {
                    video.requestFullscreen();
                } else if (video.mozRequestFullScreen) {
                    video.mozRequestFullScreen();
                } else if (video.msRequestFullscreen) {
                    video.msRequestFullscreen();
                }
            } else {
                if (document.exitFullscreen) document.exitFullscreen();
                else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
            }
        });

        btnDownload.addEventListener('click', async() => {
            try {
                showToast('⬇️ Mengunduh video...');
                const response = await fetch(video.src);
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'Undangan-Pernikahan.mp4';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
                showToast('✅ Video berhasil diunduh!');
            } catch (err) { showToast('❌ Gagal mengunduh'); }
        });

        updateVolumeIcon();
    }

    // --- LOGIKA GIFT & SHARE ---
    if (btnGift) {
        btnGift.addEventListener('click', () => {
            giftModal.style.display = 'block';
            if (video && !video.paused) video.pause();
        });

        closeGift.addEventListener('click', () => { giftModal.style.display = 'none'; });
        window.addEventListener('click', (e) => { if (e.target == giftModal) giftModal.style.display = 'none'; });

        btnCopyRek.addEventListener('click', async() => {
            try {
                await navigator.clipboard.writeText(rekeningText.innerText);
                showToast('✅ Nomor rekening berhasil disalin!');
            } catch (err) {
                const textArea = document.createElement("textarea");
                textArea.value = rekeningText.innerText;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand("copy");
                document.body.removeChild(textArea);
                showToast('✅ Nomor rekening berhasil disalin!');
            }
        });
    }

    if (btnShare) {
        btnShare.addEventListener('click', async() => {
            const shareData = { title: 'Undangan Pernikahan Lita & Enjel', text: 'Anda diundang ke pernikahan kami! 💍', url: window.location.href };
            if (navigator.share) {
                try {
                    await navigator.share(shareData);
                    showToast('✅ Berhasil dibagikan!');
                } catch (err) {}
            } else {
                try {
                    await navigator.clipboard.writeText(window.location.href);
                    showToast('🔗 Link disalin ke clipboard!');
                } catch (err) { showToast('❌ Gagal menyalin link'); }
            }
        });
    }

    // --- NOTIFIKASI TOAST ---
    let toastTimer;

    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { toast.classList.remove('show'); }, 2500);
    }
});
