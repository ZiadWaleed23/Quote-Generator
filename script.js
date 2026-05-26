// قائمة اقتباسات تجريبية ملهمة ومودرن
const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "Innovate or die. If you don't evolve, you disappear.", author: "Gary Vaynerchuk" },
    { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
    { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
    { text: "Make it simple, but significant.", author: "Don Draper" },
    { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" }
];

// استدعاء عناصر الصفحة
const quoteText = document.getElementById('quote');
const quoteAuthor = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote-btn');
const copyBtn = document.getElementById('copy-btn');
const shareBtn = document.getElementById('share-btn');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// دالة لجلب اقتباس عشوائي
function getNewQuote() {
    // إضافة أنيميشن الاختفاء والظهور
    quoteText.parentElement.classList.add('fade');
    quoteAuthor.classList.add('fade');

    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        const randomQuote = quotes[randomIndex];
        
        quoteText.innerText = randomQuote.text;
        quoteAuthor.innerText = `— ${randomQuote.author}`;
    }, 200);

    // حذف كلاس الأنيميشن بعد ما يخلص عشان يشتغل المرة الجاية
    setTimeout(() => {
        quoteText.parentElement.classList.remove('fade');
        quoteAuthor.classList.remove('fade');
    }, 400);
}

// دالة نسخ الاقتباس
function copyQuote() {
    const fullText = `"${quoteText.innerText}" ${quoteAuthor.innerText}`;
    navigator.clipboard.writeText(fullText).then(() => {
        // تغيير شكل الأيقونة مؤقتاً لتأكيد النسخ
        const originalIcon = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i>';
        copyBtn.style.borderColor = '#23d5ab';
        
        setTimeout(() => {
            copyBtn.innerHTML = originalIcon;
            copyBtn.style.borderColor = '';
        }, 1500);
    });
}

// دالة المشاركة على موقع X (تويتر سابقاً)
function shareQuote() {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent('"' + quoteText.innerText + '" ' + quoteAuthor.innerText)}`;
    window.open(tweetUrl, '_blank');
}

// تفعيل وتغيير الوضع الليلي (Dark Mode)
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.className = 'fas fa-moon';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.className = 'fas fa-sun';
    }
});

// تشغيل الأحداث (Event Listeners)
newQuoteBtn.addEventListener('click', getNewQuote);
copyBtn.addEventListener('click', copyQuote);
shareBtn.addEventListener('click', shareQuote);

// تشغيل اقتباس أول ما الموقع يفتح علطول
window.onload = getNewQuote;