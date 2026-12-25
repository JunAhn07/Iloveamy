/* =========================================================
   PAGE TRANSITIONS
========================================================= */

document.querySelectorAll("a").forEach(function (link) {

    // only apply to internal page links (same site), skip anchors/external links
    const isSameSite = link.hostname === window.location.hostname;
    const isAnchor = link.getAttribute("href") && link.getAttribute("href").startsWith("#");

    if (isSameSite && !isAnchor) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const destination = this.href;

            document.body.classList.add("fade-out");

            setTimeout(function () {

                window.location.href = destination;

            }, 400);

        });

    }

});


/* =========================================================
   REASONS I LOVE YOU
========================================================= */

const reasonButton = document.getElementById("reasonButton");
const reasonText = document.getElementById("reasonText");

// Placeholder reasons 
const reasons = [
    "The way you smile makes my whole day brighter.",
    "You make even the most boring days fun.",
    "Your eyes are something I can look into forever.",
    "You somehow know how to always make me feel better.",
    "The way your eyes light up when you see me makes my heart melt.",
    "You're kind to me even when you don't have to.",
    "Pastel purple tulips will forever remind me of you.",
    "You always make your hugs feel so good.",
    "You never let me feel bad about myself.",
    "The way you tell me that you like something is so cute.",
    "You make ordinary moments feel like important memories.",
    "You support me through all my lowest moments.",
    "Your voice is as sweet as candy.",
    "You're effortlessly the funniest person I know.",
    "I love how excited you get over the smallest things.",
    "You make me want to always be a better person for you.",
    "I love the way you always listen to my interests.",
    "You make eating food with you taste so much better.",
    "Every colour in the world seems brighter with you.",
    "You're both perfect on the inside and outside.",
    "You're my Ae-sun to my Gwak-sik.",
    "I love the way you get me hard.",
    "I love the way you always play games with me.",
    "You always make me feel seen.",
    "I love the way you always ask me what I think too.",
    "You look beautiful no matter the day.",
    "Your presence is enough to light up my mood.",
    "You love the parts of me that I can't love about myself.", 
    "You care for me more then anyone else ever.",
    "I love how you're good at league.",
    "I love how appreciative you are of the things I do for you.",
    "I love the way you make creampies feel so good.",
    "You make playing 2v8 so fun.",
    "You make me excited for our future.",
    "You're like the light at the end of my tunnel.",
    "I love ending the day off by relaxing in call with you.",
    "You always make me look better in public.",
];

let reasonPool = [];
let lastReason = null;
let reasonsShown = 0;

function shuffle(array) {

    const copy = array.slice();

    for (let i = copy.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copy[i], copy[j]] = [copy[j], copy[i]];

    }

    return copy;

}

function refillReasonPool() {

    reasonPool = shuffle(reasons);

    // avoid immediately repeating the last reason shown across a reshuffle
    if (reasonPool.length > 1 && reasonPool[reasonPool.length - 1] === lastReason) {

        const swapIndex = Math.floor(Math.random() * (reasonPool.length - 1));

        [reasonPool[reasonPool.length - 1], reasonPool[swapIndex]] =
            [reasonPool[swapIndex], reasonPool[reasonPool.length - 1]];

    }

    reasonsShown = 0;

}

if (reasonButton && reasonText) {

    reasonButton.addEventListener("click", function () {

        if (reasonPool.length === 0) {
            refillReasonPool();
        }

        const nextReason = reasonPool.pop();

        lastReason = nextReason;

        reasonsShown++;

        reasonText.classList.remove("pop");

        void reasonText.offsetWidth; // restart animation

        reasonText.textContent = nextReason;

        reasonText.classList.add("pop");

        reasonButton.textContent = "Give me another reason ♡";

    });

}


/* =========================================================
   HOME PAGE
========================================================= */

const loveButton = document.getElementById("loveButton");
const secretMessage = document.getElementById("secretMessage");
const enterButton = document.getElementById("enterButton");

if (loveButton) {

    loveButton.addEventListener("click", function () {

        if (secretMessage) {
            secretMessage.classList.add("show");
        }

        loveButton.textContent = "♡ I love you ♡";

        if (enterButton) {

            setTimeout(function () {

                enterButton.classList.remove("hidden");

            }, 700);

        }

    });

}


