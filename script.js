document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Element References ---
    const splashScreen = document.getElementById('splash-screen');
    const playerContainer = document.getElementById('player-container');
    const audioPlayer = document.getElementById('audio-player');

    const uploadBtn = document.getElementById('upload-btn');
    const audioFileInput = document.getElementById('audio-file-input');
    const trackNameDisplay = document.getElementById('track-name');
    
    const playBtn = document.getElementById('play-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const stopBtn = document.getElementById('stop-btn');
    const forwardBtn = document.getElementById('forward-btn');
    const rewindBtn = document.getElementById('rewind-btn');

    const volumeSlider = document.getElementById('volume-slider');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeDisplay = document.getElementById('current-time');
    const durationDisplay = document.getElementById('duration');
    
    const themeToggleBtn = document.getElementById('theme-toggle');
    const datetimeDisplay = document.getElementById('datetime-display');

    // --- Core Fix: Initialize Volume ---
    // This is crucial to ensure the audio element's volume matches the slider's initial value (0.75)
    audioPlayer.volume = volumeSlider.value; 
    
    // Safety check for browser-forced muting
    audioPlayer.muted = false;

    // --- Utility Functions ---

    // Format time from seconds to MM:SS
    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    };

    // Update Digital Clock and Calendar
    const updateDateTime = () => {
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const date = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
        datetimeDisplay.textContent = `${time} | ${date}`;
    };
    // Initialize and set interval for clock
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // --- Feature 1: Splash Screen Animation ---
    setTimeout(() => {
        splashScreen.style.opacity = '0';
        splashScreen.style.visibility = 'hidden';
        playerContainer.classList.remove('hidden');
    }, 4500); 

    // --- Feature 2: Upload and Playback Controls ---

    // Trigger file input click when upload button is pressed
    uploadBtn.addEventListener('click', () => {
        audioFileInput.click();
    });

    // Handle file selection
    audioFileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const fileURL = URL.createObjectURL(file);
            audioPlayer.src = fileURL;
            trackNameDisplay.textContent = file.name;
            audioPlayer.load(); // Load the new track
            // Attempt to play, catching the potential autoplay error
            audioPlayer.play().catch(e => {
                console.warn("Autoplay prevented or failed (browser policy). Click play button manually.", e);
            });
        }
    });

    // Event listener for when audio metadata is loaded (duration)
    audioPlayer.addEventListener('loadedmetadata', () => {
        durationDisplay.textContent = formatTime(audioPlayer.duration);
        progressBar.max = audioPlayer.duration;
    });

    // Event listener for time updates (sync progress bar and time display)
    audioPlayer.addEventListener('timeupdate', () => {
        if (!audioPlayer.paused) {
            progressBar.value = audioPlayer.currentTime;
            currentTimeDisplay.textContent = formatTime(audioPlayer.currentTime);
        }
    });

    // Play Button (Green)
    playBtn.addEventListener('click', () => {
        if (audioPlayer.src) {
            // Unmute on explicit user interaction just in case the browser muted it
            audioPlayer.muted = false; 
            audioPlayer.play();
        } else {
            alert('Please upload a music file first!');
        }
    });

    // Pause Button (Golden)
    pauseBtn.addEventListener('click', () => {
        audioPlayer.pause();
    });

    // Stop Button (Red) - Stop means pause and reset time to 0
    stopBtn.addEventListener('click', () => {
        audioPlayer.pause();
        audioPlayer.currentTime = 0;
        progressBar.value = 0;
        currentTimeDisplay.textContent = formatTime(0);
    });

    // Forward Button (Light Blue) - Skip 10 seconds
    forwardBtn.addEventListener('click', () => {
        audioPlayer.currentTime += 10;
    });

    // Rewind Button (Light Blue) - Rewind 10 seconds
    rewindBtn.addEventListener('click', () => {
        audioPlayer.currentTime -= 10;
    });

    // Volume Control
    volumeSlider.addEventListener('input', (event) => {
        audioPlayer.volume = event.target.value;
    });

    // Seek Functionality (Moving the Progress Bar)
    progressBar.addEventListener('input', (event) => {
        audioPlayer.currentTime = event.target.value;
    });

    // --- Feature 3: Toggle Theme ---

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        
        // Update the icon
        themeToggleBtn.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    });
});