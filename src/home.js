function createCta(text, tab) {
    const button = document.createElement('button');
    button.classList.add('cta');
    button.dataset.tab = tab;
    button.textContent = text;
    return button;
}

export default function loadHome() {
    const content = document.querySelector("#content");

    const home = document.createElement('div');
    home.classList.add('home');

    // Hero: full-screen top section

    const hero = document.createElement('section');
    hero.classList.add('hero');

    const eyebrow = document.createElement('p');
    eyebrow.classList.add('eyebrow');
    eyebrow.textContent = 'Lokum gibi Arnavut ciğeri';

    const heading = document.createElement('h1');
    heading.textContent = 'Ciğerci Patır';

    const divider = document.createElement('span');
    divider.classList.add('divider');

    const tagline = document.createElement('p');
    tagline.classList.add('tagline');
    tagline.textContent = 'Günlük taze ciğer, közde biber ve sıcak lavaşla geleneksel lezzeti sofranıza getiriyoruz.';

    const ctas = document.createElement('div');
    ctas.classList.add('ctas');
    ctas.append(createCta('Menüyü Keşfet', 'menu'), createCta('Hakkımızda', 'about'));

    // Working hours and address: strip at the bottom of the hero

    const info = document.createElement('div');
    info.classList.add('info');

    const hoursBlock = document.createElement('div');
    const hoursTitle = document.createElement('h2');
    hoursTitle.textContent = 'Çalışma Saatleri';
    const hours = document.createElement('p');
    hours.textContent = 'Her gün 10:00 - 22:00';
    hoursBlock.append(hoursTitle, hours);

    const addressBlock = document.createElement('div');
    const addressTitle = document.createElement('h2');
    addressTitle.textContent = 'Adres';
    const address = document.createElement('p');
    address.textContent = 'Örnek Mah. Lezzet Sok. No: 1';
    addressBlock.append(addressTitle, address);

    info.append(hoursBlock, addressBlock);

    hero.append(eyebrow, heading, divider, tagline, ctas, info);

    home.append(hero);
    content.append(home);
}
