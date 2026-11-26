
"use strict";

// ==========================================
// CANVAS
// ==========================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let W = 1200;
let H = 650;

function resize() {
    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    W = canvas.width;
    H = canvas.height;
}

window.addEventListener("resize", resize);
resize();

// ==========================================
// OYUNCU VE ARABA
// ==========================================

const player = {
    x: 160,
    y: 440,
    speed: 3,
    moving: false
};

const car = {
    x: 580,
    y: 410,
    color: "#b94b55",
    wheelColor: "#bdbdbd",
    wheelSize: 1,
    hp: 120,
    speed: 180,
    lowered: false,
    spoiler: false,
    turbo: false,
    neon: false,
    nitro: false,
    testDriving: false,
    testX: 0
};

let money = 15000;
let diamonds = 5;

let keys = {};
let selectedItem = null;
let selectedCategory = "decals";

let inventory = [];
let purchased = [];

let message = "Garajına hoş geldin!";
let messageTime = 0;

// ==========================================
// GARAJ ÇİZİMİ
// ==========================================

function drawGarage() {
    // Arka duvar
    ctx.fillStyle = "#565656";
    ctx.fillRect(0, 0, W, H);

    // Duvar panelleri
    ctx.fillStyle = "#686868";
    ctx.fillRect(0, 0, W, H * 0.27);

    ctx.fillStyle = "#484848";
    ctx.fillRect(0, H * 0.27, W, H * 0.13);

    // Duvar şeridi
    ctx.fillStyle = "#8a7953";
    ctx.fillRect(0, H * 0.28, W, H * 0.06);

    // Alt duvar
    ctx.fillStyle = "#303438";
    ctx.fillRect(0, H * 0.4, W, H * 0.25);

    // Duvar çizgileri
    ctx.strokeStyle = "#777";
    ctx.lineWidth = 2;

    for (let x = 0; x < W; x += 90) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H * 0.4);
        ctx.stroke();
    }

    // Garaj kapısı
    ctx.fillStyle = "#777";
    ctx.fillRect(W - 100, H * 0.22, 100, H * 0.48);

    ctx.strokeStyle = "#444";
    for (let y = H * 0.24; y < H * 0.68; y += 15) {
        ctx.beginPath();
        ctx.moveTo(W - 100, y);
        ctx.lineTo(W, y);
        ctx.stroke();
    }

    // Zemin
    ctx.fillStyle = "#777";
    ctx.fillRect(0, H * 0.65, W, H * 0.35);

    // Zemin çizgileri
    ctx.strokeStyle = "#656565";
    ctx.lineWidth = 3;

    for (let y = H * 0.68; y < H; y += 35) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
    }

    // Zemin yağ lekeleri
    ctx.fillStyle = "#585858";

    for (let i = 0; i < 15; i++) {
        ctx.beginPath();
        ctx.ellipse(
            i * 90,
            H * 0.76 + Math.sin(i) * 20,
            30,
            10,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    // Sol merdiven
    drawStairs();

    // Raflar
    drawShelf(220, H * 0.40, 260);
    drawShelf(700, H * 0.39, 220);

    // Alet panosu
    drawTools();

    // Masa
    drawDesk();

    // Lift
    drawLift();

    // Dekor
    drawGarageDecor();
}

// ==========================================
// MERDİVEN
// ==========================================

function drawStairs() {
    const x = 0;
    const y = H * 0.27;

    for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#858585" : "#777777";

        ctx.fillRect(
            x + i * 10,
            y + i * 25,
            160 - i * 10,
            25
        );

        ctx.strokeStyle = "#555";
        ctx.strokeRect(
            x + i * 10,
            y + i * 25,
            160 - i * 10,
            25
        );
    }
}

// ==========================================
// RAF
// ==========================================

function drawShelf(x, y, width) {
    ctx.fillStyle = "#4b4035";
    ctx.fillRect(x, y, width, 12);

    ctx.fillRect(x, y + 50, width, 10);

    ctx.fillRect(x, y + 100, width, 10);

    ctx.fillStyle = "#777";
    ctx.fillRect(x, y + 15, 5, 100);
    ctx.fillRect(x + width - 5, y + 15, 5, 100);

    // Kutular
    for (let i = 0; i < width / 35; i++) {
        ctx.fillStyle = i % 2 ? "#b8a48a" : "#a18c72";

        ctx.fillRect(x + 10 + i * 35, y - 25, 25, 25);
        ctx.fillRect(x + 10 + i * 35, y + 25, 25, 25);
        ctx.fillRect(x + 10 + i * 35, y + 75, 25, 25);
    }
}

