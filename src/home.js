export default function loadHome() {
    const content = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.textContent = "Ciğerci Patır";

    const tagline = document.createElement("p");
    tagline.textContent = "Lokum gibi Arnavut ciğeri";

    const hours = document.createElement("p");
    hours.textContent = "Her gün saat 10:00-22:00 arası";

    content.append(heading, tagline, hours);
}