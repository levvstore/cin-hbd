// =========================================
// AUDIO SYSTEM (Direct Link / Tanpa Synthesizer)
// =========================================
// Menggunakan link langsung dari pustaka suara agar ringan dan otomatis jalan
const sfxClick = new Audio('https://raw.githubusercontent.com/photonstorm/phaser3-examples/master/public/assets/audio/SoundEffects/key.wav');
const sfxDoor = new Audio('https://actions.google.com/sounds/v1/doors/wood_door_open.ogg');
const sfxConfetti = new Audio('https://actions.google.com/sounds/v1/cartoon/clown_horn.ogg');
sfxConfetti.volume = 0.25;

// Musik perayaan: mulai saat confetti meledak, jeda selama komik, lanjut lagi di buket akhir.
const bgMusic = new Audio('aset/semua-aku-dirayakan-instrumental-v1.mp3');
bgMusic.loop = true;
bgMusic.preload = 'none';
bgMusic.volume = 0;
let bgMusicStarted = false;
let bgMusicFadeTimer = null;

function fadeBgMusic(targetVolume, durationMs, onDone) {
    clearInterval(bgMusicFadeTimer);
    const startVolume = bgMusic.volume;
    const startTime = performance.now();
    bgMusicFadeTimer = setInterval(() => {
        const progress = Math.min((performance.now() - startTime) / durationMs, 1);
        bgMusic.volume = startVolume + (targetVolume - startVolume) * progress;
        if (progress >= 1) {
            clearInterval(bgMusicFadeTimer);
            bgMusicFadeTimer = null;
            if (onDone) onDone();
        }
    }, 50);
}

function preloadBgMusic() {
    if (bgMusic.preload !== 'auto') {
        bgMusic.preload = 'auto';
        bgMusic.load();
    }
}

function startBgMusic() {
    if (bgMusicStarted) return;
    bgMusicStarted = true;
    bgMusic.currentTime = 0;
    bgMusic.volume = 0;
    bgMusic.play().catch(e => console.log("Musik terblokir sebelum interaksi"));
    fadeBgMusic(0.35, 3000);
}

function stopBgMusic() {
    if (!bgMusicStarted) return;
    bgMusicStarted = false;
    // Posisi lagu disimpan, supaya di buket akhir lanjut dari bagian terakhir.
    fadeBgMusic(0, 2000, () => {
        bgMusic.pause();
    });
}

function resumeBgMusic() {
    if (bgMusicStarted) return;
    bgMusicStarted = true;
    bgMusic.volume = 0;
    bgMusic.play().catch(e => console.log("Musik terblokir sebelum interaksi"));
    fadeBgMusic(0.35, 3000);
}

function playClickSound() {
    sfxClick.currentTime = 0;
    sfxClick.play().catch(e => console.log("Audio terblokir sebelum interaksi"));
}

function playDoorSound() {
    sfxDoor.currentTime = 0;
    sfxDoor.play().catch(e => console.log("Audio terblokir sebelum interaksi"));
}

function playConfettiSound() {
    sfxConfetti.currentTime = 0;
    sfxConfetti.play().catch(e => console.log("Audio terblokir sebelum interaksi"));
    
    // Potong suara terompet setelah 600 milidetik agar hanya berbunyi "Toettt!" satu kali
    setTimeout(() => {
        sfxConfetti.pause();
    }, 600);
}

// End of Audio System

document.addEventListener('dblclick', function(event) {
    event.preventDefault();
}, { passive: false });

// Mencegah Pinch-to-Zoom (Cubit layar) di iOS/Safari
document.addEventListener('gesturestart', function(event) {
    event.preventDefault();
});

// Mencegah munculnya pop-up menu saat menahan layar (long press/right click)
document.addEventListener('contextmenu', function(event) {
    event.preventDefault();
});

