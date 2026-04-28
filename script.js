/* =========================================
   1. БАЗА ДАННЫХ (ФИНАЛЬНОЕ НАПОЛНЕНИЕ)
   ========================================= */
const booksData = [
    { 
        id: 1, 
        title: "Краткая история времени", 
        author: "Стивен Уильям Хокинг", 
        category: "Научная", 
        subcategory: "Астрономия", 
        pages: 272, 
        year: 2019, 
        cover: "Твёрдый переплёт", 
        publisher: "АСТ", 
        description: "«Краткая история времени» — культовая научно-популярная книга, изданная тиражом более 10 миллионов экземпляров. В ней знаменитый английский физик-теоретик Стивен Хокинг доступным языком рассказывает о сложнейших загадках мироздания: появлении Вселенной, природе пространства и времени, черных дырах и теории суперструн. Это захватывающее путешествие к границам человеческого познания, которое переворачивает привычное восприятие мира.", 
        image: "images/book1.jpg" 
    },
    { 
        id: 2, 
        title: "Эгоистичный ген", 
        author: "Клинтон Ричард Докинз", 
        category: "Научная", 
        subcategory: "Биология", 
        pages: 512, 
        year: 2022, 
        cover: "Твёрдый переплёт", 
        publisher: "Corpus", 
        description: "Блестящий труд, навсегда изменивший облик современной биологии. Ричард Докинз предлагает взглянуть на эволюцию с необычного ракурса: не с точки зрения выживания отдельных особей или видов, а как на процесс конкуренции бессмертных генов. Книга написана живо, остроумно и изобилует поразительными примерами из жизни животных, объясняя природу альтруизма, агрессии и даже человеческой культуры.", 
        image: "images/book2.jpg" 
    },
    { 
        id: 3, 
        title: "Sapiens: Краткая история человечества", 
        author: "Юваль Ной Харари", 
        category: "Научная", 
        subcategory: "История", 
        pages: 520, 
        year: 2023, 
        cover: "Мягкий переплёт", 
        publisher: "Синдбад", 
        description: "Масштабное историческое исследование, прослеживающее путь нашего вида от неприметных обезьян в саваннах Африки до властелинов планеты Земля. Юваль Ной Харари мастерски сплетает биологию, антропологию и экономику, чтобы ответить на главные вопросы: как мы научились верить в богов, нации и деньги? И куда нас приведет стремительный технический прогресс?", 
        image: "images/book3.jpg" 
    },
    { 
        id: 4, 
        title: "Незнайка на Луне", 
        author: "Николай Николаевич Носов", 
        category: "Детская", 
        subcategory: "Сказки", 
        pages: 416, 
        year: 2020, 
        cover: "Твёрдый переплёт", 
        publisher: "Махаон", 
        description: "Заключительная и самая масштабная часть трилогии о приключениях коротышек из Цветочного города. Этот роман-сказка является не только захватывающей фантастической историей о космическом полете, но и блестящей социальной сатирой. Через призму детской литературы автор знакомит юных читателей с основами экономики и устройством акционерных обществ.", 
        image: "images/book4.jpg" 
    },
    { 
        id: 5, 
        title: "Очень голодная гусеница", 
        author: "Эрик Карл", 
        category: "Детская", 
        subcategory: "Малышам", 
        pages: 32, 
        year: 2021, 
        cover: "Картон", 
        publisher: "Розовый жираф", 
        description: "Признанная классика детской литературы, переведенная на десятки языков мира. Эта удивительно добрая и красочная книжка-картинка с уникальным дизайном страниц помогает малышам в игровой форме выучить дни недели, счет, названия фруктов и понять чудесный процесс превращения гусеницы в прекрасную бабочку.", 
        image: "images/book5.jpg" 
    },
    { 
        id: 6, 
        title: "Мастер и Маргарита", 
        author: "Михаил Афанасьевич Булгаков", 
        category: "Художественная", 
        subcategory: "Русская классика", 
        pages: 480, 
        year: 2024, 
        cover: "Твёрдый переплёт", 
        publisher: "Эксмо", 
        description: "Одно из величайших произведений русской литературы XX века, окутанное мистикой и загадками. Действие романа разворачивается параллельно в Москве 1930-х годов, куда прибывает сам дьявол со своей свитой, и в древнем Ершалаиме. Это глубокая философская притча о трусости, преданности, свободе творчества и всепобеждающей, вечной любви.", 
        image: "images/book6.jpg" 
    },
    { 
        id: 7, 
        title: "1984", 
        author: "Джордж Оруэлл", 
        category: "Художественная", 
        subcategory: "Зарубежная", 
        pages: 320, 
        year: 2023, 
        cover: "Мягкий переплёт", 
        publisher: "АСТ", 
        description: "Эталонная антиутопия, пугающе точно описывающая общество тотального контроля. В мире Океании нет места свободомыслию: здесь правит Партия, за каждым шагом граждан неусыпно следит Большой Брат, а история переписывается ежедневно. Суровое произведение, исследующее природу власти, разрушение языка и способность человека сопротивляться системе.", 
        image: "images/book7.jpg" 
    },
    { 
        id: 8, 
        title: "Гарри Поттер и философский камень", 
        author: "Джоан Роулинг", 
        category: "Художественная", 
        subcategory: "Зарубежная", 
        pages: 432, 
        year: 2022, 
        cover: "Твёрдый переплёт", 
        publisher: "Азбука", 
        description: "Первая книга легендарной серии, открывшая миру вселенную Хогвартса. Жизнь одиннадцатилетнего сироты Гарри, живущего в чулане под лестницей, меняется навсегда с приходом письма из Школы Чародейства и Волшебства. Читателя ждет погружение в атмосферу настоящего чуда, крепкой дружбы, первых испытаний и столкновения с темными силами.", 
        image: "images/book8.jpg" 
    },
    { 
        id: 9, 
        title: "Совершенный код", 
        author: "Стив Макконнелл", 
        category: "Технологическая", 
        subcategory: "Программирование", 
        pages: 896, 
        year: 2019, 
        cover: "Твёрдый переплёт", 
        publisher: "БХВ-Петербург", 
        description: "Настольная книга для разработчиков программного обеспечения любого уровня. Стив Макконнелл собрал воедино лучшие практики программирования, принципы проектирования архитектуры и методы отладки. Фундаментальное руководство, которое учит главному — как писать чистый, надежный код и превратить ремесло программиста в инженерное искусство.", 
        image: "images/book9.jpg" 
    },
    { 
        id: 10, 
        title: "Дизайн привычных вещей", 
        author: "Дональд Артур Норман", 
        category: "Технологическая", 
        subcategory: "Дизайн (UI/UX)", 
        pages: 384, 
        year: 2022, 
        cover: "Мягкий переплёт", 
        publisher: "МИФ", 
        description: "Культовая книга, перевернувшая представление о проектировании интерфейсов и предметов быта. Дон Норман на простых примерах объясняет, почему некоторые вещи интуитивно понятны, а другие вызывают лишь раздражение. Обязательное чтение для всех, кто хочет создавать продукты, ориентированные на человека и его психологию.", 
        image: "images/book10.jpg" 
    }
];

