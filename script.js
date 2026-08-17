// ==========================================
// LIVROS DA BÍBLIA
// ==========================================

const books = [

    // ANTIGO TESTAMENTO

    {
        id: "genesis",
        name: "Gênesis",
        chapters: 50,
        testament: "Antigo Testamento"
    },

    {
        id: "exodo",
        name: "Êxodo",
        chapters: 40,
        testament: "Antigo Testamento"
    },

    {
        id: "levitico",
        name: "Levítico",
        chapters: 27,
        testament: "Antigo Testamento"
    },

    {
        id: "numeros",
        name: "Números",
        chapters: 36,
        testament: "Antigo Testamento"
    },

    {
        id: "deuteronomio",
        name: "Deuteronômio",
        chapters: 34,
        testament: "Antigo Testamento"
    },

    {
        id: "josue",
        name: "Josué",
        chapters: 24,
        testament: "Antigo Testamento"
    },

    {
        id: "juizes",
        name: "Juízes",
        chapters: 21,
        testament: "Antigo Testamento"
    },

    {
        id: "rute",
        name: "Rute",
        chapters: 4,
        testament: "Antigo Testamento"
    },

    {
        id: "1-samuel",
        name: "1 Samuel",
        chapters: 31,
        testament: "Antigo Testamento"
    },

    {
        id: "2-samuel",
        name: "2 Samuel",
        chapters: 24,
        testament: "Antigo Testamento"
    },

    {
        id: "1-reis",
        name: "1 Reis",
        chapters: 22,
        testament: "Antigo Testamento"
    },

    {
        id: "2-reis",
        name: "2 Reis",
        chapters: 25,
        testament: "Antigo Testamento"
    },

    {
        id: "1-cronicas",
        name: "1 Crônicas",
        chapters: 29,
        testament: "Antigo Testamento"
    },

    {
        id: "2-cronicas",
        name: "2 Crônicas",
        chapters: 36,
        testament: "Antigo Testamento"
    },

    {
        id: "esdras",
        name: "Esdras",
        chapters: 10,
        testament: "Antigo Testamento"
    },

    {
        id: "neemias",
        name: "Neemias",
        chapters: 13,
        testament: "Antigo Testamento"
    },

    {
        id: "ester",
        name: "Ester",
        chapters: 10,
        testament: "Antigo Testamento"
    },

    {
        id: "jo",
        name: "Jó",
        chapters: 42,
        testament: "Antigo Testamento"
    },

    {
        id: "salmos",
        name: "Salmos",
        chapters: 150,
        testament: "Antigo Testamento"
    },

    {
        id: "proverbios",
        name: "Provérbios",
        chapters: 31,
        testament: "Antigo Testamento"
    },

    {
        id: "eclesiastes",
        name: "Eclesiastes",
        chapters: 12,
        testament: "Antigo Testamento"
    },

    {
        id: "cantares",
        name: "Cânticos",
        chapters: 8,
        testament: "Antigo Testamento"
    },

    {
        id: "isaias",
        name: "Isaías",
        chapters: 66,
        testament: "Antigo Testamento"
    },

    {
        id: "jeremias",
        name: "Jeremias",
        chapters: 52,
        testament: "Antigo Testamento"
    },

    {
        id: "lamentacoes",
        name: "Lamentações",
        chapters: 5,
        testament: "Antigo Testamento"
    },

    {
        id: "ezequiel",
        name: "Ezequiel",
        chapters: 48,
        testament: "Antigo Testamento"
    },

    {
        id: "daniel",
        name: "Daniel",
        chapters: 12,
        testament: "Antigo Testamento"
    },

    {
        id: "oseias",
        name: "Oséias",
        chapters: 14,
        testament: "Antigo Testamento"
    },

    {
        id: "joel",
        name: "Joel",
        chapters: 3,
        testament: "Antigo Testamento"
    },

    {
        id: "amos",
        name: "Amós",
        chapters: 9,
        testament: "Antigo Testamento"
    },

    {
        id: "obadias",
        name: "Obadias",
        chapters: 1,
        testament: "Antigo Testamento"
    },

    {
        id: "jonas",
        name: "Jonas",
        chapters: 4,
        testament: "Antigo Testamento"
    },

    {
        id: "miqueias",
        name: "Miquéias",
        chapters: 7,
        testament: "Antigo Testamento"
    },

    {
        id: "naum",
        name: "Naum",
        chapters: 3,
        testament: "Antigo Testamento"
    },

    {
        id: "habacuque",
        name: "Habacuque",
        chapters: 3,
        testament: "Antigo Testamento"
    },

    {
        id: "sofonias",
        name: "Sofonias",
        chapters: 3,
        testament: "Antigo Testamento"
    },

    {
        id: "ageu",
        name: "Ageu",
        chapters: 2,
        testament: "Antigo Testamento"
    },

    {
        id: "zacarias",
        name: "Zacarias",
        chapters: 14,
        testament: "Antigo Testamento"
    },

    {
        id: "malaquias",
        name: "Malaquias",
        chapters: 4,
        testament: "Antigo Testamento"
    },


    // NOVO TESTAMENTO

    {
        id: "mateus",
        name: "Mateus",
        chapters: 28,
        testament: "Novo Testamento"
    },

    {
        id: "marcos",
        name: "Marcos",
        chapters: 16,
        testament: "Novo Testamento"
    },

    {
        id: "lucas",
        name: "Lucas",
        chapters: 24,
        testament: "Novo Testamento"
    },

    {
        id: "joao",
        name: "João",
        chapters: 21,
        testament: "Novo Testamento"
    },

    {
        id: "atos",
        name: "Atos",
        chapters: 28,
        testament: "Novo Testamento"
    },

    {
        id: "romanos",
        name: "Romanos",
        chapters: 16,
        testament: "Novo Testamento"
    },

    {
        id: "1-corintios",
        name: "1 Coríntios",
        chapters: 16,
        testament: "Novo Testamento"
    },

    {
        id: "2-corintios",
        name: "2 Coríntios",
        chapters: 13,
        testament: "Novo Testamento"
    },

    {
        id: "galatas",
        name: "Gálatas",
        chapters: 6,
        testament: "Novo Testamento"
    },

    {
        id: "efesios",
        name: "Efésios",
        chapters: 6,
        testament: "Novo Testamento"
    },

    {
        id: "filipenses",
        name: "Filipenses",
        chapters: 4,
        testament: "Novo Testamento"
    },

    {
        id: "colossenses",
        name: "Colossenses",
        chapters: 4,
        testament: "Novo Testamento"
    },

    {
        id: "1-tessalonicenses",
        name: "1 Tessalonicenses",
        chapters: 5,
        testament: "Novo Testamento"
    },

    {
        id: "2-tessalonicenses",
        name: "2 Tessalonicenses",
        chapters: 3,
        testament: "Novo Testamento"
    },

    {
        id: "1-timoteo",
        name: "1 Timóteo",
        chapters: 6,
        testament: "Novo Testamento"
    },

    {
        id: "2-timoteo",
        name: "2 Timóteo",
        chapters: 4,
        testament: "Novo Testamento"
    },

    {
        id: "tito",
        name: "Tito",
        chapters: 3,
        testament: "Novo Testamento"
    },

    {
        id: "filemom",
        name: "Filemom",
        chapters: 1,
        testament: "Novo Testamento"
    },

    {
        id: "hebreus",
        name: "Hebreus",
        chapters: 13,
        testament: "Novo Testamento"
    },

    {
        id: "tiago",
        name: "Tiago",
        chapters: 5,
        testament: "Novo Testamento"
    },

    {
        id: "1-pedro",
        name: "1 Pedro",
        chapters: 5,
        testament: "Novo Testamento"
    },

    {
        id: "2-pedro",
        name: "2 Pedro",
        chapters: 3,
        testament: "Novo Testamento"
    },

    {
        id: "1-joao",
        name: "1 João",
        chapters: 5,
        testament: "Novo Testamento"
    },

    {
        id: "2-joao",
        name: "2 João",
        chapters: 1,
        testament: "Novo Testamento"
    },

    {
        id: "3-joao",
        name: "3 João",
        chapters: 1,
        testament: "Novo Testamento"
    },

    {
        id: "judas",
        name: "Judas",
        chapters: 1,
        testament: "Novo Testamento"
    },

    {
        id: "apocalipse",
        name: "Apocalipse",
        chapters: 22,
        testament: "Novo Testamento"
    }

];