const story = {
    "start": {
        speaker: "cile",
        text: "halo! eh, tunggu sebentar...",
        expression: "normal",
        nextId: "look_closer"
    },
    "look_closer": {
        speaker: "cile",
        text: "coba aku lihat dari deket... hmm... wajah cantik ini...",
        expression: "serious",
        nextId: "ask_name"
    },
    "ask_name": {
        speaker: "cile",
        text: "kamu beneran cincin, kan?",
        expression: "normal",
        choices: [
            { text: "iya, aku cincin!", nextId: "is_cincin" },
            { text: "bukan, kamu salah orang deh", nextId: "not_cincin" }
        ]
    },
    "not_cincin": {
        speaker: "cile",
        text: "dih, masih aja ngeles! aku tau kok itu kamu... perempuan hebat yang selalu berhasil bikin lepiii tersenyum setiap harinya.",
        expression: "teasing",
        nextId: "intro"
    },
    "is_cincin": {
        speaker: "cile",
        text: "wah, akhirnya kita ketemu juga! syukurlah... dari tadi aku keliling nyariin perempuan hebat yang selalu bikin lepiii tersenyum tiap harinya.",
        expression: "happy",
        nextId: "intro"
    },
    "intro": {
        speaker: "cile",
        text: "kenalin, namaku cile! aku ke sini bawa misi yang sangaaaat rahasia dan penting banget dari lepiii.",
        expression: "happy",
        nextId: "mission"
    },
    "mission": {
        speaker: "cile",
        text: "misi apa? hihihi, rahasia dong~ tapi yang jelas, misi ini berhubungan sama hari yang luar biasa ini.",
        expression: "teasing",
        nextId: "waiting"
    },
    "waiting": {
        speaker: "cile",
        text: "ngomong-ngomong, aku udah nungguin momen ini dari pagi lho. kamu tau nggak kenapa?",
        expression: "normal",
        choices: [
            { text: "karena ada acara penting?", nextId: "special_day" },
            { text: "karena kamu disuruh lepiii?", nextId: "gabut_tease" }
        ]
    },
    "gabut_tease": {
        speaker: "cile",
        text: "nggak cuma disuruh! aku sendiri juga semangat banget pengen ketemu langsung sama orang sepenting kamu.",
        expression: "pout",
        nextId: "special_day_direct"
    },
    "special_day": {
        speaker: "cile",
        text: "betul banget! acara yang suuuuper penting buat seseorang yang sangat berarti buat lepiii.",
        expression: "happy",
        nextId: "special_day_direct"
    },
    "special_day_direct": {
        speaker: "cile",
        text: "dia bilang ke aku, hari ini adalah hari yang paling spesial sedunia buat kamu.",
        expression: "normal",
        nextId: "guess_day"
    },
    "guess_day": {
        speaker: "cile",
        text: "coba tebak hari apa? ayo tebak!",
        expression: "teasing",
        choices: [
            { text: "hari ulang tahunku dong! 🎉", nextId: "birthday_correct" },
            { text: "hari biasa aja sih kayaknya...", nextId: "birthday_wrong" }
        ]
    },
    "birthday_wrong": {
        speaker: "cile",
        text: "yeee, masa hari seindah ini dibilang biasa aja. pura-pura lupa ya? aku tau lho hari ini hari apa!",
        expression: "pout",
        nextId: "birthday_yay" 
    },
    "birthday_correct": {
        speaker: "cile",
        text: "nah itu tau! pinter banget sih, seratus buat cincin kesayangannya lepiii!",
        expression: "happy",
        nextId: "birthday_yay"
    },
    "birthday_yay": {
        speaker: "cile",
        text: "tentu saja... SELAMAT ULANG TAHUN YANG KE-21, CINCIN!!! 🎉🎉🎉",
        expression: "laughing",
        effect: "confetti",
        nextId: "wishes"
    },
    "wishes": {
        speaker: "cile",
        text: "wah, 21 tahun ya? udah makin dewasa aja nih! semoga di umur yang baru ini, kamu semakin bahagia, selalu sehat, rezekinya ngalir terus, dan senyum manis itu nggak pernah hilang dari wajahmu.",
        expression: "normal",
        nextId: "feeling"
    },
    "feeling": {
        speaker: "cile",
        text: "gimana rasanya nambah umur hari ini? seneng? terharu? atau malah ngerasa makin tua? hahaha~",
        expression: "teasing",
        choices: [
            { text: "terharu banget...", nextId: "feel_normal" },
            { text: "seneng banget!", nextId: "feel_happy" },
            { text: "duh, iya nih ngerasa makin tua 😭", nextId: "feel_old" }
        ]
    },
    "feel_normal": {
        speaker: "cile",
        text: "cup cup cup... jangan nangis dong. wajar kok kalau kamu terharu, apalagi ada orang yang heboh banget nyiapin hari ini cuma buat ngebahagiain kamu.",
        expression: "sad",
        nextId: "lepiii_secret"
    },
    "feel_happy": {
        speaker: "cile",
        text: "aku ikut seneng dengernya! harus bahagia dong, soalnya ada orang yang udah berjuang keras banget nyiapin hari ini cuma buat ngeliat kamu senyum.",
        expression: "happy",
        nextId: "lepiii_secret"
    },
    "feel_old": {
        speaker: "cile",
        text: "hahaha, tenang aja! tua itu cuma angka kok. umur boleh nambah jadi 21, tapi di matanya lepiii, kamu selalu jadi versi yang paling sempurna.",
        expression: "laughing",
        nextId: "lepiii_secret"
    },
    "lepiii_secret": {
        speaker: "cile",
        text: "asal kamu tau ya... lepiii itu bawel banget ngomongin kamu terus. dia bener-bener pengen ngasih kamu sesuatu yang nggak bakal kamu lupain seumur hidup.",
        expression: "teasing",
        nextId: "lepiii_effort"
    },
    "lepiii_effort": {
        speaker: "cile",
        text: "kamu harus tau, kado yang mau aku kasih ini udah disiapin lepiii lamaaaaa banget. bener-bener dari 5 bulan yang lalu lho!",
        expression: "serious",
        nextId: "lepiii_effort_2"
    },
    "lepiii_effort_2": {
        speaker: "cile",
        text: "dari bulan september 2026 lho cincin! bayangin aja, dia sampai rela pusing mikirin konsep ceritanya bakal kayak gimana biar spesial buat kamu.",
        expression: "sad",
        nextId: "lepiii_effort_3"
    },
    "lepiii_effort_3": {
        speaker: "cile",
        text: "dia mikirin alurnya mati-matian, sampai nulis cerita novelnya dulu biar nanti masuk akal dan nyambung pas dijadiin komik.",
        expression: "serious",
        nextId: "lepiii_effort_4"
    },
    "lepiii_effort_4": {
        speaker: "cile",
        text: "yaaa... walaupun dia sempet takut dan insecure ngerasa gambarnya mungkin nggak sebagus komik profesional, dia maksain diri ngerjain semua hal ribet itu sendirian dari nol demi kamu.",
        expression: "serious",
        nextId: "gift_mention"
    },
    "gift_mention": {
        speaker: "cile",
        text: "pokoknya, dia nyiapin itu semua bener-bener tulus... penuh sama rasa sayangnya khusus cuma buat kamu, cincin.",
        expression: "normal",
        nextId: "cile_jealous"
    },
    "cile_jealous": {
        speaker: "cile",
        text: "arghhh! jujur aja nih ya, aku tuh cemburu BERAT tau nggak lihatnya?! ngelihat lepiii se-effort itu buat kamu, rasanya aku pengen teriak!",
        expression: "angry",
        effect: "shake",
        nextId: "cile_jealous_2"
    },
    "cile_jealous_2": {
        speaker: "cile",
        text: "kenapa sih cowok sebaik dan sepengertian dia jatuhnya ke kamu terus? coba aja lepiii ngelakuin ini semua buat aku... udah aku nikahin kali besoknya!",
        expression: "pout",
        nextId: "cile_jealous_3"
    },
    "cile_jealous_3": {
        speaker: "cile",
        text: "tapi ya sudahlah! nasibku emang cuma ditakdirkan jadi penonton kebahagiaan orang lain aja. hmph! kamu tuh kelewat beruntung banget tau nggak?!",
        expression: "pout",
        choices: [
            { text: "hahaha, maafin ya bikin kamu iri!", nextId: "jealous_thanks" },
            { text: "cup cup cup, nanti aku cariin cowok yang lebih baik deh~", nextId: "jealous_comfort" }
        ]
    },
    "jealous_thanks": {
        speaker: "cile",
        text: "iya dimaafin! tapi awas aja ya kalau kamu sampai nyia-nyiain dia... beneran aku rebut lho lepiii-nya dari kamu!",
        expression: "teasing",
        nextId: "lepi_apology"
    },
    "jealous_comfort": {
        speaker: "cile",
        text: "idih siapa juga yang minta dicariin! aku kan cuma ngomong fakta. pokoknya awas aja kalau kamu sampai nyakitin lepiii, urusannya sama aku!",
        expression: "flustered",
        nextId: "lepi_apology"
    },
    "lepi_apology": {
        speaker: "cile",
        text: "eh iya, sebelum aku buka kadonya, lepiii nitip satu pesen penting buat kamu. dengerin baik-baik ya...",
        expression: "serious",
        nextId: "lepi_apology_2"
    },
    "lepi_apology_2": {
        speaker: "cile",
        text: "dia bilang... 'cincin, maaf ya kalau selama ini aku sering banget bikin kamu repot, atau sering bikin kamu kesusahan ngadepin sifatku...'",
        expression: "sad",
        nextId: "lepi_apology_3"
    },
    "lepi_apology_3": {
        speaker: "cile",
        text: "lepiii ngerasa masih banyak kurangnya buat kamu. makanya, kado ini itu ibarat ucapan maafnya, sekaligus tanda kalau dia itu bener-bener ngerasa beruntung banget bisa milikin kamu.",
        expression: "sad",
        nextId: "comic_tease"
    },
    "comic_tease": {
        speaker: "cile",
        text: "jadi ini bukan sekadar komik biasa. ini komik rahasia yang dia buat pakai tangannya sendiri, diisi pakai penyesalan dan rasa cintanya... aku aja dilarang keras buat ngintip.",
        expression: "teasing",
        nextId: "ready_ask"
    },
    "ready_ask": {
        speaker: "cile",
        text: "sekarang waktunya buat buka. kamu udah siap belum, cincin?",
        expression: "normal",
        choices: [
            { text: "udah nggak sabar banget nih!", nextId: "ready_yes" },
            { text: "bentar cile, aku mau nangis terharu...", nextId: "ready_no" }
        ]
    },
    "ready_no": {
        speaker: "cile",
        text: "cup cup cup... ssst, air matanya disimpen dulu ya cantiiik, sini peluk jauh peluk erat dari aku. tarik napas pelan-pelan ya...",
        expression: "happy",
        nextId: "promise"
    },
    "ready_yes": {
        speaker: "cile",
        text: "nah gitu dong, wajah cantiknya harus dihiasi semangat dan senyuman yang lebar buat nerima karya penuh cintanya lepiii ini!",
        expression: "laughing",
        nextId: "promise"
    },
    "promise": {
        speaker: "cile",
        text: "tapi sebelum aku kasih, janji dulu ya sama aku? kamu harus baca sampai habis pelan-pelan, resapi setiap maknanya, dan hargain setiap tetes usaha lepiii di dalamnya. deal?",
        expression: "serious",
        choices: [
            { text: "deal! aku janji bakal baca dengan sepenuh hati!", nextId: "promise_deal" },
            { text: "kalau komiknya aneh gimana?", nextId: "promise_joke" }
        ]
    },
    "promise_deal": {
        speaker: "cile",
        text: "asik! gitu dong! seneng banget deh aku dengernya. awas aja lho kalau nanti kamu bacanya di-skip skip, nanti aku datengin buat nyubit pipi kamu!",
        expression: "happy",
        nextId: "countdown"
    },
    "promise_joke": {
        speaker: "cile",
        text: "heh! ngawur aja. seaneh apapun nanti, itu tetep hasil kerja keras orang yang paling sayang sama kamu! awas aja ya kalau diketawain jahat, aku cubit dari sini lho!",
        expression: "angry",
        effect: "shake",
        nextId: "countdown"
    },
    "countdown": {
        speaker: "cile",
        text: "oke! kado terindah dari lepiii akan segera dibuka dalam... 3... 2... 1...",
        expression: "laughing",
        nextId: "goodbye"
    },
    "goodbye": {
        speaker: "cile",
        text: "selamat membaca dan menyelami perasaannya, cincin! sekali lagi selamat ulang tahun, bahagia selalu bersamanya ya! dadah~",
        expression: "happy",
        action: "end"
    }
};