let cart = []; 
let currentDisplayedBooks = booksData; // Сохраняем текущий список (чтобы не сбрасывался фильтр при кликах)

/* =========================================
   2. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
   ========================================= */

// Умная функция: превращает "Михаил Булгаков" в "М. Булгаков", а "Юваль Ной Харари" в "Ю. Н. Харари"
function getShortAuthorName(fullName) {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 1) return fullName; // Если только одно слово, возвращаем как есть
    const lastName = parts.pop(); // Забираем фамилию (последнее слово)
    let initials = '';
    parts.forEach(part => {
        initials += part.charAt(0).toUpperCase() + '. '; // Берем первые буквы остальных слов
    });
    return initials + lastName;
}

/* =========================================
   3. ОТРИСОВКА КНИГ И КАТЕГОРИИ
   ========================================= */
const booksGrid = document.getElementById('booksGrid');
const categoryBtns = document.querySelectorAll('.category-btn');
const filtersPanel = document.getElementById('filtersPanel');

function renderBooks(booksToRender) {
    currentDisplayedBooks = booksToRender; // Запоминаем, что именно мы сейчас показываем
    booksGrid.innerHTML = '';

    if (booksToRender.length === 0) {
        booksGrid.innerHTML = '<p>Книги не найдены.</p>';
        return;
    }

    booksToRender.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.onclick = () => openBookDetails(book);

        // Проверяем, добавлена ли книга уже в резервацию
        const isBookInCart = cart.some(item => item.id === book.id);
        const btnClass = isBookInCart ? "reserve-btn in-cart" : "reserve-btn";
        const btnText = isBookInCart ? "В резерве ✔" : "Резервация";

        // Используем сокращенное имя автора для карточки
        const shortAuthor = getShortAuthorName(book.author);

        bookCard.innerHTML = `
            <img src="${book.image}" alt="${book.title}" class="book-cover">
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author" title="${book.author}">${shortAuthor}</p>
                <p style="font-size: 12px; color: var(--accent); margin-bottom: 15px;">${book.subcategory}</p>
                <button class="${btnClass}" onclick="event.stopPropagation(); toggleCart(${book.id})">${btnText}</button>
            </div>
        `;
        booksGrid.appendChild(bookCard);
    });
}