/* =========================================================
   PHOTO GALLERY
========================================================= */

const photoCards = document.querySelectorAll(".photo-card");

const imageModal = document.getElementById("imageModal");

const modalImage = document.getElementById("modalImage");

const closeModal = document.getElementById("closeModal");


photoCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const image = card.querySelector("img");

        if (!image || !imageModal || !modalImage) {
            return;
        }

        modalImage.src = image.src;

        modalImage.alt = image.alt;

        imageModal.classList.add("show");

    });

});


if (closeModal) {

    closeModal.addEventListener("click", function () {

        imageModal.classList.remove("show");

    });

}


if (imageModal) {

    imageModal.addEventListener("click", function (event) {

        if (event.target === imageModal) {

            imageModal.classList.remove("show");

        }

    });

}


/* =========================================================
   OPEN WHEN LETTERS
========================================================= */

const envelopes = document.querySelectorAll(".envelope");

const letterModal = document.getElementById("letterModal");

const letterTitle = document.getElementById("letterTitle");

const letterMessage = document.getElementById("letterMessage");

const closeLetter = document.getElementById("closeLetter");


envelopes.forEach(function (envelope) {

    envelope.addEventListener("click", function () {

        const title = envelope.dataset.title;

        const message = envelope.dataset.message;

        if (!letterModal) {
            return;
        }

        if (letterTitle) {
            letterTitle.textContent = title;
        }

        if (letterMessage) {
            letterMessage.textContent = message;
        }

        letterModal.classList.add("show");

    });

});


if (closeLetter) {

    closeLetter.addEventListener("click", function () {

        letterModal.classList.remove("show");

    });

}


if (letterModal) {

    letterModal.addEventListener("click", function (event) {

        if (event.target === letterModal) {

            letterModal.classList.remove("show");

        }

    });

}


/* =========================================================
   ESCAPE KEY
========================================================= */

document.addEventListener("keydown", function (event) {

    if (event.key !== "Escape") {
        return;
    }

    if (imageModal) {
        imageModal.classList.remove("show");
    }

    if (letterModal) {
        letterModal.classList.remove("show");
    }

});


/* =========================================================
   SURPRISE
========================================================= */

const surpriseButton = document.getElementById("surpriseButton");

const surpriseMessage = document.getElementById("surpriseMessage");

const confettiContainer = document.getElementById("confetti");


if (surpriseButton) {

    surpriseButton.addEventListener("click", function () {

        surpriseButton.classList.add("hidden");

        const clickText = document.querySelector(".click-text");

        if (clickText) {
            clickText.classList.add("hidden");
        }

        if (surpriseMessage) {

            surpriseMessage.classList.remove("hidden");

        }

        createConfetti();

    });

}


/* =========================================================
   CONFETTI
========================================================= */

function createConfetti() {

    if (!confettiContainer) {
        return;
    }

    const numberOfPieces = 80;

    for (let i = 0; i < numberOfPieces; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti-piece");

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.width =
            Math.random() * 8 + 5 + "px";

        piece.style.height =
            Math.random() * 8 + 5 + "px";

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        confettiContainer.appendChild(piece);

        setTimeout(function () {

            piece.remove();

        }, 5000);

    }
}

/* =========================================================
   MUSIC PLAYER
   All audio and cover files are in the repository root.
========================================================= */

const musicSongs = [
    {
        title: "Heart to Heart",
        artist: "When 2 become 1",
        audio: "song1.mp3",
        cover: "song-cover-1.jpg"
    },
    {
        title: "Kiss me",
        artist: "Favourite hello",
        audio: "song2.mp3",
        cover: "song-cover-2.jpg"
    },
    {
        title: "Apocalypse",
        artist: "For my 예림",
        audio: "song3.mp3",
        cover: "song-cover-3.jpg"
    }
];