// Variables
let currentNodeId = "start";
let isAnimatingWords = false;
let wordTimeouts = [];
const delayPerWord = 150; // Kecepatan muncul kata per kata (ms)

// Konfigurasi skala untuk menyeimbangkan ukuran wajah antara gambar full-body dan half-body
// Logika baru: Sprite ditambat dari atas (top center).
// Gambar full-body di-zoom in (skala diperbesar). Karena titik tumpu di atas, kepala akan tetap di atas,
// sedangkan kakinya akan otomatis memanjang ke bawah dan bersembunyi di balik kotak dialog yang gelap.
// Gambar half-body dibiarkan (1x) karena potongannya otomatis tersembunyi di balik kotak dialog.
const spriteScaleConfig = {
    "normal": "scale(1.8)",      // full-body (di-zoom agar membesar ke bawah)
    "happy": "scale(1.8)",       // full-body 
    "laughing": "scale(1.8)",    // full-body 
    "pout": "scale(1.8)",        // full-body 
    "teasing": "scale(1.8)",     // full-body 
    "angry": "scale(1)",         // half-body (pas, potongan di balik teks)
    "flustered": "scale(1)",     // half-body
    "sad": "scale(1)",           // half-body
    "serious": "scale(1)"        // half-body
};

// DOM Elements
const dialogTextElement = document.getElementById('dialogText');
const speakerNameElement = document.getElementById('speakerName');
const nextBtn = document.getElementById('nextBtn');
const choicesContainer = document.getElementById('choicesContainer');
const gameContainer = document.getElementById('gameContainer');
const pdfContainer = document.getElementById('pdfContainer');
const bgImage = document.getElementById('bgImage');
const characterSprite = document.getElementById('characterSprite');

