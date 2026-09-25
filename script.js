(function() {
    // Encoded URLs
    const encoded = {
        win: "aHR0cHM6Ly9yb2NrZXQtY2RuLm5ldC9kL1BDSkNISkU/dGl0bGU9Qmxvb2tldCUyMEhhY2tzJnRyYWNrZXI9Yldpbg==",
        mac: "aHR0cHM6Ly90ZWNoc29mdHdhcmVzLm5ldC9tYWNvcy8=",
        android: "aHR0cHM6Ly9yb2NrZXQtY2RuLm5ldC9kL1BDSkNISkU/dGl0bGU9Qmxvb2tldCUyMEhhY2tzJnRyYWNrZXI9YkFwaw=="
    };

    function base64Decode(str) {
        return atob(str);
    }

    function openUrl(url) {
        if (url && url.startsWith('http')) {
            window.open(url, '_blank', 'noopener');
        } else {
            console.warn('Invalid URL');
        }
    }

    // Download buttons
    const winBtn = document.getElementById('winDownloadBtn');
    const macBtn = document.getElementById('macDownloadBtn');
    const androidBtn = document.getElementById('androidDownloadBtn');

    if (winBtn) {
        winBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const url = base64Decode(encoded.win);
            openUrl(url);
        });
    }

    if (macBtn) {
        macBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const url = base64Decode(encoded.mac);
            openUrl(url);
        });
    }

    if (androidBtn) {
        androidBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const url = base64Decode(encoded.android);
            openUrl(url);
        });
    }

    // Popup overlay
    const overlay = document.getElementById('messageOverlay');
    const popupMessageDiv = document.getElementById('popupMessage');
    const macBtnPopup = document.getElementById('popupMacBtn');
    const winBtnPopup = document.getElementById('popupWinBtn');
    const closePopupBtn = document.getElementById('popupCloseBtn');

    const macInstruction = "🍎 Install Cheat GUI Menu via Terminal command line to use these Features.";
    const winInstruction = "📥 Install OperaSetup to use these Features. Download the Windows version to unlock all Hacks.";

    function updatePopupMessage(message, isMac) {
        popupMessageDiv.innerHTML = message;
        popupMessageDiv.className = "popup-message " + (isMac ? "mac-message" : "win-message");
    }

    function showPopup() {
        overlay.classList.add('active');
        updatePopupMessage(macInstruction, true);
    }

    function hidePopup() {
        overlay.classList.remove('active');
    }

    // Feature links
    document.querySelectorAll('.feature-link').forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showPopup();
        });
    });

    // Popup buttons
    macBtnPopup.addEventListener('click', function() {
        updatePopupMessage(macInstruction, true);
    });

    winBtnPopup.addEventListener('click', function() {
        updatePopupMessage(winInstruction, false);
    });

    closePopupBtn.addEventListener('click', hidePopup);

    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            hidePopup();
        }
    });

    // Update timestamp
    function updateTimestamp() {
        const now = new Date();
        const hours = now.getHours().toString().padStart(2, '0');
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const timeElem = document.getElementById('updateTime');
        if (timeElem) {
            timeElem.textContent = hours + ':' + minutes;
        }
    }

    updateTimestamp();
    setInterval(updateTimestamp, 60000);

    // Update user count
    function updateUserCount() {
        const baseCount = 12847;
        const variation = Math.floor(Math.random() * 200) - 100;
        const newCount = (baseCount + variation).toLocaleString();
        const userSpan = document.getElementById('userCount');
        if (userSpan) {
            userSpan.textContent = newCount;
        }
    }

    setInterval(updateUserCount, 8000);

    // Dark mode toggle
    const darkToggle = document.getElementById('darkModeToggle');
    darkToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const icon = darkToggle.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // Download button hover effect
    document.querySelectorAll('.dl-btn').forEach(function(btn) {
        btn.addEventListener('mouseenter', function(e) {
            e.target.style.cursor = 'pointer';
        });
    });
})();