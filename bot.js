‎// --- CONFIGURATION ---
‎const REMOTE_PIN_URL = "PASTEBIN_RAW_URL_YAHAN_DALEIN"; // Apna Raw Link Yahan Dalein
‎let VALID_PIN = ""; 
‎let isAuthenticated = false;
‎let refreshTimer = null;
‎
‎// Remote PIN Fetch Karna
‎fetch(REMOTE_PIN_URL)
‎    .then(response => response.text())
‎    .then(data => {
‎        VALID_PIN = data.trim();
‎        console.log("Remote PIN Loaded");
‎    });
‎
‎// --- UI PANEL ---
‎const panel = document.createElement('div');
‎panel.id = 'bhai-bot-panel';
‎panel.style = "position:fixed;top:10px;right:10px;z-index:999999;background:#111;color:#0ff;padding:15px;border:2px solid #0ff;border-radius:10px;font-family:sans-serif;width:220px;box-shadow:0 0 20px #0ff;";
‎panel.innerHTML = `
‎    <div style="text-align:center;font-weight:bold;margin-bottom:10px;border-bottom:1px solid #0ff">BHAI CONTROL V3</div>
‎    
‎    <div id="login-section">
‎        <div style="font-size:10px">Enter License PIN:</div>
‎        <input type="password" id="input-pin" style="width:100%;background:#222;color:#fff;border:1px solid #555;margin-bottom:5px;">
‎        <button id="btn-login" style="width:100%;background:#0ff;color:#000;font-weight:bold;cursor:pointer;">LOGIN</button>
‎    </div>
‎
‎    <div id="bot-controls" style="display:none;">
‎        <div style="font-size:10px">Min Price to Buy:</div>
‎        <input type="number" id="min-price" value="1000" style="width:100%;background:#222;color:#fff;border:1px solid #555;margin-bottom:5px;">
‎        <div style="font-size:10px">Paste Code:</div>
‎        <input type="text" id="auto-code" value="123456" style="width:100%;background:#222;color:#fff;border:1px solid #555;margin-bottom:10px;">
‎        <button id="btn-active" style="width:100%;background:#008000;color:white;font-weight:bold;cursor:pointer;padding:8px;">START BOT</button>
‎        <button id="btn-stop" style="width:100%;background:#800000;color:white;margin-top:5px;cursor:pointer;padding:5px;">STOP</button>
‎    </div>
‎    <div id="status" style="font-size:11px;color:red;text-align:center;margin-top:10px;font-weight:bold;">Status: Locked</div>
‎`;
‎document.body.appendChild(panel);
‎
‎// --- LOGIC ---
‎
‎// Login Function
‎document.getElementById('btn-login').onclick = () => {
‎    const enteredPin = document.getElementById('input-pin').value;
‎    if (enteredPin === VALID_PIN) {
‎        isAuthenticated = true;
‎        document.getElementById('login-section').style.display = 'none';
‎        document.getElementById('bot-controls').style.display = 'block';
‎        document.getElementById('status').innerText = "Status: Ready";
‎        document.getElementById('status').style.color = "orange";
‎    } else {
‎        alert("Ghalat PIN! Ya Internet Check Karein.");
‎    }
‎};
‎
‎let botInterval = null;
‎
‎document.getElementById('btn-active').onclick = () => {
‎    if (!isAuthenticated) return;
‎    document.getElementById('status').innerText = "Status: RUNNING";
‎    document.getElementById('status').style.color = "lime";
‎    startAdvancedBot();
‎};
‎
‎document.getElementById('btn-stop').onclick = () => {
‎    clearInterval(botInterval);
‎    clearTimeout(refreshTimer);
‎    botInterval = null;
‎    document.getElementById('status').innerText = "Status: Stopped";
‎    document.getElementById('status').style.color = "red";
‎};
‎
‎function startAdvancedBot() {
‎    const minPrice = parseFloat(document.getElementById('min-price').value);
‎    const secretCode = document.getElementById('auto-code').value;
‎
‎    // Auto Refresh Logic (Agar 5 second tak Buy na miley)
‎    refreshTimer = setTimeout(() => {
‎        if (botInterval) {
‎            console.log("No order found, refreshing...");
‎            location.reload();
‎        }
‎    }, 5000);
‎
‎    botInterval = setInterval(() => {
‎        // 1. Check for Buy Order
‎        let allElements = document.querySelectorAll('span, div, p, b');
‎        for (let el of allElements) {
‎            let val = parseFloat(el.innerText.replace(/[^0-9.]/g, ''));
‎            if (!isNaN(val) && val >= minPrice) {
‎                let parent = el.closest('div'); 
‎                let buyBtn = document.querySelector('button, .btn, .buy-link'); // Target typical buy buttons
‎                
‎                if (buyBtn && buyBtn.innerText.toLowerCase().includes('buy')) {
‎                    clearTimeout(refreshTimer); // Order mil gaya, refresh cancel
‎                    buyBtn.click();
‎                }
‎            }
‎        }
‎
‎        // 2. Auto Paste & Confirm
‎        let inputField = document.querySelector('input[placeholder*="code"], input[type="password"], .confirm-input');
‎        if (inputField && inputField.value === "") {
‎            inputField.value = secretCode;
‎            inputField.dispatchEvent(new Event('input', { bubbles: true }));
‎            
‎            setTimeout(() => {
‎                let confirmBtn = document.querySelector('button.confirm, .btn-success, button:contains("Confirm")');
‎                if (confirmBtn) 