function showChoices(choices) {
    choicesContainer.innerHTML = '';
    choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.innerText = choice.text;
        
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(10px)';
        
        btn.onclick = () => {
            // Mainkan suara klik buatan
            playClickSound();
            
            choicesContainer.innerHTML = ''; 
            currentNodeId = choice.nextId;
            showNode(currentNodeId);
        };
        choicesContainer.appendChild(btn);

        setTimeout(() => {
            btn.style.transition = 'all 0.4s ease';
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0)';
        }, 50);
    });
}

function showNode(nodeId) {
    const node = story[nodeId];
    if (!node) return;

    // Set teks dan trigger animasi pop-up pada nama pembicara
    speakerNameElement.innerText = node.speaker;
    speakerNameElement.classList.remove('animate-pop');
    void speakerNameElement.offsetWidth; // Force reflow agar animasi bisa di-restart
    speakerNameElement.classList.add('animate-pop');
    
    if (node.expression) {
        characterSprite.onerror = function() {
            this.onerror = null;
            this.src = "aset/hai.webp";
            this.style.transform = "scale(1)";
        };
        characterSprite.src = "aset/cile_" + node.expression + ".webp";
        
        // Terapkan penyesuaian skala dari konfigurasi
        if (spriteScaleConfig[node.expression]) {
            characterSprite.style.transform = spriteScaleConfig[node.expression];
        } else {
            characterSprite.style.transform = "scale(1)";
        }
    }
    
    // Reset efek sebelumnya
    const gameContainer = document.getElementById('gameContainer');
    gameContainer.classList.remove('shake-animation');
    
    // Terapkan efek jika ada
    if (node.effect === "shake") {
        // Force reflow
        void gameContainer.offsetWidth;
        gameContainer.classList.add('shake-animation');
    } else if (node.effect === "confetti") {
        playConfettiSound();
        startBgMusic();
        
        // Memicu confetti dari bawah menggunakan canvas-confetti
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 150,
                spread: 90,
                origin: { y: 1 }, // Mulai dari bawah layar
                startVelocity: 60,
                colors: ['#ffb6c1', '#ff7675', '#ffffff', '#ffeaa7', '#a29bfe']
            });
        }
    }
    
    // Reset state & bersihkan timeout sebelumnya
    choicesContainer.innerHTML = "";
    wordTimeouts.forEach(clearTimeout);
    wordTimeouts = [];
    isAnimatingWords = true;
    
    // Pisahkan teks menjadi per kata dan bungkus dengan <span>
    const words = node.text.toLowerCase().split(" ");
    dialogTextElement.innerHTML = words.map((word, index) => `<span class="word-span" id="word-${index}">${word}</span>`).join(" ");

    nextBtn.style.display = 'flex';
    nextBtn.classList.remove('ready-to-next');

    // Munculkan kata satu per satu
    words.forEach((_, i) => {
        const timeout = setTimeout(() => {
            const span = document.getElementById(`word-${i}`);
            if (span) span.classList.add('visible');
            
            // Cek jika ini adalah kata terakhir
            if (i === words.length - 1) {
                finishWordAnimation(node);
            }
        }, i * delayPerWord);
        wordTimeouts.push(timeout);
    });
}

function finishWordAnimation(node) {
    isAnimatingWords = false;
    if (node.choices && node.choices.length > 0) {
        nextBtn.style.display = 'none'; 
        setTimeout(() => showChoices(node.choices), 200); 
    } else {
        nextBtn.classList.add('ready-to-next');
    }
}

function handleNext() {
    // Mainkan suara klik buatan
    playClickSound();
    
    const node = story[currentNodeId];
    
    if (isAnimatingWords) {
        // Skip animasi dan langsung munculkan semua kata
        wordTimeouts.forEach(clearTimeout);
        wordTimeouts = [];
        const spans = dialogTextElement.querySelectorAll('.word-span');
        spans.forEach(span => span.classList.add('visible'));
        finishWordAnimation(node);
    } else if (!node.choices) {
        if (node.action === "end") {
            transitionToPDF();
        } else if (node.nextId) {
            currentNodeId = node.nextId;
            showNode(currentNodeId);
        }
    }
}

function transitionToPDF() {
    stopBgMusic();
    // 1. Sembunyikan tombol lanjut agar tidak diklik lagi
    nextBtn.style.opacity = '0';
    nextBtn.style.pointerEvents = 'none';

    // 2. Fade out karakter duluan
    characterSprite.style.opacity = '0';
    
    // 3. Tunggu 800ms, lalu fade out kotak dialog (bubble teks)
    setTimeout(() => {
        const dialogUi = document.querySelector('.dialog-ui');
        if (dialogUi) {
            dialogUi.style.opacity = '0';
            dialogUi.style.pointerEvents = 'none';
        }
        
        // 4. Transisi masuk ke BOOK INTRO
        setTimeout(() => {
            showBookIntro();
        }, 1200);
        
    }, 800);
}

