const riceData = [
  {name:"越光米", img:"images/rice/koshihikari.jpg"},
  {name:"台梗9號", img:"images/rice/taiwan_tk9.jpg"},
  {name:"圓糯米", img:"images/rice/glutinous_white.jpg"},
  {name:"黑糯米", img:"images/rice/black_glutinous.jpg"},
  {name:"白米", img:"images/rice/white_rice.jpg"},
  {name:"糙米", img:"images/rice/brown_rice.jpg"},
  {name:"胚芽米", img:"images/rice/germ_rice.jpg"},
  {name:"泰國米", img:"images/rice/thai_rice.jpg"},
  {name:"稻穗", img:"images/rice/rice_panicle.jpg"}
];

let cards=[];

riceData.forEach(r=>{
  cards.push({pair:r.name,type:"text",value:r.name});
  cards.push({pair:r.name,type:"img",value:r.img});
});

cards.sort(()=>Math.random()-0.5);

window.addEventListener("DOMContentLoaded",()=>{

  const board=document.getElementById("board");

  cards.forEach(c=>{

    const div=document.createElement("div");
    div.className="card";
    div.dataset.pair=c.pair;

    div.innerHTML=`
      <div class="front">?</div>
      <div class="back">
        ${c.type==="text"?c.value:`<img src="${c.value}">`}
      </div>
    `;

    div.onclick=()=>window.flip(div);

    board.appendChild(div);
  });

});