// ==========================================
// VARIÁVEIS
// ==========================================

const STORAGE_KEY =
    "meu-devocional-progress";

let selectedBookId = "genesis";

let progress = loadProgress();


// ==========================================
// ELEMENTOS HTML
// ==========================================

const bookSelect =
    document.getElementById("bookSelect");

const chapterGrid =
    document.getElementById("chapterGrid");

const bookTitle =
    document.getElementById("bookTitle");

const bookDescription =
    document.getElementById("bookDescription");

const testament =
    document.getElementById("testament");

const progressFill =
    document.getElementById("progressFill");

const percentage =
    document.getElementById("percentage");

const progressCount =
    document.getElementById("progressCount");

const bookProgress =
    document.getElementById("bookProgress");

const bookProgressName =
    document.getElementById("bookProgressName");

const totalRead =
    document.getElementById("totalRead");

const streak =
    document.getElementById("streak");

const summaryTotal =
    document.getElementById("summaryTotal");

const summaryStreak =
    document.getElementById("summaryStreak");

const todayStatus =
    document.getElementById("todayStatus");

const dateElement =
    document.getElementById("date");


// ==========================================
// LOCAL STORAGE
// ==========================================

function loadProgress() {

    try {

        const saved =
            localStorage.getItem(STORAGE_KEY);

        return saved
            ? JSON.parse(saved)
            : {};

    } catch {

        return {};

    }

}