// ==========================================
// ALET PANOSU
// ==========================================

function drawTools() {
    ctx.fillStyle = "#555";
    ctx.fillRect(W * 0.70, H * 0.35, W * 0.17, H * 0.16);

    ctx.strokeStyle = "#888";
    ctx.strokeRect(W * 0.70, H * 0.35, W * 0.17, H * 0.16);

    const toolColors = ["#b9b9b9", "#888", "#a44", "#aaa", "#777"];

    for (let i = 0; i < 14; i++) {
        ctx.fillStyle = toolColors[i % toolColors.length];

        const x = W * 0.71 + i * 12;
        const y = H * 0.37 + (i % 3) * 12;

        ctx.fillRect(x, y, 5, 30);
        ctx.fillRect(x - 3, y + 20, 12, 5);
    }
}

// ==========================================
// MASA
// ==========================================

function drawDesk() {
    ctx.fillStyle = "#6c3e29";
    ctx.fillRect(W * 0.75, H * 0.55, W * 0.2, 35);

    ctx.fillStyle = "#493022";
    ctx.fillRect(W * 0.76, H * 0.59, 12, H * 0.12);
    ctx.fillRect(W * 0.93, H * 0.59, 12, H * 0.12);

    // Bilgisayar
    ctx.fillStyle = "#444";
    ctx.fillRect(W * 0.79, H * 0.49, 45, 40);

    ctx.fillStyle = "#999";
    ctx.fillRect(W * 0.80, H * 0.50, 35, 25);
}

// ==========================================
// LİFT
// ==========================================

function drawLift() {
    ctx.fillStyle = "#555";
    ctx.fillRect(W * 0.36, H * 0.70, W * 0.35, 10);

    ctx.fillStyle = "#aaa";
    ctx.fillRect(W * 0.48, H * 0.69, 10, 20);
    ctx.fillRect(W * 0.62, H * 0.69, 10, 20);
}

// ==========================================
// DEKOR
// ==========================================

function drawGarageDecor() {
    // Yangın tüpü
    ctx.fillStyle = "#b83333";
    ctx.fillRect(W * 0.32, H * 0.35, 15, 50);

    ctx.fillStyle = "#ddd";
    ctx.fillRect(W * 0.325, H * 0.37, 10, 5);

    // Lastikler
    drawTire(W * 0.20, H * 0.61);
    drawTire(W * 0.23, H * 0.61);
    drawTire(W * 0.26, H * 0.61);

    // Kriko
    ctx.fillStyle = "#b44444";
    ctx.fillRect(W * 0.15, H * 0.72, 120, 8);
    ctx.fillRect(W * 0.16, H * 0.69, 10, 30);

    // Neon tabela
    ctx.fillStyle = "#202020";
    ctx.fillRect(W * 0.05, H * 0.08, 150, 35);

    ctx.fillStyle = "#b8c4b8";
    ctx.font = "bold 15px monospace";
    ctx.fillText("AUTO GARAGE", W * 0.06, H * 0.115);
}

