let typingInterval = null;

function typeText(el, text, speed = 50, begin = false) {
    if (typingInterval) {
        clearInterval(typingInterval);
        typingInterval = null;
    }

    el.textContent = "";
    let i = 0;
    let finished = false;

    const skip = () => {
        if (!finished) {
            el.textContent = text;
            clearInterval(typingInterval);
            finished = true;
            if (begin === true) {
                document.getElementById("btn").style.display = "flex";
            }
        }
        el.removeEventListener("click", skip);
    };

    typingInterval = setInterval(() => {
        el.textContent += text[i];
        i++;
        if (i >= text.length) {
            finished = true;
            clearInterval(typingInterval);
            el.removeEventListener("click", skip);
            if (begin === true) {
                document.getElementById("btn").style.display = "flex";
            }
        }
    }, speed);

    el.addEventListener("click", skip);
}

const text = document.getElementById("text");

async function getCity() {
    const res = await fetch("https://ip-api.com/json/");
    const data = await res.json();
    return data.city;

}

(async () => {
    const city = await getCity() || "a faraway land";
    typeText(text, `Ah... I sense that a new viewer has joined us. A new farmer from... ${city}? Welcome, welcome!`, 50, true);
})();

const button = document.getElementById("btn");
const image = document.getElementById("fortune");

const messages = [
    "The spirits are very displeased today. They will do their best to make your life difficult.",
    "The spirits are very displeased today. They will do their best to make your life difficult.",
    "The spirits are somewhat mildly perturbed today. Luck will not be on your side.",
    "The spirits are somewhat annoyed today. Luck will not be on your side.",
    "This is rare. The spirits feel absolutely neutral today.",
    "The spirits feel neutral today. The day is in your hands.",
    "The spirits are in good humor today. I think you'll have a little extra luck.",
    "The spirits are very happy today! They will do their best to shower everyone with good fortune.",
    "The spirits are very happy today! They will do their best to shower everyone with good fortune."
];

const images = [
    "img/luck/LuckSkullMin.gif",
    "img/luck/LuckSkull.gif",
    "img/luck/LuckBat.gif",
    "img/luck/LuckBat.gif",
    "img/luck/LuckSwirlingLights.gif",
    "img/luck/LuckSwirlingLights.gif",
    "img/luck/LuckPyramid.gif",
    "img/luck/LuckStar.gif",
    "img/luck/LuckStarMax.gif"
]

button.addEventListener("click", () => {
    const index = Math.floor(Math.random() * messages.length);
    const message = messages[index];
    const imageLuck = images[index];
    image.setAttribute("src", imageLuck);
    if (!image.classList.contains("fortune")) {
        image.classList += " fortune";
    } else {
        image.classList.remove("fortune");
        void image.offsetWidth;
        image.classList += " fortune";
    }
    typeText(text, message, 50, false);
    button.remove();
});