function saveProgress() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(progress)
    );

}


// ==========================================
// DATA
// ==========================================

function getChapterKey(
    bookId,
    chapter
) {

    return `${bookId}:${chapter}`;

}


function isChapterRead(
    bookId,
    chapter
) {

    const key =
        getChapterKey(
            bookId,
            chapter
        );

    return Boolean(progress[key]);

}


// ==========================================
// SELEÇÃO DE LIVRO
// ==========================================

function populateBooks() {

    const oldValue =
        selectedBookId;

    bookSelect.innerHTML = "";

    const oldTestament =
        document.createElement("optgroup");

    oldTestament.label =
        "Antigo Testamento";

    const newTestament =
        document.createElement("optgroup");

    newTestament.label =
        "Novo Testamento";


    books.forEach(book => {

        const option =
            document.createElement("option");

        option.value =
            book.id;

        option.textContent =
            book.name;

        if (
            book.testament ===
            "Antigo Testamento"
        ) {

            oldTestament.appendChild(
                option
            );

        } else {

            newTestament.appendChild(
                option
            );

        }

    });


    bookSelect.appendChild(
        oldTestament
    );

    bookSelect.appendChild(
        newTestament
    );


    bookSelect.value =
        oldValue;

}


bookSelect.addEventListener(
    "change",
    function () {

        selectedBookId =
            this.value;

        renderBook();

    }
);


// ==========================================
// RENDER LIVRO
// ==========================================

