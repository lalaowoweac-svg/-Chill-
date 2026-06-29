
const cardsData = [

    // 白米
    { id: "white", text: "白米" },
    { id: "white", img: "img/white.png" },

    // 糙米
    { id: "brown", text: "糙米" },
    { id: "brown", img: "img/brown.png" },

    // 胚芽
    { id: "germ", text: "胚芽米" },
    { id: "germ", img: "img/germ.png" },

    // 越光米
    { id: "koshihikari", text: "越光米" },
    { id: "koshihikari", img: "img/koshihikari.png" },

    // 台梗九號
    { id: "tkg9", text: "台梗九號" },
    { id: "tkg9", img: "img/tkg9.png" },

    // 圓糯米
    { id: "glutinous", text: "圓糯米" },
    { id: "glutinous", img: "img/glutinous.png" },

    // 黑糯米
    { id: "blackglutinous", text: "黑糯米" },
    { id: "blackglutinous", img: "img/blackglutinous.png" },

    // 泰國米
    { id: "thai", text: "泰國米" },
    { id: "thai", img: "img/thai.png" },

    // 稻穗
    { id: "riceplant", text: "稻穗" },
    { id: "riceplant", img: "img/riceplant.png" }
];

function shuffle(a) {
    return a.sort(() => Math.random() - 0.5);
}