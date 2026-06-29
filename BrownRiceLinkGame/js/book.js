const riceInfo={
  "糙米":"糙米保留麩皮與胚芽，營養價值高。",
  "越光米":"日本高級米種，口感黏Q。",
  "台梗9號":"台灣常見優質白米。",
  "圓糯米":"適合做甜點與粽子。",
  "黑糯米":"富含花青素的紫黑米。",
  "白米":"最常見的精製米。",
  "胚芽米":"保留部分營養的白米。",
  "泰國米":"粒長口感偏鬆。",
  "稻穗":"未去殼的稻作型態。"
};

function checkWin(rice){

  const left=document.querySelectorAll(".card:not(.matched)");

  if(left.length===0){

    document.getElementById("riceTitle").innerText=rice;
    document.getElementById("riceText").innerText=riceInfo[rice]||"介紹準備中";

    document.getElementById("modal").style.display="flex";
  }
}

function closeModal(){
  document.getElementById("modal").style.display="none";
  location.reload(); // 重新玩
}