// Главные категории
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedCategory = btn.getAttribute('data-category');

        if (selectedCategory === 'all') {
            filtersPanel.innerHTML = '';
            renderBooks(booksData);
        } else {
            const filteredBooks = booksData.filter(book => book.category === selectedCategory);
            renderBooks(filteredBooks);

            const uniqueSubcategories = [...new Set(filteredBooks.map(book => book.subcategory))];
            
            if (uniqueSubcategories.length > 0) {
                let subcategoryHTML = `<div style="display: flex; gap: 10px; margin-bottom: 25px; flex-wrap: wrap;">`;
                uniqueSubcategories.forEach(sub => {
                    // Убрали инлайн стили, теперь всё через классы CSS
                    subcategoryHTML += `<button class="sub-filter-btn" onclick="filterBySubcategory('${selectedCategory}', '${sub}', this)">${sub}</button>`;
                });
                subcategoryHTML += `</div>`;
                filtersPanel.innerHTML = subcategoryHTML;
            }
        }
    });
});

// Подкатегории
function filterBySubcategory(category, subcategory, buttonElement) {
    document.querySelectorAll('.sub-filter-btn').forEach(b => b.classList.remove('active'));
    buttonElement.classList.add('active'); // CSS теперь сам подхватит цвет в зависимости от темы
    const finalBooks = booksData.filter(book => book.category === category && book.subcategory === subcategory);
    renderBooks(finalBooks);
}

/* =========================================
   4. ДЕТАЛЬНОЕ ОПИСАНИЕ КНИГИ (МОДАЛКА)
   ========================================= */
const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');