const musicAudio = document.getElementById("audioPlayer");
const musicCover = document.getElementById("albumCover");
const musicTitle = document.getElementById("songTitle");
const musicArtist = document.getElementById("songArtist");
const musicPlayButton = document.getElementById("playButton");
const musicPreviousButton = document.getElementById("previousButton");
const musicNextButton = document.getElementById("nextButton");
const musicProgress = document.getElementById("progressBar");
const musicCurrentTime = document.getElementById("currentTime");
const musicDuration = document.getElementById("duration");
const musicPlaylist = document.getElementById("playlist");
const musicFavouriteButton = document.getElementById("favouriteButton");
const musicShuffleButton = document.getElementById("shuffleButton");
const musicRepeatButton = document.getElementById("repeatButton");
const musicStatus = document.getElementById("playingIndicator");
const musicTrackCount = document.getElementById("trackCount");

let musicIndex = 0;
let musicShuffle = false;
let musicRepeat = false;
let musicFavourites = new Set();

function musicFormatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);

    return `${minutes}:${String(remainder).padStart(2, "0")}`;
}

function musicRenderPlaylist() {
    if (!musicPlaylist || !musicAudio) return;

    musicPlaylist.replaceChildren();

    musicSongs.forEach((song, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "playlist-track";

        const isCurrent = index === musicIndex;
        button.classList.toggle("active", isCurrent);

        const cover = document.createElement("img");
        cover.src = song.cover;
        cover.alt = "";
        cover.loading = "lazy";

        const details = document.createElement("span");
        details.className = "playlist-track-details";

        const title = document.createElement("strong");
        title.textContent = song.title;

        const artist = document.createElement("small");
        artist.textContent = song.artist;

        const symbol = document.createElement("span");
        symbol.className = "track-symbol";
        symbol.textContent = isCurrent && !musicAudio.paused ? "♫" : "♡";

        details.append(title, artist);
        button.append(cover, details, symbol);

        button.addEventListener("click", () => {
            musicLoadSong(index);
            musicPlay();
        });

        musicPlaylist.appendChild(button);
    });

    if (musicTrackCount) {
        musicTrackCount.textContent = `${musicSongs.length} songs ♡`;
    }
}

function musicUpdateFavourite() {
    if (!musicFavouriteButton) return;

    const active = musicFavourites.has(musicIndex);

    musicFavouriteButton.classList.toggle("is-favourite", active);
    musicFavouriteButton.setAttribute("aria-pressed", String(active));
    musicFavouriteButton.textContent = active ? "♥" : "♡";
}

function musicLoadSong(index) {
    if (!musicAudio || musicSongs.length === 0) return;

    musicIndex = (index + musicSongs.length) % musicSongs.length;

    const song = musicSongs[musicIndex];

    musicAudio.src = song.audio;
    musicCover.src = song.cover;
    musicCover.alt = `Cover art for ${song.title}`;
    musicTitle.textContent = song.title;
    musicArtist.textContent = song.artist;

    musicProgress.value = 0;
    musicCurrentTime.textContent = "0:00";
    musicDuration.textContent = "0:00";

    musicUpdateFavourite();
    musicRenderPlaylist();
}

async function musicPlay() {
    if (!musicAudio) return;

    try {
        await musicAudio.play();
    } catch (error) {
        console.error("Unable to play this song:", error);

        if (musicStatus) {
            musicStatus.textContent = "CHECK AUDIO FILE";
        }
    }
}

function musicTogglePlay() {
    if (!musicAudio) return;

    if (musicAudio.paused) {
        musicPlay();
    } else {
        musicAudio.pause();
    }
}

function musicNext() {
    if (musicSongs.length === 0) return;

    if (musicShuffle && musicSongs.length > 1) {
        let nextIndex;

        do {
            nextIndex = Math.floor(Math.random() * musicSongs.length);
        } while (nextIndex === musicIndex);

        musicLoadSong(nextIndex);
    } else {
        musicLoadSong(musicIndex + 1);
    }

    musicPlay();
}

function musicPrevious() {
    if (!musicAudio) return;

    if (musicAudio.currentTime > 3) {
        musicAudio.currentTime = 0;
        return;
    }

    musicLoadSong(musicIndex - 1);
    musicPlay();
}

/* Run only on the page that contains the music player. */

