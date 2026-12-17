// Ödeme formunu HTML içerisinden seçer.
const form = document.querySelector("#odeme-form");

// Form gönderildiğinde çalışacak fonksiyonu tanımlar.
form.addEventListener("submit", function(e) {

    // Sayfanın form gönderimiyle yenilenmesini engeller.
    e.preventDefault();

    // Kart numarasını alır ve boşlukları temizler.
    const kartNo = document.querySelector("#kart-no").value.replace(/\s/g, "");

    // Girilen son kullanma tarihini alır.
    const tarih = document.querySelector("#tarih").value;

    // Girilen CVV numarasını alır.
    const cvv = document.querySelector("#cvv").value;

    // Hata mesajlarının gösterileceği alanları seçer.
    const kartHata = document.querySelector("#kart-hata");
    const tarihHata = document.querySelector("#tarih-hata");
    const cvvHata = document.querySelector("#cvv-hata");

    // Önceki hata mesajlarını temizler.
    kartHata.textContent = "";
    tarihHata.textContent = "";
    cvvHata.textContent = "";

    // Hata olup olmadığını takip eder.
    let hata = false;

    // KART NUMARASI KONTROLÜ

    // Kart numarasının tam olarak 16 rakamdan oluşup oluşmadığını kontrol eder.
    if (!/^\d{16}$/.test(kartNo)) {

        // Kart numarası yanlışsa hata mesajı gösterir.
        kartHata.textContent = "Kart numarası 16 haneli olmalıdır!";

        // Hata bulunduğunu belirtir.
        hata = true;
    }

    // TARİH KONTROLÜ

    // Tarihin AA/YY formatında ve geçerli bir ayla girilip girilmediğini kontrol eder.
    const tarihRegex = /^(0[1-9]|1[0-2])\/(\d{2})$/;

    // Girilen tarih belirtilen formata uymuyorsa çalışır.
    if (!tarihRegex.test(tarih)) {

        // Tarih formatı yanlışsa hata mesajı gösterir.
        tarihHata.textContent = "Geçerli bir tarih giriniz! (AA/YY)";

        // Hata bulunduğunu belirtir.
        hata = true;

    } else {

        // Ay ve yıl bilgilerini birbirinden ayırarak sayıya dönüştürür.
        const [ay, yil] = tarih.split("/").map(Number);

        // Güncel tarih bilgisini alır.
        const simdi = new Date();

        // Güncel yılın son iki rakamını alır.
        const simdikiYil = simdi.getFullYear() % 100;

        // Güncel ayı alır.
        const simdikiAy = simdi.getMonth() + 1;

        // Kartın son kullanma tarihinin geçip geçmediğini kontrol eder.
        if (yil < simdikiYil ||
            (yil === simdikiYil && ay < simdikiAy)) {

            // Kartın tarihi geçmişse hata mesajı gösterir.
            tarihHata.textContent = "Kartın son kullanma tarihi geçmiş!";

            // Hata bulunduğunu belirtir.
            hata = true;
        }
    }

    // CVV KONTROLÜ

    // CVV numarasının tam olarak 3 rakam olup olmadığını kontrol eder.
    if (!/^\d{3}$/.test(cvv)) {

        // CVV yanlışsa hata mesajı gösterir.
        cvvHata.textContent = "CVV 3 haneli olmalıdır!";

        // Hata bulunduğunu belirtir.
        hata = true;
    }

    // Hata varsa aşağıdaki işlemlerin yapılmasını engeller.
    if (hata) {
        return;
    }

    // Bütün bilgiler doğru formatta ise bilgilendirme mesajı gösterir.
    alert("Bilgiler doğru formatta! Bu demo sayfasında gerçek ödeme yapılmamaktadır.");

});