function drawTire(x, y) {
    ctx.fillStyle = "#222";

    ctx.beginPath();
    ctx.arc(x, y, 23, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#555";

    ctx.beginPath();
    ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#aaa";

    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
}

// ==========================================
// ARABA
// ==========================================

function drawCar() {
    const x = car.x;
    const y = car.y;

    const scale = Math.min(W / 1200, H / 650);

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Gölge
    ctx.fillStyle = "#2228";

    ctx.beginPath();
    ctx.ellipse(0, 60, 245, 55, 0, 0, Math.PI * 2);
    ctx.fill();

    // Alt gövde
    ctx.fillStyle = "#252525";
    ctx.fillRect(-200, -10, 400, 80);

    // Gövde
    ctx.fillStyle = car.color;

    ctx.beginPath();
    ctx.moveTo(-220, 15);
    ctx.lineTo(-180, -45);
    ctx.lineTo(-100, -90);
    ctx.lineTo(100, -90);
    ctx.lineTo(175, -35);
    ctx.lineTo(220, 5);
    ctx.lineTo(220, 55);
    ctx.lineTo(-220, 55);
    ctx.closePath();
    ctx.fill();

    // Kapılar
    ctx.strokeStyle = "#772d35";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(-60, -70);
    ctx.lineTo(-60, 48);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(70, -75);
    ctx.lineTo(70, 48);
    ctx.stroke();

    // Camlar
    ctx.fillStyle = "#252e35";

    ctx.beginPath();
    ctx.moveTo(-150, -40);
    ctx.lineTo(-90, -80);
    ctx.lineTo(-5, -80);
    ctx.lineTo(-5, -40);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(10, -80);
    ctx.lineTo(90, -80);
    ctx.lineTo(145, -35);
    ctx.lineTo(10, -35);
    ctx.closePath();
    ctx.fill();

    // Cam yansımaları
    ctx.fillStyle = "#52616a";

    ctx.fillRect(-80, -73, 10, 25);
    ctx.fillRect(40, -73, 10, 25);

    // Kapı kolları
    ctx.fillStyle = "#222";

    ctx.fillRect(-35, -5, 25, 6);
    ctx.fillRect(95, -5, 25, 6);

    // Farlar
    ctx.fillStyle = "#f5e9a4";
    ctx.fillRect(190, 0, 22, 20);

    ctx.fillStyle = "#9d3030";
    ctx.fillRect(-220, 0, 20, 20);

    // Tampon
    ctx.fillStyle = "#444";
    ctx.fillRect(190, 38, 35, 15);
    ctx.fillRect(-225, 38, 35, 15);

    // Spoiler
    if (car.spoiler) {
        ctx.fillStyle = "#222";
        ctx.fillRect(-185, -55, 80, 10);
        ctx.fillRect(-180, -60, 10, 20);
        ctx.fillRect(-110, -60, 10, 20);
    }

    // Neon
    if (car.neon) {
        ctx.shadowColor = "#00ffff";
        ctx.shadowBlur = 25;
        ctx.fillStyle = "#00ffff";
        ctx.fillRect(-180, 60, 360, 3);
        ctx.shadowBlur = 0;
    }

    // Nitro
    if (car.nitro) {
        ctx.fillStyle = "#399cff";
        ctx.fillRect(-220, 30, 15, 10);
    }

    // Jantlar
    drawWheel(-145, 55);
    drawWheel(145, 55);

    // Alçaltma
    if (car.lowered) {
        ctx.fillStyle = "#111";
        ctx.fillRect(-180, 48, 360, 10);
    }

    // Sticker
    if (car.sticker) {
        ctx.font = "24px Arial";
        ctx.fillText("⚡", -10, -10);
    }

    ctx.restore();
}

function drawWheel(x, y) {
    const radius = 35 * car.wheelSize;

    // Lastik
    ctx.fillStyle = "#171717";

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    // Jant
    ctx.fillStyle = car.wheelColor;

    ctx.beginPath();
    ctx.arc(x, y, radius * 0.68, 0, Math.PI * 2);
    ctx.fill();

    // Merkez
    ctx.fillStyle = "#555";

    ctx.beginPath();
    ctx.arc(x, y, radius * 0.28, 0, Math.PI * 2);
    ctx.fill();

    // Jant kolları
    ctx.strokeStyle = "#555";
    ctx.lineWidth = 3;

    for (let i = 0; i < 5; i++) {
        const angle = i * Math.PI * 2 / 5;

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(
            x + Math.cos(angle) * radius * 0.65,
            y + Math.sin(angle) * radius * 0.65
        );
        ctx.stroke();
    }
}

// ==========================================
// KARAKTER
// ==========================================

function drawPlayer() {
    ctx.save();

    ctx.translate(player.x, player.y);

    // Gölge
    ctx.fillStyle = "#1118";
    ctx.beginPath();
    ctx.ellipse(0, 20, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ayak
    ctx.fillStyle = "#252525";
    ctx.fillRect(-8, 10, 6, 15);
    ctx.fillRect(3, 10, 6, 15);

    // Pantolon
    ctx.fillStyle = "#202b35";
    ctx.fillRect(-9, 0, 18, 15);

    // Gövde
    ctx.fillStyle = "#a55b45";
    ctx.fillRect(-12, -25, 24, 28);

    // Kollar
    ctx.fillStyle = "#d0aa88";
    ctx.fillRect(-17, -20, 6, 23);
    ctx.fillRect(11, -20, 6, 23);

    // Baş
    ctx.fillStyle = "#d0aa88";
    ctx.fillRect(-9, -42, 18, 18);

    // Saç
    ctx.fillStyle = "#25201d";
    ctx.fillRect(-10, -45, 20, 8);
    ctx.fillRect(-10, -38, 5, 6);

    ctx.restore();
}

// ==========================================
// HAREKET
// ==========================================

function update() {
    if (car.testDriving) {
        car.x += 7;

        if (car.x > W + 300) {
            car.x = -300;
            car.testDriving = false;
            message = "Test sürüşü tamamlandı!";
            messageTime = 180;
        }

        return;
    }

    if (keys["w"] || keys["arrowup"]) player.y -= player.speed;
    if (keys["s"] || keys["arrowdown"]) player.y += player.speed;
    if (keys["a"] || keys["arrowleft"]) player.x -= player.speed;
    if (keys["d"] || keys["arrowright"]) player.x += player.speed;

    player.x = Math.max(20, Math.min(W - 20, player.x));
    player.y = Math.max(H * 0.4, Math.min(H - 20, player.y));

    if (messageTime > 0) messageTime--;
}

// ==========================================
// MESAJ
// ==========================================

function showMessage(text) {
    message = text;
    messageTime = 200;

    document.getElementById("status").textContent = text;
}

// ==========================================
// OYUN ÇİZİM
// ==========================================

function draw() {
    drawGarage();
    drawCar();
    drawPlayer();

    if (messageTime > 0) {
        ctx.fillStyle = "#111d";
        ctx.fillRect(W / 2 - 150, 20, 300, 40);

        ctx.fillStyle = "#fff";
        ctx.font = "bold 16px Arial";
        ctx.textAlign = "center";
        ctx.fillText(message, W / 2, 45);
    }
}

function loop() {
    update();
    draw();

    requestAnimationFrame(loop);
}

loop();

// ==========================================
// TUŞLAR
// ==========================================

window.addEventListener("keydown", e => {
    keys[e.key.toLowerCase()] = true;

    if (e.key.toLowerCase() === "e") {
        showMessage("Garaj ekipmanları ile etkileşime geç!");
    }
});

window.addEventListener("keyup", e => {
    keys[e.key.toLowerCase()] = false;
});

// ==========================================
// MODİFİKASYONLAR
// ==========================================

const categories = {

    decals: [
        { name: "Sticker", icon: "⚡", price: 100, action: "sticker" },
        { name: "Yarış", icon: "🏁", price: 200, action: "sticker" },
        { name: "Alev", icon: "🔥", price: 300, action: "sticker" },
        { name: "Ejderha", icon: "🐉", price: 500, action: "sticker" }
    ],

    colors: [
        { name: "Kırmızı", icon: "🟥", price: 500, color: "#b94b55" },
        { name: "Mavi", icon: "🟦", price: 500, color: "#3478b9" },
        { name: "Yeşil", icon: "🟩", price: 500, color: "#3d9257" },
        { name: "Siyah", icon: "⬛", price: 500, color: "#242424" },
        { name: "Beyaz", icon: "⬜", price: 500, color: "#dedede" },
        { name: "Mor", icon: "🟪", price: 500, color: "#8654a8" },
        { name: "Turuncu", icon: "🟧", price: 500, color: "#e08a35" },
        { name: "Pembe", icon: "🩷", price: 500, color: "#df78a6" }
    ],

    parts: [
        { name: "Spor Jant", icon: "🛞", price: 1000, action: "wheel" },
        { name: "Büyük Jant", icon: "⭕", price: 1500, action: "bigwheel" },
        { name: "Spoiler", icon: "🏎️", price: 1200, action: "spoiler" },
        { name: "Neon", icon: "💡", price: 2000, action: "neon" },
        { name: "Alçaltma", icon: "🔩", price: 1000, action: "lower" },
        { name: "Nitro", icon: "🚀", price: 3000, action: "nitro" }
    ],

    performance: [
        { name: "Motor Stage 1", icon: "🔧", price: 2000, action: "engine1" },
        { name: "Motor Stage 2", icon: "⚙️", price: 5000, action: "engine2" },
        { name: "Turbo", icon: "💨", price: 4000, action: "turbo" },
        { name: "Fren", icon: "🛑", price: 1500, action: "brake" },
        { name: "Egzoz", icon: "🔊", price: 1200, action: "exhaust" }
    ],

    tests: [
        { name: "Hız Testi", icon: "🏁", price: 0, action: "speedtest" },
        { name: "Motor Testi", icon: "⚙️", price: 0, action: "enginetest" },
        { name: "Fren Testi", icon: "🛑", price: 0, action: "braketest" }
    ]
};

// ==========================================
// KATEGORİLER
// ==========================================

function renderItems(category) {
    selectedCategory = category;
    selectedItem = null;

    const container = document.getElementById("items");
    container.innerHTML = "";

    categories[category].forEach((item, index) => {
        const div = document.createElement("div");

        div.className = "item";
        div.innerHTML = `
            <div class="item-icon">${item.icon}</div>
            <div class="item-name">${item.name}</div>
        `;

        div.addEventListener("click", () => {
            document.querySelectorAll(".item").forEach(i => {
                i.classList.remove("selected");
            });

            div.classList.add("selected");

            selectedItem = item;

            document.getElementById("price").textContent =
                item.price + " TL";
        });

        container.appendChild(div);
    });

    document.getElementById("price").textContent = "0 TL";
}

document.querySelectorAll(".tab").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach(b => {
            b.classList.remove("active");
        });

        button.classList.add("active");

        renderItems(button.dataset.category);
    });
});

