// Every entry is one page of the menu book.
// Two pages make one leaf (sheet): front = right page, back = left page.
const menuPages = [
    { type: 'cover' },
    {
        type: 'text',
        title: 'Hoş Geldiniz',
        paragraphs: [
            '1945’ten bu yana aynı ocak, aynı tarif.',
            'Ciğerlerimiz her sabah taze gelir, siparişiniz geldiğinde doğranır ve kor ateşte pişirilir.',
            'Afiyet olsun.',
        ],
    },
    {
        type: 'section',
        title: 'Ciğerler',
        items: [
            { name: 'Porsiyon Ciğer', description: 'Közde biber, domates ve sıcak lavaş ile', price: '260 ₺' },
            { name: 'Yarım Porsiyon', description: 'Küçük iştahlar için', price: '160 ₺' },
            { name: 'Kuzu Ciğer Şiş', description: 'Kuyruk yağı arasında, kömür ateşinde', price: '290 ₺' },
            { name: 'Arnavut Ciğeri', description: 'Unlanıp kızartılmış, soğan piyazı ile', price: '240 ₺' },
        ],
    },
    {
        type: 'section',
        title: 'Dürümler',
        items: [
            { name: 'Ciğer Dürüm', description: 'Lavaşa sarılı ciğer, soğan ve maydanoz', price: '180 ₺' },
            { name: 'Acılı Dürüm', description: 'Pul biber ve isotla', price: '190 ₺' },
            { name: 'Duble Dürüm', description: 'İki kat ciğer, bol yeşillik', price: '250 ₺' },
            { name: 'Yarım Ekmek Ciğer', description: 'Odun fırınından taze ekmekle', price: '170 ₺' },
        ],
    },
    {
        type: 'section',
        title: 'Yanında',
        items: [
            { name: 'Çoban Salata', description: 'Domates, salatalık, biber, soğan', price: '80 ₺' },
            { name: 'Közlenmiş Biber', description: 'Zeytinyağı ve sarımsakla', price: '60 ₺' },
            { name: 'Soğan Piyazı', description: 'Sumak ve maydanozla', price: '50 ₺' },
            { name: 'Haydari', description: 'Süzme yoğurt, nane, sarımsak', price: '70 ₺' },
        ],
    },
    {
        type: 'section',
        title: 'Tatlılar',
        items: [
            { name: 'Künefe', description: 'Hatay peyniri, bol fıstık', price: '150 ₺' },
            { name: 'Fırın Sütlaç', description: 'Üstü kızarmış, tarçınlı', price: '90 ₺' },
            { name: 'Kabak Tatlısı', description: 'Tahin ve cevizle', price: '100 ₺' },
        ],
    },
    {
        type: 'section',
        title: 'İçecekler',
        items: [
            { name: 'Ayran', description: 'Yayık ayranı', price: '40 ₺' },
            { name: 'Şalgam', description: 'Acılı veya acısız', price: '40 ₺' },
            { name: 'Türk Kahvesi', description: 'Lokum eşliğinde', price: '60 ₺' },
            { name: 'Demli Çay', description: 'İnce belli bardakta', price: '25 ₺' },
        ],
    },
    { type: 'back' },
];

function el(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
}

function createDish({ name, description, price }) {
    const dish = el('li', 'dish');

    const row = el('div', 'dish-row');
    row.append(el('span', 'dish-name', name), el('span', 'dish-dots'), el('span', 'dish-price', price));

    dish.append(row, el('p', 'dish-desc', description));
    return dish;
}

function createPageContent(page, pageNumber) {
    const content = el('div', 'page-content');

    if (page.type === 'cover') {
        content.append(
            el('span', 'cover-since', 'since 1945'),
            el('h2', 'cover-title', 'Ciğerci Patır'),
            el('span', 'cover-divider'),
            el('span', 'cover-label', 'Menü'),
        );
    } else if (page.type === 'back') {
        content.append(
            el('h2', 'cover-title', 'Afiyet olsun'),
            el('span', 'cover-divider'),
            el('span', 'cover-label', 'Her gün 10:00 – 22:00'),
        );
    } else {
        content.append(el('h2', 'page-title', page.title));

        if (page.type === 'text') {
            page.paragraphs.forEach((text) => content.append(el('p', 'page-text', text)));
        } else {
            const list = el('ul', 'dish-list');
            page.items.forEach((item) => list.append(createDish(item)));
            content.append(list);
        }

        content.append(el('span', 'page-number', String(pageNumber)));
    }

    return content;
}

function isCoverType(page) {
    return page.type === 'cover' || page.type === 'back';
}

export default function loadMenu() {
    const content = document.querySelector('#content');

    const menu = el('div', 'menu');
    const book = el('div', 'book');

    // Build the leaves: pages 0+1 -> leaf 0, pages 2+3 -> leaf 1, ...
    const leaves = [];
    for (let i = 0; i < menuPages.length; i += 2) {
        const leaf = el('div', 'leaf');

        const front = el('div', 'face front');
        front.classList.toggle('leather', isCoverType(menuPages[i]));
        front.append(createPageContent(menuPages[i], i));

        const back = el('div', 'face back');
        back.classList.toggle('leather', isCoverType(menuPages[i + 1]));
        back.append(createPageContent(menuPages[i + 1], i + 1));

        leaf.append(front, back);
        book.append(leaf);
        leaves.push(leaf);
    }

    menu.append(book);
    content.append(menu);

    // ---- Page turning ----

    const total = leaves.length;
    let current = 0; // how many leaves are turned to the left
    let zTimer;

    // Turned leaves stack on the left, the rest on the right.
    // The leaf on top of each stack must have the highest z-index.
    function setZIndexes() {
        leaves.forEach((leaf, i) => {
            leaf.style.zIndex = i < current ? i + 1 : total - i;
        });
    }

    function update() {
        leaves.forEach((leaf, i) => leaf.classList.toggle('flipped', i < current));
        setZIndexes();

        book.classList.toggle('closed', current === 0);
        book.classList.toggle('ended', current === total);
    }

    function goTo(target) {
        if (target < 0 || target > total || target === current) return;

        const turningLeaf = target > current ? leaves[current] : leaves[target];
        current = target;
        update();

        // While turning, keep the leaf above both stacks
        turningLeaf.style.zIndex = total + 1;
        clearTimeout(zTimer);
        zTimer = setTimeout(setZIndexes, 900);
    }

    // Mouse / touch: drag left or right, or click the right / left half
    let startX = null;

    book.addEventListener('pointerdown', (event) => {
        startX = event.clientX;
    });

    book.addEventListener('pointerup', (event) => {
        if (startX === null) return;
        const dx = event.clientX - startX;
        startX = null;

        if (dx < -40) goTo(current + 1);
        else if (dx > 40) goTo(current - 1);
        else if (Math.abs(dx) < 6) {
            const rect = book.getBoundingClientRect();
            const middle = rect.left + rect.width / 2;
            goTo(event.clientX > middle ? current + 1 : current - 1);
        }
    });

    book.addEventListener('pointerleave', () => {
        startX = null;
    });

    // Keyboard arrows. The listener removes itself after leaving the menu tab.
    function onKeyDown(event) {
        if (!book.isConnected) {
            document.removeEventListener('keydown', onKeyDown);
            return;
        }
        if (event.key === 'ArrowRight') goTo(current + 1);
        if (event.key === 'ArrowLeft') goTo(current - 1);
    }
    document.addEventListener('keydown', onKeyDown);

    update();
}
