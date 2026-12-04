export default function loadAbout() {
    const content = document.querySelector('#content');

    const about = document.createElement('div');
    about.classList.add('about');

    const heading = document.createElement('h1');
    heading.textContent = 'Hakkımızda';

    const story = document.createElement('p');
    story.textContent =
        'Ciğerci Patır, yıllardır aynı tarifle, her sabah taze gelen ciğeri ustalıkla hazırlayarak misafirlerine sunuyor.';

    const contactTitle = document.createElement('h2');
    contactTitle.textContent = 'İletişim';

    const phone = document.createElement('p');
    phone.textContent = 'Telefon: 0 (555) 000 00 00';

    const address = document.createElement('p');
    address.textContent = 'Adres: Örnek Mah. Lezzet Sok. No: 1';

    about.append(heading, story, contactTitle, phone, address);
    content.append(about);
}
