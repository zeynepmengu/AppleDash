// Arama formunu HTML içerisinden seçer.
const searchForm = document.querySelector(".search-form");

// Sepet panelini HTML içerisinden seçer.
const cartItem = document.querySelector(".cart-items-container");

// Navigasyon menüsünü seçer.
const navbar = document.querySelector(".navbar");

// Arama, sepet ve menü butonlarını seçer.
const searchBtn = document.querySelector("#search-btn");
const cartBtn = document.querySelector("#cart-btn");
const menuBtn = document.querySelector("#menu-btn");

// Arama butonu
searchBtn.addEventListener("click", function(e) {
    // Tıklama olayının üst elementlere yayılmasını engeller.
    e.stopPropagation();

    // Arama formunun açılıp kapanmasını sağlar.
    searchForm.classList.toggle("active");
});

// Sepet butonu
cartBtn.addEventListener("click", function(e) {
    // Tıklama olayının üst elementlere yayılmasını engeller.
    e.stopPropagation();

    // Sepet panelinin açılıp kapanmasını sağlar.
    cartItem.classList.toggle("active");
});

// Menü butonu
menuBtn.addEventListener("click", function(e) {
    // Tıklama olayının üst elementlere yayılmasını engeller.
    e.stopPropagation();

    // Navigasyon menüsünün açılıp kapanmasını sağlar.
    navbar.classList.toggle("active");
});

// Açık alanların dışına tıklanınca kapat
document.addEventListener("click", function(e) {

    // Tıklanan yer arama formunun veya butonunun dışındaysa aramayı kapatır.
    if (!searchForm.contains(e.target) && !searchBtn.contains(e.target)) {
        searchForm.classList.remove("active");
    }

    // Tıklanan yer sepet panelinin veya butonunun dışındaysa sepeti kapatır.
    if (!cartItem.contains(e.target) && !cartBtn.contains(e.target)) {
        cartItem.classList.remove("active");
    }

    // Tıklanan yer menünün veya butonunun dışındaysa menüyü kapatır.
    if (!navbar.contains(e.target) && !menuBtn.contains(e.target)) {
        navbar.classList.remove("active");
    }
});


// KARANLIK TEMA KODLARI

// Tema değiştirme butonunu seçiyoruz
const themeBtn = document.querySelector("#theme-btn");

// Butona tıklandığında çalışacak kod
themeBtn.addEventListener("click", function() {
    // Karanlık tema sınıfını açıp kapatıyoruz
    document.body.classList.toggle("dark-mode");

    // Butonun ikonunu değiştiriyoruz
    // Sayfada karanlık tema varsa güneş ikonu gösterilir.
    if (document.body.classList.contains("dark-mode")) {
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';

    // Karanlık tema yoksa ay ikonu gösterilir.
    } else {
        themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

/* İLETİŞİM KISMI */

// İletişim formunu seçiyoruz
const form = document.querySelector("#iletisim-form");

// Form gönderildiğinde çalışacak fonksiyonu tanımlar.
form.addEventListener("submit", function(e) {

    // Sayfanın yenilenmesini engelliyoruz
    e.preventDefault();

    // Form elemanlarını seçiyoruz
    const isim = document.querySelector("#isim");
    const mail = document.querySelector("#mail");
    const telefon = document.querySelector("#telefon");

    // Hata olup olmadığını takip etmek için başlangıçta false değeri verir.
    let hataVar = false;

    // Eski hata mesajlarını temizliyoruz
    // Sayfadaki tüm hata mesajı alanlarını seçer.
    document.querySelectorAll(".hata-mesaji").forEach(function(hata) {
        hata.textContent = "";
    });

    // Hatalı olarak işaretlenmiş alanların hata sınıfını kaldırır.
    document.querySelectorAll(".hatali").forEach(function(eleman) {
        eleman.classList.remove("hatali");
    });

    // Boş alan kontrolü
    // İsim, e-posta ve telefon alanlarını tek tek kontrol eder.
    [isim, mail, telefon].forEach(function(eleman) {

        // Alanın boş veya sadece boşluklardan oluşup oluşmadığını kontrol eder.
        if (eleman.value.trim() === "") {

            // Boş alanın hemen yanındaki hata mesajı bölümüne uyarı yazar.
            eleman.nextElementSibling.textContent = "Bu alan boş bırakılamaz!";

            // Hatalı alanı CSS ile kırmızı çerçeveli hale getirir.
            eleman.classList.add("hatali");

            // Formda hata bulunduğunu belirtir.
            hataVar = true;
        }

    });

    // E-posta kontrolü

    // E-posta adresinin geçerli formatta olup olmadığını kontrol eden düzenli ifadedir.
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // E-posta boş değilse ve formatı yanlışsa çalışır.
    if (mail.value.trim() !== "" && !emailRegex.test(mail.value.trim())) {

        // E-posta alanının yanına hata mesajı yazar.
        mail.nextElementSibling.textContent = "Geçerli bir e-posta adresi giriniz!";

        // E-posta alanını hatalı olarak işaretler.
        mail.classList.add("hatali");

        // Formda hata bulunduğunu belirtir.
        hataVar = true;
    }

    // Telefon kontrolü

    // Telefon numarasının Türkiye cep telefonu formatına uygunluğunu kontrol eder.
    const telefonRegex = /^0?5[0-9]{9}$/;

    // Telefon boş değilse ve belirtilen formata uymuyorsa çalışır.
    if (telefon.value.trim() !== "" && !telefonRegex.test(telefon.value.trim())) {

        // Telefon alanının yanına hata mesajı yazar.
        telefon.nextElementSibling.textContent = "Geçerli bir telefon numarası giriniz!";

        // Telefon alanını hatalı olarak işaretler.
        telefon.classList.add("hatali");

        // Formda hata bulunduğunu belirtir.
        hataVar = true;
    }

    // Hata varsa işlemi durdur
    if (hataVar) {
        return;
    }

    // Bütün bilgiler doğruysa PHP dosyasına gönder
    // Hata bulunmadığında formun sunucuya gönderilmesini sağlar.
    if (!hataVar) {
        form.submit();
    }
});