if (
    musicAudio &&
    musicCover &&
    musicTitle &&
    musicArtist &&
    musicPlayButton &&
    musicPreviousButton &&
    musicNextButton &&
    musicProgress
) {
    musicLoadSong(0);

    musicPlayButton.addEventListener("click", musicTogglePlay);
    musicNextButton.addEventListener("click", musicNext);
    musicPreviousButton.addEventListener("click", musicPrevious);

    musicAudio.addEventListener("play", () => {
        musicPlayButton.textContent = "Ⅱ";
        musicPlayButton.setAttribute("aria-label", "Pause music");

        if (musicStatus) musicStatus.textContent = "NOW PLAYING";

        musicRenderPlaylist();
    });

    musicAudio.addEventListener("pause", () => {
        musicPlayButton.textContent = "▶";
        musicPlayButton.setAttribute("aria-label", "Play music");

        if (musicStatus) musicStatus.textContent = "PAUSED";

        musicRenderPlaylist();
    });

    musicAudio.addEventListener("loadedmetadata", () => {
        musicDuration.textContent = musicFormatTime(musicAudio.duration);
    });

    musicAudio.addEventListener("timeupdate", () => {
        if (!Number.isFinite(musicAudio.duration) || musicAudio.duration <= 0) {
            return;
        }

        musicProgress.value =
            (musicAudio.currentTime / musicAudio.duration) * 100;

        musicCurrentTime.textContent =
            musicFormatTime(musicAudio.currentTime);

        musicDuration.textContent =
            musicFormatTime(musicAudio.duration);
    });

    musicProgress.addEventListener("input", () => {
        if (Number.isFinite(musicAudio.duration) && musicAudio.duration > 0) {
            musicAudio.currentTime =
                (Number(musicProgress.value) / 100) * musicAudio.duration;
        }
    });

    musicAudio.addEventListener("ended", () => {
        if (musicRepeat) {
            musicAudio.currentTime = 0;
            musicPlay();
        } else {
            musicNext();
        }
    });

    musicAudio.addEventListener("error", () => {
        if (musicStatus) musicStatus.textContent = "AUDIO FILE NOT FOUND";
    });

    musicCover.addEventListener("error", () => {
        musicCover.alt = "Cover image could not be loaded";
    });

    if (musicFavouriteButton) {
        musicFavouriteButton.addEventListener("click", () => {
            if (musicFavourites.has(musicIndex)) {
                musicFavourites.delete(musicIndex);
            } else {
                musicFavourites.add(musicIndex);
            }

            musicUpdateFavourite();
        });
    }

    if (musicShuffleButton) {
        musicShuffleButton.addEventListener("click", () => {
            musicShuffle = !musicShuffle;

            musicShuffleButton.classList.toggle("is-active", musicShuffle);
            musicShuffleButton.setAttribute(
                "aria-pressed",
                String(musicShuffle)
            );
        });
    }

    if (musicRepeatButton) {
        musicRepeatButton.addEventListener("click", () => {
            musicRepeat = !musicRepeat;

            musicRepeatButton.classList.toggle("is-active", musicRepeat);
            musicRepeatButton.setAttribute(
                "aria-pressed",
                String(musicRepeat)
            );
        });
    }

    musicRenderPlaylist();
}

/* =========================================================
   HOW WELL DO YOU KNOW ME?
========================================================= */


const questions = [
    {
        question: "What's my favourite colour?",
        options: ["Black", "Blue", "Green", "Red"],
        answer: 0,
        note: "Of course! It's the only colour I wear!."
    },
    {
        question: "Where did we first meet?",
        options: ["School", "Online", "Through friends", "A cafe"],
        answer: 0,
        note: "The best thing that ever happened to me."
    },
    {
        question: "What food do I love getting with you?",
        options: ["KBBQ", "Ramen", "Pasta", "Sushi"],
        answer: 1,
        note: "Gotta collect points!"
    },
    {
        question: "What embarrassing thing happened on our first date?",
        options: ["Spilled my drink", "Stuttered", "Sweaty hands", "Blushed too hard"],
        answer: 2,
        note: "Don't laugh!"
    },
    {
        question: "What's the first thing I noticed about you?",
        options: ["Your smile", "Your laugh", "Your eyes", "Your kindness"],
        answer: 2,
        note: "And I still can't get over it."
    },
    {
        question: "What game did I reach my highest rank in?",
        options: ["Fortnite", "Valorant", "Overwatch", "League"],
        answer: 0,
        note: "A trick question!!."
    },
    {
        question: "Which of these sports did I never play?",
        options: ["Golf", "Soccer", "Hockey", "Track and Field"],
        answer: 2,
        note: "Another tricky question!!."
    },
    {
        question: "How many years of cooking classes did I take?",
        options: ["1 year", "2 years", "3 years", "4 years"],
        answer: 2,
        note: "Am I like Gordon Ramsey!"
    },
];