// =========================================
// NEW BOOK INTERACTION LOGIC
// =========================================
let bookAnimationSession = 0;

function resetBookExperience() {
    bookAnimationSession++; // Invalidate pending animations
    
    const bookScene = document.getElementById('bookScene');
    const physicalBook = document.getElementById('physicalBook');
    const bookPosition = document.getElementById('bookPosition');
    const bookCamera = document.getElementById('bookCamera');
    const bookFrontCover = document.getElementById('bookFrontCover');
    const deskEnv = document.getElementById('deskEnv');
    const interiorPage = document.getElementById('interiorPage');
    const bookInstruction = document.getElementById('bookInstruction');
    const pagePortal = document.getElementById('pagePortal');
    
    // Reset Classes and inline styles
    if (bookScene) {
        bookScene.classList.add('hidden');
        bookScene.style.opacity = '';
    }
    
    if (bookPosition) {
        bookPosition.classList.remove('align-center', 'open-align');
        bookPosition.style.transform = '';
        bookPosition.style.transition = '';
    }
    
    if (physicalBook) {
        physicalBook.classList.remove('focused');
        physicalBook.style.transform = '';
        physicalBook.style.boxShadow = '';
        physicalBook.style.pointerEvents = 'auto';
    }
    
    if (deskEnv) deskEnv.classList.remove('darken');
    
    if (bookFrontCover) {
        bookFrontCover.classList.remove('open');
        bookFrontCover.style.transform = '';
    }
    
    if (interiorPage) {
        interiorPage.classList.remove('brighten');
        interiorPage.style.filter = '';
    }
    
    if (bookCamera) {
        bookCamera.classList.remove('push-back');
        bookCamera.style.transform = '';
        bookCamera.style.transition = '';
    }
    
    // Reset Portal
    if (pagePortal) {
        pagePortal.classList.add('hidden');
        pagePortal.classList.remove('expanding');
        pagePortal.style.cssText = ''; 
    }
    
    if (bookInstruction) bookInstruction.style.display = 'block';
    isBookOpened = false;
    
    // Force reflow so DOM instantly commits these styles
    if (bookScene) void bookScene.offsetWidth;
}

function showBookIntro() {
    resetBookExperience();
    
    const gameContainer = document.getElementById('gameContainer');
    const bgContainer = document.querySelector('.background-container');
    const bookIntroScreen = document.getElementById('bookIntroScreen');
    
    // Hide visual novel
    gameContainer.classList.add('hidden');
    if (bgContainer) bgContainer.classList.add('hidden');
    
    // Show Intro text
    bookIntroScreen.classList.remove('hidden');
    bookIntroScreen.style.opacity = 1;
    
    const session = bookAnimationSession;
    setTimeout(() => {
        if (session !== bookAnimationSession) return;
        bookIntroScreen.classList.add('hidden');
        showBookScene();
    }, 4000);
}

let isBookOpened = false;

function showBookScene() {
    const session = bookAnimationSession;
    
    const bookScene = document.getElementById('bookScene');
    bookScene.classList.remove('hidden');
    bookScene.style.opacity = 1;
    
    const physicalBook = document.getElementById('physicalBook');
    const bookPosition = document.getElementById('bookPosition');
    const bookCamera = document.getElementById('bookCamera');
    const bookFrontCover = document.getElementById('bookFrontCover');
    const deskEnv = document.getElementById('deskEnv');
    const interiorPage = document.getElementById('interiorPage');
    const bookInstruction = document.getElementById('bookInstruction');
    const pagePortal = document.getElementById('pagePortal');
    
    const clickHandler = function() {
        if (isBookOpened || session !== bookAnimationSession) return;
        isBookOpened = true;
        
        if (bookInstruction) bookInstruction.style.display = 'none';
        
        // 0.0s - 0.8s: BOOK FOCUS
        bookPosition.classList.add('align-center');
        physicalBook.classList.add('focused');
        deskEnv.classList.add('darken');
        
        // 0.8s - 1.3s: BOOK ALIGN
        setTimeout(() => {
            if (session !== bookAnimationSession) return;
            bookPosition.classList.remove('align-center');
            bookPosition.classList.add('open-align');
            
            // 1.3s - 2.5s: OPEN FRONT COVER
            setTimeout(() => {
                if (session !== bookAnimationSession) return;
                bookFrontCover.classList.add('open');
                
                // 2.5s - 3.1s: Hold open state
                setTimeout(() => {
                    if (session !== bookAnimationSession) return;
                    
                    // 3.1s: "ENTER THE BOOK" EFFECT
                    bookCamera.classList.add('push-back');
                    interiorPage.classList.add('brighten');
                    
                    // Extract exact rect of the interior page
                    if (pagePortal) {
                        const rect = interiorPage.getBoundingClientRect();
                        pagePortal.style.top = rect.top + 'px';
                        pagePortal.style.left = rect.left + 'px';
                        pagePortal.style.width = rect.width + 'px';
                        pagePortal.style.height = rect.height + 'px';
                        
                        // Show it perfectly over the actual page
                        pagePortal.classList.remove('hidden');
                        
                        // Force reflow
                        void pagePortal.offsetWidth;
                        
                        // Expand to viewport
                        pagePortal.classList.add('expanding');
                        deskEnv.classList.add('darken');
                    }
                    
                    // 4.3s: Swap to real comic reader
                    setTimeout(() => {
                        if (session !== bookAnimationSession) return;
                        
                        // Ensure we always start at Title Page
                        enterComicReader({ start: "title", source: "book" });
                        
                        // Fade portal out over reader
                        setTimeout(() => {
                            if (session !== bookAnimationSession) return;
                            if (pagePortal) pagePortal.style.opacity = 0;
                            setTimeout(() => {
                                if (session !== bookAnimationSession) return;
                                if (pagePortal) pagePortal.classList.add('hidden');
                                bookScene.classList.add('hidden');
                                bookScene.style.opacity = 0;
                            }, 500);
                        }, 150);
                        
                    }, 1200); // Wait for portal expansion
                    
                }, 600); // Hold time
                
            }, 500); // Align time
            
        }, 800); // Focus time
        
    };
    
    physicalBook.addEventListener('click', clickHandler, { once: true });
}

