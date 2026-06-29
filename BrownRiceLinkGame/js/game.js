/**********************
 🌾 糙Chill - 終極穩定版 v1
**********************/

const sound = {
  flip: new Audio("audio/flip.mp3"),
  match: new Audio("audio/match.mp3"),
  wrong: new Audio("audio/wrong.mp3"),
  bgm: new Audio("audio/bgm.mp3")
};

// 🎵 BGM
sound.bgm.loop = true;
sound.bgm.volume = 0.3;

// 🔓 解鎖音效（必須）
let unlocked = false;

document.addEventListener("click", () => {
  if (unlocked) return;
  unlocked = true;

  sound.bgm.play().catch(()=>{});
}, { once: true });

/**********************
 🔊 安全播放
**********************/
function play(a){
  if (!unlocked) return;

  const c = a.cloneNode();
  c.currentTime = 0;
  c.play().catch(e=>{
    console.log("audio blocked:", e);
  });
}

/**********************
 🎮 遊戲狀態
**********************/
let first = null;
let lock = false;

/**********************
 🎴 翻牌
**********************/
window.flip = function(card){

  if (lock || card.classList.contains("matched")) return;
  if (first === card) return;

  play(sound.flip);

  card.classList.add("flipped");

  if (!first){
    first = card;
    return;
  }

  lock = true;

  if (first.dataset.pair === card.dataset.pair){

    play(sound.match);

    const name = first.dataset.pair;

    setTimeout(()=>{

      first.classList.add("matched");
      card.classList.add("matched");

      showInfo(name);
      checkWin(); // 🔥 加這行（判斷結束）

      first = null;
      lock = false;

    }, 200);

  } else {

    play(sound.wrong);

    setTimeout(()=>{

      first.classList.remove("flipped");
      card.classList.remove("flipped");

      first = null;
      lock = false;

    }, 500);
  }
};

/**********************
 🌾 彈窗
**********************/
function showInfo(name){

  const modal = document.getElementById("modal");
  const title = document.getElementById("riceTitle");
  const text = document.getElementById("riceText");

  if (!modal) return;

  title.innerText = name;

  const riceInfo = {
    "越光米":"日本高級米種，口感黏Q細緻。",
    "台梗9號":"台灣優質白米。",
    "圓糯米":"適合甜點與麻糬。",
    "黑糯米":"富含花青素。",
    "白米":"最常見主食。",
    "糙米":"保留麩皮與胚芽，營養完整。",
    "胚芽米":"介於白米與糙米之間。",
    "泰國米":"修長米粒、淡雅香氣。",
    "稻穗":"稻作原型。"
  };

  text.innerText = riceInfo[name] || "";

  modal.style.display = "flex";
}

/**********************
 🏁 結算判斷（修好版本）
**********************/
function checkWin(){

  const remaining = document.querySelectorAll(".card:not(.matched)");

  if (remaining.length === 0){
    setTimeout(showEndScreen, 500);
  }
}

/**********************
 🎉 結算畫面 + 稻穗
**********************/
function showEndScreen(){

  const end = document.getElementById("endScreen");
  if (!end) return;

  end.style.display = "flex";

  startRain();
}

/**********************
 🌾 稻穗動畫
**********************/
function startRain(){

  const container = document.getElementById("grainContainer");
  if (!container) return;

  const interval = setInterval(()=>{

    const g = document.createElement("div");
    g.className = "grain";
    g.innerText = "🌾";

    g.style.left = Math.random() * 100 + "vw";
    g.style.animationDuration = (2 + Math.random()*3) + "s";
    g.style.fontSize = (16 + Math.random()*10) + "px";

    container.appendChild(g);

    setTimeout(()=>g.remove(), 5000);

  }, 200);

  setTimeout(()=>clearInterval(interval), 10000);
}

/**********************
 🏠 回首頁
**********************/
function goHome(){
  location.href = "index.html";
}

document.addEventListener("DOMContentLoaded", () => {

  // 💡 提示按鈕
  const hint = document.getElementById("hintBtn");
  if (hint){
    hint.onclick = function(){

      const cards = document.querySelectorAll(".card:not(.matched)");
      let map = {};

      cards.forEach(c=>{
        let k = c.dataset.pair;
        map[k] = (map[k] || []).concat(c);
      });

      for (let k in map){
        if (map[k].length === 2){

          map[k][0].style.outline = "3px solid yellow";
          map[k][1].style.outline = "3px solid yellow";

          setTimeout(()=>{
            map[k][0].style.outline = "";
            map[k][1].style.outline = "";
          }, 800);

          return;
        }
      }
    };
  }

  // 🌾 知識彈窗「繼續」
  const continueBtn = document.getElementById("continueBtn");
  const modal = document.getElementById("modal");

  if (continueBtn && modal){
    continueBtn.onclick = function(){
      modal.style.display = "none";
    };
  }

});

document.addEventListener("DOMContentLoaded", () => {

  const restartBtn = document.getElementById("restartBtn");

  if (restartBtn){
    restartBtn.onclick = () => {

      // 🔥 重置最乾淨方式（比 reload 更穩）
      document.querySelectorAll(".card").forEach(c=>{
        c.classList.remove("flipped", "matched");
      });

      // 🔥 重置遊戲狀態
      if (typeof first !== "undefined") first = null;
      if (typeof lock !== "undefined") lock = false;

      // 🔥 關閉彈窗
      const modal = document.getElementById("modal");
      if (modal) modal.style.display = "none";

    };
  }

});