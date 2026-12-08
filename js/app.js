function createCard(singer) {
    const article = document.createElement("article");

    const title = document.createElement("h2");
    title.textContent = singer.name;

    const desc = document.createElement("p");
    desc.textContent = singer.description;

    const img = document.createElement("img");
    img.src = singer.pic;
    img.alt = singer.name;
    img.width = 200;
    img.height = 200;

    article.appendChild(title);
    article.appendChild(desc);
    article.appendChild(img);

    return article;
}
function renderSingers(list) {
    const container = document.getElementById("singersContainer");
    container.replaceChildren();

    list.forEach((singer) => {
        const card = createCard(singer);
        container.appendChild(card);
    });
}

renderSingers(singers);
const femaleBtn = document.getElementById("femaleBtn");

femaleBtn.addEventListener("click", () => {
    const females = singers.filter((singer) => singer.gentar === "female");
    renderSingers(females);
});
const allBtn = document.getElementById("allBtn");

allBtn.addEventListener("click", () => {
    renderSingers(singers);
});

const maleBtn = document.getElementById("maleBtn");

maleBtn.addEventListener("click", () => {
    const males = singers.filter((singer) => singer.gentar === "male");
    renderSingers(males);
});
const currentYear = new Date().getFullYear();

const under30Btn = document.getElementById("under30Btn");

under30Btn.addEventListener("click", () => {
    const young = singers.filter((singer) => currentYear - singer.year < 30);
    renderSingers(young);
});
const femaleUnder30Btn = document.getElementById("femaleUnder30Btn");

femaleUnder30Btn.addEventListener("click", () => {
    const youngFemales = singers.filter((singer) =>
        singer.gentar === "female" && currentYear - singer.year < 30
    );
    renderSingers(youngFemales);
});

const maleUnder30Btn = document.getElementById("maleUnder30Btn");

maleUnder30Btn.addEventListener("click", () => {
    const youngMales = singers.filter((singer) =>
        singer.gentar === "male" && currentYear - singer.year < 30
    );
    renderSingers(youngMales);
});