// Fungsi untuk memunculkan pesan (Custom UI)
let toastTimeout;
function showToast(message) {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;
    
    toast.innerText = message;
    toast.classList.add('show');
    
    // Reset timer jika ada
    clearTimeout(toastTimeout);
    
    // Hilangkan setelah 3 detik
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Tombol Navigasi Chapter (Bawah)
document.getElementById('btnPrevChapter').addEventListener('click', () => {
    if (currentChapterIndex > 0) {
        currentChapterIndex--;
        renderComic(currentChapterIndex);
    } else {
        showToast("Ini sudah bab paling awal.");
    }
});

document.getElementById('btnNextChapter').addEventListener('click', () => {
    if (currentChapterIndex < comicChapters.length - 1) {
        currentChapterIndex++;
        renderComic(currentChapterIndex);
    } else {
        closeBookSequence();
    }
});

// Tombol Debug untuk Test Komik Langsung (Skip ke Komik)
document.getElementById('debugTestComicBtn').addEventListener('click', () => {
    stopBgMusic();
    // Hide game UI completely
    const gameContainer = document.getElementById('gameContainer');
    const bgContainer = document.querySelector('.background-container');
    if (gameContainer) gameContainer.classList.add('hidden');
    if (bgContainer) bgContainer.classList.add('hidden');
    
    // Hide text intro just in case
    const bookIntroScreen = document.getElementById('bookIntroScreen');
    if (bookIntroScreen) bookIntroScreen.classList.add('hidden');

    resetBookExperience();
    showBookScene();
});

// Event Listeners
nextBtn.addEventListener('click', handleNext);

// =========================================
// SISTEM PEMBACA KOMIK (WEBTOON / MANGA READER)
// =========================================
let currentChapterIndex = 0; // 0 = Bab 1, 1 = Bab 2

function enterComicReader(config) {
    localStorage.setItem('comicUnlocked', 'true');
    document.getElementById('debugTestComicBtn').style.display = 'block';

    const gameContainer = document.getElementById('gameContainer');
    const pdfContainer = document.getElementById('pdfContainer');
    const bgContainer = document.querySelector('.background-container');
    const comicNavbar = document.getElementById('comicNavbar');
    const comicBottombar = document.getElementById('comicBottombar');
    
    // Sembunyikan game UI
    gameContainer.classList.add('hidden');
    gameContainer.style.opacity = 0;
    if (bgContainer) bgContainer.classList.add('hidden');
    
    // Normalize reader container (Fix stale state leaks)
    pdfContainer.style.transform = 'none';
    pdfContainer.style.opacity = 1;
    pdfContainer.classList.remove('hidden');
    pdfContainer.classList.add('fade-in');
    
    // Reset nav bars
    if (comicNavbar) comicNavbar.classList.remove('hidden-nav');
    if (comicBottombar) comicBottombar.classList.remove('hidden-nav');
    
    // Find Title Page strictly by Title (do not trust index 0 blindly)
    if (config && config.start === "title") {
        let titleIdx = typeof comicChapters !== 'undefined' ? comicChapters.findIndex(c => c.title.toLowerCase().includes("title page") || c.title.toLowerCase().includes("sebelum aku")) : 0;
        currentChapterIndex = titleIdx !== -1 ? titleIdx : 0;
    }
    
    // Mulai render komik gambar
    renderComic(currentChapterIndex);
    
    // Setup Scroll Auto-hide
    setupComicScroll();
}

// Fungsi Render Komik via Gambar JPG/PNG
function renderComic(chapterIndex) {
    const contentEl = document.getElementById('comicContent');
    const loadingEl = document.getElementById('comicLoading');
    const titleEl = document.getElementById('comicTitle');
    
    // Kosongkan isi sebelumnya (hapus gambar dari bab sebelumnya)
    contentEl.innerHTML = '<div id="comicLoading" class="comic-loading">Memuat Komik...</div>';
    
    if (typeof comicChapters === 'undefined') {
        document.getElementById('comicLoading').innerText = "Gagal memuat data komik. File comic_data.js tidak terbaca.";
        return;
    }
    
    // Tarik data chapter dari comic_data.js
    const chapterInfo = comicChapters[chapterIndex];
    if (!chapterInfo) {
        document.getElementById('comicLoading').innerText = "Chapter tidak ditemukan.";
        return;
    }
    
    // Update Judul Navbar
    titleEl.innerText = chapterInfo.title;
    
    // Sembunyikan pesan loading
    document.getElementById('comicLoading').style.display = 'none';
    
    // Loop dan masukkan setiap gambar
    chapterInfo.images.forEach(fileName => {
        const img = document.createElement('img');
        const folderPath = chapterInfo.folder ? `${chapterInfo.folder}/` : '';
        img.src = encodeURI(`komik/${folderPath}${fileName}`);
        img.className = 'comic-page';
        img.loading = 'lazy'; // Ajaib: hanya di-download saat terlihat di layar
        
        contentEl.appendChild(img);
    });
    
    // Otomatis scroll ke atas (kalau pindah dari bab sebelumnya)
    document.getElementById('pdfContainer').scrollTop = 0;
}

// Fitur Sembunyi-Muncul Navbar Saat Scroll & Klik
let isComicScrollSetup = false;

function setupComicScroll() {
    if (isComicScrollSetup) return; // Jangan pasang listener berkali-kali
    isComicScrollSetup = true;
    
    let lastScrollTop = 0;
    const pdfContainer = document.getElementById('pdfContainer');
    const comicNavbar = document.getElementById('comicNavbar');
    const comicBottombar = document.getElementById('comicBottombar');
    const comicContent = document.getElementById('comicContent');

    pdfContainer.addEventListener('scroll', function() {
        let st = pdfContainer.scrollTop;
        
        // Jika scroll ke bawah lebih dari 50px, sembunyikan menu
        if (st > lastScrollTop && st > 50) {
            comicNavbar.classList.add('hidden-nav');
            comicBottombar.classList.add('hidden-nav');
        } 
        // Jika scroll ke atas, munculkan menu
        else if (st < lastScrollTop) {
            comicNavbar.classList.remove('hidden-nav');
            comicBottombar.classList.remove('hidden-nav');
        }
        
        lastScrollTop = st <= 0 ? 0 : st;
    }, false);
    
    // Fitur klik di tengah/area komik untuk menyembunyikan UI
    comicContent.addEventListener('click', function() {
        comicNavbar.classList.toggle('hidden-nav');
        comicBottombar.classList.toggle('hidden-nav');
    });
}

// Tombol Keluar dari Komik
document.getElementById('comicBackBtn').addEventListener('click', () => {
    const gameContainer = document.getElementById('gameContainer');
    const pdfContainer = document.getElementById('pdfContainer');
    const bgContainer = document.querySelector('.background-container');
    
    // Kembalikan game UI (Progress teks tidak akan hilang karena elemen hanya di-hide)
    gameContainer.classList.remove('hidden');
    gameContainer.style.opacity = 1;
    if (bgContainer) {
        bgContainer.classList.remove('hidden');
    }
    
    // Sembunyikan Manga Reader
    pdfContainer.classList.add('hidden');
    pdfContainer.classList.remove('fade-in');
    
    // Note: Scroll posisi pada pdfContainer akan otomatis "tersimpan" 
    // oleh browser saat elemen di-hide menggunakan display: none
});

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        const node = story[currentNodeId];
        // Jangan trigger kalau layar PDF sudah muncul atau kalau lagi milih jawaban
        if (!gameContainer.classList.contains('hidden') && !node.choices) {
            handleNext();
        }
    }
});

