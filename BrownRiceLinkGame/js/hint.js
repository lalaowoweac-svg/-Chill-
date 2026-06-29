
function showHint() {

    const cards = Array.from(document.querySelectorAll(".card:not(.removed)"));

    for (let i = 0; i < cards.length; i++) {
        for (let j = i + 1; j < cards.length; j++) {

            if (checkMatch(cards[i], cards[j])) {

                cards[i].classList.add("hint");
                cards[j].classList.add("hint");

                setTimeout(() => {
                    cards[i].classList.remove("hint");
                    cards[j].classList.remove("hint");
                }, 800);

                return;
            }
        }
    }
}