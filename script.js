// ---------- BULLETS ----------
const boxes = ["todo", "homework", "assessments", "goals", "projects"];

boxes.forEach(key => {
    const el = document.querySelector(`[data-key="${key}"]`);

    let saved = localStorage.getItem(key);
    if (saved) el.innerText = saved;
    else el.innerText = "• ";

    el.addEventListener("input", () => {
        localStorage.setItem(key, el.innerText);
    });

    el.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            document.execCommand("insertText", false, "\n• ");
        }
    });
});

// ---------- CLOCK ----------
function updateClock() {
    const now = new Date();
    const h = now.getHours() % 12;
    const m = now.getMinutes();
    const s = now.getSeconds();

    document.getElementById('hourHand').style.transform = `rotate(${(h + m/60)*30}deg)`;
    document.getElementById('minuteHand').style.transform = `rotate(${(m + s/60)*6}deg)`;
    document.getElementById('secondHand').style.transform = `rotate(${s*6}deg)`;
}
setInterval(updateClock, 1000);
updateClock();

// ---------- RAIN ----------
const rainContainer = document.querySelector('.rain');

for (let i = 0; i < 120; i++) {
    const drop = document.createElement('div');
    drop.classList.add('drop');

    drop.style.left = Math.random() * 100 + 'vw';
    drop.style.animationDuration = (Math.random() * 2 + 2) + 's';
    drop.style.opacity = Math.random();

    rainContainer.appendChild(drop);
}