function renderBook() {

    const book =
        books.find(
            item =>
                item.id ===
                selectedBookId
        );

    if (!book) return;


    bookTitle.textContent =
        book.name;

    bookDescription.textContent =
        `${book.chapters} capítulos para explorar com calma.`;

    testament.textContent =
        book.testament;


    chapterGrid.innerHTML = "";


    let readCount = 0;


    for (
        let chapter = 1;
        chapter <= book.chapters;
        chapter++
    ) {

        const read =
            isChapterRead(
                book.id,
                chapter
            );


        if (read) {

            readCount++;

        }


        const button =
            document.createElement("button");

        button.className =
            "chapter-card";


        if (read) {

            button.classList.add(
                "read"
            );

        }


        button.innerHTML = `

            <span class="chapter-number">
                ${chapter}
            </span>

            <span class="chapter-status">
                ${read ? "✓" : "○"}
            </span>

            <span class="chapter-label">
                ${read ? "Lido" : "Marcar"}
            </span>

        `;


        button.addEventListener(
            "click",
            () => {

                toggleChapter(
                    book.id,
                    chapter
                );

            }
        );


        chapterGrid.appendChild(
            button
        );

    }


    updateBookProgress(
        book,
        readCount
    );

}


// ==========================================
// MARCAR CAPÍTULO
// ==========================================

function toggleChapter(
    bookId,
    chapter
) {

    const key =
        getChapterKey(
            bookId,
            chapter
        );


    if (progress[key]) {

        delete progress[key];

    } else {

        progress[key] =
            getToday();

    }


    saveProgress();

    renderBook();

    updateGlobalStats();

}


// ==========================================
// PROGRESSO DO LIVRO
// ==========================================

function updateBookProgress(
    book,
    readCount
) {

    const percent =
        Math.round(
            (readCount /
                book.chapters) *
                100
        );


    percentage.textContent =
        `${percent}%`;


    progressCount.textContent =
        `${readCount}/${book.chapters}`;


    progressFill.style.width =
        `${percent}%`;


    bookProgress.textContent =
        `${readCount}/${book.chapters}`;


    bookProgressName.textContent =
        `capítulos de ${book.name}`;

}


// ==========================================
// DATA ATUAL
// ==========================================

function getToday() {

    const date =
        new Date();

    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            date.getDate()
        ).padStart(2, "0");


    return `${year}-${month}-${day}`;

}


// ==========================================
// CALCULAR STREAK
// ==========================================

function calculateStreak() {

    const dates =
        new Set(
            Object.values(progress)
        );


    let current =
        getToday();


    /*
     * Se o usuário ainda não leu hoje,
     * verificamos se ele leu ontem.
     */

    if (!dates.has(current)) {

        current =
            changeDate(
                current,
                -1
            );

    }


    let count = 0;


    while (
        dates.has(current)
    ) {

        count++;

        current =
            changeDate(
                current,
                -1
            );

    }


    return count;

}


// ==========================================
// ALTERAR DATA
// ==========================================

function changeDate(
    dateString,
    amount
) {

    const parts =
        dateString
            .split("-")
            .map(Number);


    const date =
        new Date(
            parts[0],
            parts[1] - 1,
            parts[2]
        );


    date.setDate(
        date.getDate() +
        amount
    );


    const year =
        date.getFullYear();

    const month =
        String(
            date.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            date.getDate()
        ).padStart(2, "0");


    return `${year}-${month}-${day}`;

}


// ==========================================
// ESTATÍSTICAS GERAIS
// ==========================================

function updateGlobalStats() {

    const total =
        Object.keys(
            progress
        ).length;


    const currentStreak =
        calculateStreak();


    const readToday =
        Object.values(progress)
            .includes(
                getToday()
            );


    totalRead.textContent =
        total;


    streak.textContent =
        currentStreak;


    summaryTotal.textContent =
        total;


    summaryStreak.textContent =
        currentStreak;


    todayStatus.textContent =
        readToday
            ? "Sim"
            : "Ainda não";

}


// ==========================================
// DATA DO DEVOCIONAL
// ==========================================

function updateDate() {

    const date =
        new Intl.DateTimeFormat(
            "pt-BR",
            {
                weekday: "long",
                day: "numeric",
                month: "long"
            }
        ).format(
            new Date()
        );


    dateElement.textContent =
        date;

}


// ==========================================
// INICIALIZAÇÃO
// ==========================================

function init() {

    populateBooks();

    updateDate();

    renderBook();

    updateGlobalStats();

}


init();