function openBookDetails(book) {
    modalContent.classList.remove('shake');
    
    // Проверяем статус для окна
    const isBookInCart = cart.some(item => item.id === book.id);
    const modalBtnText = isBookInCart ? "Убрать из резерва ✕" : "Добавить в резерв";
    const modalBtnClass = isBookInCart ? "reserve-btn in-cart" : "reserve-btn";

    modalContent.innerHTML = `
        <button class="close-modal" onclick="closeModal()">&times;</button>
        <div style="display: flex; gap: 30px; flex-wrap: wrap;">
            <img src="${book.image}" style="width: 250px; border-radius: 12px; object-fit: cover;">
            <div style="flex: 1; min-width: 250px;">
                <h2 style="margin-bottom: 10px;">${book.title}</h2>
                <p style="color: var(--accent); margin-bottom: 15px; font-weight: 600;">${book.author}</p>
                
                <div style="margin-bottom: 20px; font-size: 14px; background: rgba(0,0,0,0.05); padding: 15px; border-radius: 8px;">
                    <p style="margin-bottom: 5px;"><strong>Издательство:</strong> ${book.publisher}</p>
                    <p style="margin-bottom: 5px;"><strong>Год издания:</strong> ${book.year}</p>
                    <p style="margin-bottom: 5px;"><strong>Количество страниц:</strong> ${book.pages}</p>
                    <p><strong>Тип обложки:</strong> ${book.cover}</p>
                </div>
                
                <p style="line-height: 1.6; color: var(--text-main); margin-bottom: 25px;">${book.description}</p>
                
                <button class="${modalBtnClass}" onclick="toggleCart(${book.id}); closeModal();">${modalBtnText}</button>
            </div>
        </div>
    `;
    modalOverlay.style.display = 'flex';
}

function closeModal() {
    modalOverlay.style.display = 'none';
}

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

/* =========================================
   5. ЛОГИКА РЕЗЕРВАЦИИ (Умное добавление/удаление)
   ========================================= */
function toggleCart(bookId) {
    const index = cart.findIndex(b => b.id === bookId);
    
    if (index !== -1) {
        // Если книга уже есть в корзине - удаляем её
        cart.splice(index, 1);
    } else {
        // Если нет - добавляем (с проверкой лимита)
        if (cart.length >= 5) {
            alert("Лимит: нельзя зарезервировать более 5 книг одновременно.");
            return;
        }
        const book = booksData.find(b => b.id === bookId);
        cart.push(book);
    }
    
    updateCartUI();
    renderBooks(currentDisplayedBooks); // Перерисовываем карточки, чтобы кнопка сразу сменила цвет и текст
}

function updateCartUI() {
    document.getElementById('cartCount').innerText = cart.length;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
    renderBooks(currentDisplayedBooks); // Обновляем кнопки на фоне
    openCartModal(); // Перерисовываем само окно корзины
}

function openCartModal() {
    modalContent.classList.remove('shake');
    
    if (cart.length === 0) {
        modalContent.innerHTML = `
            <button class="close-modal" onclick="closeModal()">&times;</button>
            <h2 style="text-align: center; margin-bottom: 20px;">Ваш список пуст</h2>
            <p style="text-align: center; color: var(--text-light);">Добавьте книги из каталога.</p>
        `;
    } else {
        let cartItemsHTML = '';
        cart.forEach((book, index) => {
            cartItemsHTML += `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; border-bottom: 1px solid #e2e8f0;">
                    <span style="font-size: 14px; font-weight: 500;">${book.title}</span>
                    <button onclick="removeFromCart(${index})" style="color: #ef4444; background: none; border: none; cursor: pointer; font-size: 12px;">Удалить ✕</button>
                </div>
            `;
        });

        modalContent.innerHTML = `
            <button class="close-modal" onclick="closeModal()">&times;</button>
            <h2 style="margin-bottom: 15px;">Оформление резервации (${cart.length}/5)</h2>
            <div style="margin-bottom: 20px; max-height: 200px; overflow-y: auto; background: rgba(0,0,0,0.02); border-radius: 8px;">
                ${cartItemsHTML}
            </div>
            
            <div style="display: flex; flex-direction: column; gap: 15px;">
                <div id="errorBox" style="color: #ef4444; font-size: 14px; font-weight: 500; min-height: 20px;"></div>
                <input type="text" id="reserveName" placeholder="Введите ФИО" maxlength="50" style="padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; background: var(--bg-color); color: var(--text-main);" oninput="formatName(this)">
                <input type="tel" id="reservePhone" placeholder="+7 XXX XXX-XX-XX" maxlength="16" style="padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; background: var(--bg-color); color: var(--text-main);" oninput="formatPhone(this)" onfocus="initPhone(this)">
                <button class="reserve-btn" onclick="submitMultiReservation()">Подтвердить бронирование</button>
            </div>
        `;
    }
    modalOverlay.style.display = 'flex';
}