// ==========================================
// UYGULA
// ==========================================

document.getElementById("applyBtn").addEventListener("click", () => {
    if (!selectedItem) {
        showMessage("Önce bir parça seç!");
        return;
    }

    if (selectedItem.price > money) {
        showMessage("Yeterli paran yok!");
        return;
    }

    money -= selectedItem.price;

    applyItem(selectedItem);

    document.getElementById("money").textContent = money;

    showMessage(selectedItem.name + " uygulandı!");

    selectedItem = null;

    document.getElementById("price").textContent = "0 TL";
});

function applyItem(item) {
    if (item.color) {
        car.color = item.color;
    }

    switch (item.action) {
        case "sticker":
            car.sticker = true;
            break;

        case "wheel":
            car.wheelColor = "#ddd";
            car.wheelSize = 1;
            break;

        case "bigwheel":
            car.wheelSize = 1.25;
            break;

        case "spoiler":
            car.spoiler = true;
            break;

        case "neon":
            car.neon = true;
            break;

        case "lower":
            car.lowered = true;
            break;

        case "nitro":
            car.nitro = true;
            car.speed += 40;
            break;

        case "engine1":
            car.hp += 30;
            car.speed += 20;
            break;

        case "engine2":
            car.hp += 60;
            car.speed += 50;
            break;

        case "turbo":
            car.turbo = true;
            car.hp += 50;
            car.speed += 60;
            break;

        case "brake":
            car.speed += 10;
            break;

        case "exhaust":
            car.hp += 10;
            break;

        case "speedtest":
            runTest("Hız testi başlıyor!");
            return;

        case "enginetest":
            runTest("Motor testi başladı!");
            return;

        case "braketest":
            runTest("Fren testi başladı!");
            return;
    }

    updateCarInfo();
}

