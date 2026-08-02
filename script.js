const music = document.getElementById("music");
const play = document.getElementById("play");
const bar = document.getElementById("bar");

const gift = document.getElementById("gift");
const message = document.getElementById("message");

play.addEventListener("click", () => {

    if (music.paused) {

        music.play();
        play.innerHTML = "⏸";

    } else {

        music.pause();
        play.innerHTML = "▶";

    }

});

music.addEventListener("timeupdate", () => {

    const percent = (music.currentTime / music.duration) * 100;

    if (!isNaN(percent)) {

        bar.style.width = percent + "%";

    }

});

gift.addEventListener("click", () => {

    gift.style.display = "none";

    message.style.display = "block";

    for (let i = 0; i < 40; i++) {

        createHeart();

    }

});

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "💖";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (18 + Math.random() * 22) + "px";

    heart.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 6000);

}

setInterval(createHeart, 700);