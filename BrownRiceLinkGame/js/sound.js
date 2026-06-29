
let bgm = new Audio("sounds/bgm.mp3");
bgm.loop = true;
bgm.volume = 0.3;

// =========================
// ⭐ 嘗試自動播放（進頁面）
// =========================
function tryPlayBGM() {
    bgm.play().catch(() => {
        // 被瀏覽器擋住就等互動
        console.log("BGM 等待使用者互動解鎖");
    });
}

// 進頁面就嘗試播
window.addEventListener("DOMContentLoaded", tryPlayBGM);

// =========================
// ⭐ 使用者第一次互動時強制播放
// =========================
function unlockBGM() {
    bgm.play();
}

// 點任何地方都可以解鎖
document.addEventListener("click", unlockBGM, { once: true });

// =========================
// 音效播放
// =========================
function playSound(type) {
    const audio = new Audio(`sounds/${type}.mp3`);
    audio.volume = 0.8;
    audio.play();
}