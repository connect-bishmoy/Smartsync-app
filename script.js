// --- CCTV TOGGLE LOGIC ---
const cctvToggle = document.getElementById('cctv-toggle');
const cameraFeed = document.getElementById('camera-feed');

cctvToggle.addEventListener('change', function() {
    if (this.checked) {
        // Turn camera back on
        cameraFeed.style.opacity = '1';
        cameraFeed.innerHTML = `
            <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop" alt="Living Room">
            <div class="camera-overlay">
                <div class="rooms">
                    <button class="active">Living Room</button>
                    <button>Kitchen</button>
                    <button>Bed Room</button>
                </div>
                <div class="feed-badges">
                    <span class="live"><i class="fa-solid fa-circle"></i> Live</span>
                    <span>4K Resolution</span>
                </div>
            </div>
        `;
    } else {
        // Turn camera off
        cameraFeed.style.opacity = '0.5';
        cameraFeed.innerHTML = `
            <div style="display:flex; flex-direction:column; justify-content:center; align-items:center; height:100%; background:#222; color:white;">
                <i class="fa-solid fa-video-slash" style="font-size: 40px; margin-bottom: 15px; color: #ff4d4d;"></i>
                <h3>Camera Offline</h3>
                <p style="color: #888; font-size: 14px;">CCTV has been disabled.</p>
            </div>
        `;
    }
});

// --- THEME TOGGLE LOGIC ---
const whiteBtn = document.getElementById('white-btn');
const darkBtn = document.getElementById('dark-btn');
const body = document.body;

// Switch to White Mode
whiteBtn.addEventListener('click', () => {
    body.classList.remove('dark-mode');
    whiteBtn.classList.add('active');
    darkBtn.classList.remove('active');
});

// Switch to Dark Mode
darkBtn.addEventListener('click', () => {
    body.classList.add('dark-mode');
    darkBtn.classList.add('active');
    whiteBtn.classList.remove('active');
});