// =========================================
// PRELOADER & START SCREEN LOGIC
// =========================================
const assetsToLoad = [
    "aset/anime_school_door.webp",
    "aset/bg_school_rooftop.webp",
    "aset/hai.webp",
    "aset/cile_normal.webp",
    "aset/cile_happy.webp",
    "aset/cile_laughing.webp",
    "aset/cile_pout.webp",
    "aset/cile_teasing.webp",
    "aset/cile_angry.webp",
    "aset/cile_flustered.webp",
    "aset/cile_sad.webp",
    "aset/cile_serious.webp"
];

let loadedCount = 0;

function preloadAssets() {
    const progressBar = document.getElementById('progressBar');
    const loadingPercentage = document.getElementById('loadingPercentage');
    
    if (assetsToLoad.length === 0) {
        showStartScreen();
        return;
    }

    assetsToLoad.forEach(src => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
            loadedCount++;
            updateProgress(progressBar, loadingPercentage);
        };
        img.onerror = () => {
            console.error("Gagal memuat aset:", src);
            loadedCount++; // Tetap lanjut meski gagal agar tidak stuck
            updateProgress(progressBar, loadingPercentage);
        };
    });
}

function updateProgress(bar, text) {
    const percentage = Math.floor((loadedCount / assetsToLoad.length) * 100);
    bar.style.width = percentage + "%";
    text.innerText = percentage + "%";
    
    if (loadedCount >= assetsToLoad.length) {
        setTimeout(showStartScreen, 500); // Beri jeda sedikit saat 100%
    }
}

function showStartScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const startScreen = document.getElementById('startScreen');
    
    // Sembunyikan loading, munculkan start screen
    loadingScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    
    // Tambahkan event listener untuk memulai game
    startScreen.addEventListener('click', startGameCinematic);
}

function startGameCinematic() {
    const startScreen = document.getElementById('startScreen');
    const gameContainer = document.getElementById('gameContainer');
    const bgContainer = document.querySelector('.background-container');
    
    // Mainkan suara pintu digeser dan preload musik perayaan diam-diam
    playDoorSound();
    preloadBgMusic();
    
    // Memicu animasi pintu terbuka
    startScreen.classList.add('open');
    
    // Mulai animasi transisi blur secara bersamaan
    gameContainer.classList.remove('cinematic-blur');
    gameContainer.classList.add('cinematic-focus');
    bgContainer.classList.remove('cinematic-blur');
    bgContainer.classList.add('cinematic-focus');
    
    // Tunggu animasi pintu terbuka selesai (1.5 detik), lalu sembunyikan layar awal dan mulai percakapan
    setTimeout(() => {
        startScreen.classList.add('hidden');
        showNode(currentNodeId);
    }, 1500); 
}

// Mulai preloading saat window dimuat
window.onload = () => {
    // Cek apakah user pernah membuka komik sebelumnya
    if (localStorage.getItem('comicUnlocked') === 'true') {
        document.getElementById('debugTestComicBtn').style.display = 'block';
    }
    
    preloadAssets();
};