/* =========================================
   6. ВАЛИДАЦИЯ И ПОДТВЕРЖДЕНИЕ
   ========================================= */
function formatName(input) {
    let words = input.value.split(/(\s+|-)/); 
    for (let i = 0; i < words.length; i++) {
        if (words[i].length > 0 && words[i] !== " " && words[i] !== "-") {
            words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
        }
    }
    input.value = words.join('');
}

function initPhone(input) {
    if (input.value.length === 0) input.value = '+7 ';
}

function formatPhone(input) {
    let numbers = input.value.replace(/\D/g, '');
    if (numbers.length === 0 || (numbers.length === 1 && numbers[0] === '7')) { input.value = ''; return; }
    
    let formattedValue = '+7 ';
    if (numbers[0] === '7' || numbers[0] === '8') numbers = numbers.substring(1);

    if (numbers.length > 0) formattedValue += numbers.substring(0, 3);
    if (numbers.length >= 4) formattedValue += ' ' + numbers.substring(3, 6);
    if (numbers.length >= 7) formattedValue += '-' + numbers.substring(6, 8);
    if (numbers.length >= 9) formattedValue += '-' + numbers.substring(8, 10);
    input.value = formattedValue;
}

function submitMultiReservation() {
    const name = document.getElementById('reserveName').value.trim();
    const phone = document.getElementById('reservePhone').value.trim();
    const errorBox = document.getElementById('errorBox');
    const modalWindow = document.getElementById('modalContent');

    errorBox.innerText = '';
    modalWindow.classList.remove('shake');

    const nameRegex = /^[А-Яа-яЁё\s\-]+$/;

    if (name === "" || phone === "" || phone === "+7 " || !nameRegex.test(name) || phone.length < 16) {
        if (name === "" || phone === "" || phone === "+7 ") errorBox.innerText = "Ошибка: Заполните все поля.";
        else if (!nameRegex.test(name)) errorBox.innerText = "Ошибка: Только русские буквы в ФИО.";
        else errorBox.innerText = "Ошибка: Неполный номер телефона.";
        
        setTimeout(() => modalWindow.classList.add('shake'), 10);
        return;
    }

    cart = [];
    updateCartUI();
    renderBooks(currentDisplayedBooks); // Сбрасываем зеленые галочки на фоне

    modalContent.innerHTML = `
        <button class="close-modal" onclick="closeModal()">&times;</button>
        <div style="text-align: center; padding: 20px;">
            <h2 style="color: #22c55e; margin-bottom: 10px;">Бронирование успешно!</h2>
            <p>Уважаемый(ая) <strong>${name}</strong>, ваши книги собраны и отложены на стойке регистрации.</p>
            <p style="margin-top: 10px; color: var(--text-light);">Контактный номер: ${phone}</p>
            <button class="reserve-btn" style="margin-top: 30px;" onclick="closeModal()">Отлично</button>
        </div>
    `;
}

/* =========================================
   7. ПОИСК И СМЕНА ТЕМЫ
   ========================================= */
document.getElementById('searchInput').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const searchedBooks = booksData.filter(book => 
        book.title.toLowerCase().includes(term) || book.author.toLowerCase().includes(term)
    );
    renderBooks(searchedBooks); // Здесь глобальная переменная тоже обновится
});

const themeBtn = document.getElementById('themeToggle');

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    if (document.body.classList.contains('dark-theme')) {
        themeBtn.innerText = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeBtn.innerText = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
    themeBtn.innerText = '☀️';
}

// Запускаем всё при загрузке
renderBooks(booksData);