function updateCarInfo() {
    document.getElementById("hp").textContent = car.hp;
    document.getElementById("rimSize").textContent =
        car.wheelSize > 1 ? "20" : "16";
}

// ==========================================
// TEST SÜRÜŞÜ
// ==========================================

function runTest(text) {
    showMessage(text);

    car.testDriving = true;
    car.x = -250;
    car.y = H * 0.65;
}

// ==========================================
// TEST SÜRÜŞÜ BUTONU
// ==========================================

document.getElementById("testBtn").addEventListener("click", () => {
    runTest("Test sürüşü başladı!");
});

// ==========================================
// MAĞAZA
// ==========================================

function openModal(title, content) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalContent").innerHTML = content;
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

document.getElementById("closeModal").addEventListener("click", closeModal);

document.getElementById("storeBtn").addEventListener("click", () => {
    const html = `
        <div class="modal-item">
            <span>🔧 Motor parçaları</span>
            <button onclick="purchase('Motor', 1000)">1000 TL</button>
        </div>

        <div class="modal-item">
            <span>🛞 Jant</span>
            <button onclick="purchase('Jant', 800)">800 TL</button>
        </div>

        <div class="modal-item">
            <span>💡 Neon</span>
            <button onclick="purchase('Neon', 1500)">1500 TL</button>
        </div>

        <div class="modal-item">
            <span>🚀 Nitro</span>
            <button onclick="purchase('Nitro', 2500)">2500 TL</button>
        </div>

        <div class="modal-item">
            <span>🏎️ Spoiler</span>
            <button onclick="purchase('Spoiler', 900)">900 TL</button>
        </div>
    `;

    openModal("🛒 Parça Mağazası", html);
});

function purchase(name, price) {
    if (money < price) {
        showMessage("Yeterli paran yok!");
        return;
    }

    money -= price;
    inventory.push(name);

    document.getElementById("money").textContent = money;

    showMessage(name + " satın alındı!");
}

// ==========================================
// ENVANTER
// ==========================================

document.getElementById("inventoryBtn").addEventListener("click", () => {
    let html = "";

    if (inventory.length === 0) {
        html = "<p>Envanterin boş.</p>";
    } else {
        inventory.forEach(item => {
            html += `
                <div class="modal-item">
                    <span>🔧 ${item}</span>
                    <span>Satın alındı</span>
                </div>
            `;
        });
    }

    openModal("🎒 Envanter", html);
});

// ==========================================
// BAŞLANGIÇ
// ==========================================

renderItems("decals");
updateCarInfo();

document.getElementById("money").textContent = money;
document.getElementById("diamonds").textContent = diamonds;