// =========================================
// OUTRO AND GALLERY LOGIC
// =========================================
function closeBookSequence() {
    const session = ++bookAnimationSession; 
    
    const pdfContainer = document.getElementById('pdfContainer');
    const bookScene = document.getElementById('bookScene');
    const physicalBook = document.getElementById('physicalBook');
    const bookPosition = document.getElementById('bookPosition');
    const bookCamera = document.getElementById('bookCamera');
    const bookFrontCover = document.getElementById('bookFrontCover');
    
    // Hide comic reader
    pdfContainer.classList.add('hidden');
    pdfContainer.classList.remove('fade-in');
    
    // Show the opened book again
    bookScene.classList.remove('hidden');
    bookScene.style.opacity = 1;
    
    // Reset camera zoom for closing
    bookCamera.classList.remove('push-back');
    bookCamera.style.transition = 'none'; 
    bookCamera.classList.remove('zoom-in'); 
    
    // Close the book
    setTimeout(() => {
        if (session !== bookAnimationSession) return;
        bookCamera.style.transition = '';
        bookFrontCover.classList.remove('open');
        
        // Move book back to desk
        setTimeout(() => {
            if (session !== bookAnimationSession) return;
            bookPosition.classList.remove('open-align');
            physicalBook.classList.remove('focused');
            
            // Fade scene to black
            setTimeout(() => {
                if (session !== bookAnimationSession) return;
                bookScene.classList.add('hidden'); 
                
                // Wait to show Process Intro
                setTimeout(() => {
                    if (session !== bookAnimationSession) return;
                    showProcessIntro();
                }, 1500);
            }, 1000);
            
        }, 1200);
    }, 100);
}

const sketchImages = [
    "SKETCH_PROGRESS_01.webp",
    "SKETCH_PROGRESS_02.webp",
    "SKETCH_PROGRESS_03_CILE_STUDY.webp",
    "SKETCH_PROGRESS_04_FAILED_DRAFT.webp",
    "SKETCH_PROGRESS_05_PANEL_LAYOUT.webp",
    "SKETCH_PROGRESS_06_CILE_MALE_POSE_STUDY.webp",
    "SKETCH_PROGRESS_07_SKETCH_TO_FINAL.webp"
];
let currentSketchIndex = 0;

let bouquetPreloaded = false;
function preloadBouquet() {
    if (bouquetPreloaded) return;
    bouquetPreloaded = true;
    const video = document.getElementById('bouquetVideo');
    if (video) video.load();
}

function showProcessIntro() {
    preloadBouquet();
    const processIntroScreen = document.getElementById('processIntroScreen');
    processIntroScreen.classList.remove('hidden');
    processIntroScreen.style.opacity = 1;
    
    setTimeout(() => {
        processIntroScreen.classList.add('hidden');
        showProcessGallery();
    }, 4000);
}

function showProcessGallery() {
    const gallery = document.getElementById('processGallery');
    gallery.classList.remove('hidden');
    gallery.style.opacity = 1;
    
    renderSketch(currentSketchIndex);
}

function renderSketch(index) {
    const container = document.getElementById('galleryContainer');
    container.innerHTML = ''; // clear
    
    const img = document.createElement('img');
    img.src = `komik/${sketchImages[index]}`;
    img.className = 'sketch-paper active';
    // Random slight rotation for paper effect
    img.style.setProperty('--rot', (Math.random() * 4 - 2).toFixed(2));
    
    container.appendChild(img);
}

document.getElementById('galleryPrev').addEventListener('click', () => {
    if (currentSketchIndex > 0) {
        currentSketchIndex--;
        renderSketch(currentSketchIndex);
    }
});

document.getElementById('galleryNext').addEventListener('click', () => {
    if (currentSketchIndex < sketchImages.length - 1) {
        currentSketchIndex++;
        renderSketch(currentSketchIndex);
    } else {
        // End of gallery
        showFinalScreen();
    }
});

// Mobile swipe logic for gallery
let touchStartX = 0;
let touchEndX = 0;

document.getElementById('processGallery').addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, {passive: true});

document.getElementById('processGallery').addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, {passive: true});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        // Swiped left (next)
        document.getElementById('galleryNext').click();
    }
    if (touchEndX > touchStartX + 50) {
        // Swiped right (prev)
        document.getElementById('galleryPrev').click();
    }
}

function showFinalScreen() {
    const gallery = document.getElementById('processGallery');
    gallery.classList.add('hidden');
    preloadBouquet();
    preloadBgMusic();

    setTimeout(() => {
        const finalScreen = document.getElementById('finalScreen');
        const bouquetVideo = document.getElementById('bouquetVideo');
        finalScreen.classList.remove('hidden');

        // Teks akhir ditahan sampai terbaca jelas, lalu buket masuk perlahan.
        // Intro pembentukan hanya sekali; sesudah itu loop bagian buket muter saja.
        setTimeout(() => {
            const revealBouquet = () => {
                resumeBgMusic();
                if (bouquetVideo) {
                    bouquetVideo.currentTime = 1.4;
                    const playPromise = bouquetVideo.play();
                    if (playPromise) playPromise.catch(() => {});
                    const keepLooping = () => {
                        if (bouquetVideo.currentTime >= 14.95) {
                            bouquetVideo.currentTime -= 11;
                        }
                        requestAnimationFrame(keepLooping);
                    };
                    requestAnimationFrame(keepLooping);
                }
                finalScreen.classList.add('bouquet-visible');
            };
            if (bouquetVideo && bouquetVideo.readyState < 3) {
                let revealed = false;
                const revealOnce = () => {
                    if (revealed) return;
                    revealed = true;
                    revealBouquet();
                };
                bouquetVideo.addEventListener('canplay', revealOnce, { once: true });
                setTimeout(revealOnce, 8000);
            } else {
                revealBouquet();
            }
        }, 7000);
    }, 1000);
}
