document.addEventListener('DOMContentLoaded', () => {
    const btnUnlock = document.getElementById('btn-unlock');
    const vaultOverlay = document.getElementById('vault-overlay');
    const vaultHandle = document.getElementById('main-handle');
    const dashboardUI = document.getElementById('dashboard-ui');
    const terminalLog = document.getElementById('terminal-log');

    // 1. UNLOCK SEQUENCE
    btnUnlock.addEventListener('click', () => {
        btnUnlock.disabled = true;
        btnUnlock.textContent = "DECRYPTING...";
        
        // Rotate Handle
        vaultHandle.style.transform = "rotate(360deg)";
        
        setTimeout(() => {
            // Retract Bolts
            vaultOverlay.classList.add('unlocking');
            addLog("DECRYPTION COMPLETE");
            addLog("RETRACTING HYDRAULIC BOLTS...");
            
            setTimeout(() => {
                // Open Doors
                vaultOverlay.classList.add('open');
                dashboardUI.classList.remove('d-none');
                addLog("ACCESS GRANTED: WELCOME TO VOLT DASHBOARD");
                
                // Allow interactions after animation
                setTimeout(() => {
                    vaultOverlay.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }, 1500);
            }, 1000);
        }, 1200);
    });

    // 2. REAL-TIME CLOCK
    setInterval(() => {
        const now = new Date();
        document.getElementById('current-time').textContent = now.toLocaleTimeString();
    }, 1000);

    // 3. SIMULATED DATA UPDATES
    function updateData() {
        // Water Level (Piston)
        const waterVal = 50 + Math.random() * 30;
        document.getElementById('water-level').style.height = `${waterVal}%`;
        document.getElementById('water-piston').style.bottom = `${waterVal}%`;
        document.getElementById('water-val').textContent = Math.round(waterVal);

        // Light Level (Dial)
        const lightVal = 700 + Math.random() * 400;
        const rotation = (lightVal / 1200) * 180 - 90; // Map to -90 to 90 deg
        document.getElementById('light-needle').style.transform = `rotate(${rotation}deg)`;
        document.getElementById('light-val').textContent = Math.round(lightVal);

        // pH Level
        const phVal = 6.5 + Math.random() * 0.6;
        const phPercent = (phVal / 14) * 100 * 2; // exaggerated for visual
        document.getElementById('ph-level').style.height = `${phPercent}%`;
        document.getElementById('ph-piston').style.bottom = `${phPercent}%`;
        document.getElementById('ph-val').textContent = phVal.toFixed(1);

        // Temp & Humid
        document.getElementById('temp-val').textContent = (22 + Math.random() * 5).toFixed(1) + "°C";
        document.getElementById('humid-val').textContent = Math.round(50 + Math.random() * 15) + "%";

        // Occasional Logs
        if (Math.random() > 0.8) {
            const messages = [
                "NUTRIENT INJECTION SUCCESSFUL",
                "PAR INTENSITY OPTIMIZED",
                "ROOT SATURATION AT 82%",
                "O2 EMISSION STABLE",
                "CHLOROPHYLL DENSITY: HIGH"
            ];
            addLog(messages[Math.floor(Math.random() * messages.length)]);
        }
    }

    setInterval(updateData, 3000);

    function addLog(msg) {
        const entry = document.createElement('div');
        entry.textContent = `> [${new Date().toLocaleTimeString()}] ${msg}`;
        terminalLog.prepend(entry);
        if (terminalLog.children.length > 10) terminalLog.lastElementChild.remove();
    }
});