// Messages shown at the end, depending on her score
const results = {
    perfect: "A perfect score! You know me better than anyone. I love you so much ♡",
    good: "So close! You know me really well, and I love you even more for it ♡",
    low: "Okay, we have some catching up to do. Good thing we have forever ♡"
};

(function () {

    const playBox = document.getElementById("quizPlay");

    if (!playBox) {
        return;
    }

    const resultBox = document.getElementById("quizResult");
    const bar = document.getElementById("quizBar");
    const countEl = document.getElementById("quizCount");
    const questionEl = document.getElementById("quizQuestion");
    const optionsEl = document.getElementById("quizOptions");
    const feedbackEl = document.getElementById("quizFeedback");
    const nextButton = document.getElementById("quizNext");
    const scoreEl = document.getElementById("quizScore");
    const messageEl = document.getElementById("quizMessage");
    const restartButton = document.getElementById("quizRestart");

    let current = 0;
    let score = 0;

    function showQuestion() {

        const q = questions[current];

        countEl.textContent = "Question " + (current + 1) + " of " + questions.length;
        bar.style.width = (current / questions.length) * 100 + "%";
        questionEl.textContent = q.question;
        feedbackEl.textContent = "";
        nextButton.classList.add("hidden");
        optionsEl.innerHTML = "";

        q.options.forEach(function (text, i) {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "quiz-option";
            button.textContent = text;

            button.addEventListener("click", function () {
                answer(i);
            });

            optionsEl.appendChild(button);

        });

    }

    function answer(chosen) {

        const q = questions[current];
        const buttons = optionsEl.querySelectorAll(".quiz-option");

        buttons.forEach(function (button, i) {

            button.disabled = true;

            if (i === q.answer) {
                button.classList.add("correct");
            } else if (i === chosen) {
                button.classList.add("wrong");
            }

        });

        if (chosen === q.answer) {

            score++;

            feedbackEl.textContent = "Correct! ♡ " + (q.note || "");

        } else {

            feedbackEl.textContent =
                "Not quite... it was " + q.options[q.answer] + ". " + (q.note || "");

        }

        nextButton.textContent =
            current === questions.length - 1 ? "See results ♡" : "Next →";

        nextButton.classList.remove("hidden");

    }

    function showResult() {

        playBox.classList.add("hidden");
        resultBox.classList.remove("hidden");

        scoreEl.textContent = score + " / " + questions.length;

        if (score === questions.length) {

            messageEl.textContent = results.perfect;

            if (typeof createConfetti === "function") {
                createConfetti();
            }

        } else if (score >= questions.length / 2) {

            messageEl.textContent = results.good;

        } else {

            messageEl.textContent = results.low;

        }

    }

    nextButton.addEventListener("click", function () {

        current++;

        if (current < questions.length) {
            showQuestion();
        } else {
            showResult();
        }

    });

    restartButton.addEventListener("click", function () {

        current = 0;
        score = 0;

        resultBox.classList.add("hidden");
        playBox.classList.remove("hidden");

        showQuestion();

    });

    showQuestion();

})();

/* =========================================================
   CHRISTMAS SNOW
========================================================= */

(function () {

    const snow = document.getElementById("snow");

    if (!snow) {
        return;
    }

    const flakes = 45;

    for (let i = 0; i < flakes; i++) {

        const flake = document.createElement("span");

        flake.className = "snowflake";
        flake.textContent = "❄";

        flake.style.left = Math.random() * 100 + "%";
        flake.style.fontSize = 10 + Math.random() * 14 + "px";
        flake.style.opacity = 0.5 + Math.random() * 0.4;
        flake.style.animationDuration = 8 + Math.random() * 9 + "s";
        flake.style.animationDelay = "-" + Math.random() * 15 + "s";
        flake.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");

        snow.appendChild(flake);

    }

})();
