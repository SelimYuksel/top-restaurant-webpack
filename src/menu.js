const menuItems = [
    { name: 'Ciğer Dürüm', description: 'Lavaşa sarılı Arnavut ciğeri, soğan ve maydanoz', price: '180 ₺' },
    { name: 'Porsiyon Ciğer', description: 'Közde biber, domates ve sıcak lavaş ile', price: '260 ₺' },
    { name: 'Yarım Porsiyon Ciğer', description: 'Küçük iştahlar için', price: '160 ₺' },
    { name: 'Ayran', description: 'Yayık ayranı', price: '40 ₺' },
    { name: 'Şalgam', description: 'Acılı veya acısız', price: '40 ₺' },
];

function createMenuItem({ name, description, price }) {
    const item = document.createElement('article');
    item.classList.add('menu-item');

    const title = document.createElement('h3');
    title.textContent = name;

    const desc = document.createElement('p');
    desc.textContent = description;

    const priceTag = document.createElement('span');
    priceTag.classList.add('price');
    priceTag.textContent = price;

    item.append(title, desc, priceTag);
    return item;
}

export default function loadMenu() {
    const content = document.querySelector('#content');

    const menu = document.createElement('div');
    menu.classList.add('menu');

    const heading = document.createElement('h1');
    heading.textContent = 'Menü';

    const list = document.createElement('div');
    list.classList.add('menu-list');
    menuItems.forEach((menuItem) => list.append(createMenuItem(menuItem)));

    menu.append(heading, list);
    content.append(menu);
}
