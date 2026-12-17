<?php

// Sadece POST isteğini kabul et
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    // Sayfaya form gönderimi dışında erişilirse işlemi durdurur.
    exit("Geçersiz istek!");
}

// Formdan gelen bilgileri al ve temizle
$isim = trim($_POST["isim"] ?? "");
$mail = trim($_POST["mail"] ?? "");
$telefon = trim($_POST["telefon"] ?? "");

// Sunucu tarafında boş alan kontrolü
if ($isim === "" || $mail === "" || $telefon === "") {
    // Herhangi bir alan boşsa işlemi durdurur.
    exit("Lütfen bütün alanları doldurun!");
}

// E-posta kontrolü
if (!filter_var($mail, FILTER_VALIDATE_EMAIL)) {
    // E-posta adresinin geçerli olup olmadığını kontrol eder.
    exit("Geçerli bir e-posta adresi giriniz!");
}

// Telefon kontrolü
if (!preg_match("/^0?5[0-9]{9}$/", $telefon)) {
    // Telefon numarasının belirlenen formata uygunluğunu kontrol eder.
    exit("Geçerli bir telefon numarası giriniz!");
}

// İsim alanındaki satır atlamalarını temizle
$isim = str_replace(["\r", "\n"], " ", $isim);

// XSS saldırılarına karşı verileri güvenli hale getir
// HTML içerisinde özel karakterlerin zararsız metin olarak gösterilmesini sağlar.
$guvenliIsim = htmlspecialchars($isim, ENT_QUOTES, "UTF-8");
$guvenliMail = htmlspecialchars($mail, ENT_QUOTES, "UTF-8");
$guvenliTelefon = htmlspecialchars($telefon, ENT_QUOTES, "UTF-8");

// Kayıt tarihini oluştur
// Güncel tarih ve saati belirtilen formatta alır.
$tarih = date("d.m.Y H:i:s");

// Bilgileri kayitlar.txt dosyasına kaydet
// Formdan gelen bilgileri tek satır halinde birleştirir.
$kayit = "Tarih: $tarih | İsim: $guvenliIsim | E-posta: $guvenliMail | Telefon: $guvenliTelefon" . PHP_EOL;

// Bilgileri dosyanın sonuna ekleyerek kaydeder ve dosyayı yazma sırasında kilitler.
$dosya = file_put_contents("kayitlar.txt", $kayit, FILE_APPEND | LOCK_EX);

// Kayıt başarısızsa
if ($dosya === false) {
    // Dosyaya kayıt yapılamazsa hata mesajı gösterir.
    exit("Kayıt sırasında bir hata oluştu.");
}

?>

<!DOCTYPE html>
<html lang="tr">
<head>
    <!-- Türkçe karakterlerin doğru görüntülenmesini sağlar. -->
    <meta charset="UTF-8">

    <!-- Sayfanın mobil cihazlara uyumlu görüntülenmesini sağlar. -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Tarayıcı sekmesinde görünen sayfa başlığını belirler. -->
    <title>Mesajınız Alındı | AppleDash</title>

    <!-- Sayfanın tasarımını belirleyen CSS kodları. -->
    <style>
        * {
            /* Tüm elementlerin dış ve iç boşluklarını sıfırlar. */
            margin: 0;
            padding: 0;

            /* Genişlik ve yükseklik hesabına iç boşluk ve kenarlığı dahil eder. */
            box-sizing: border-box;

            /* Sayfanın genel yazı tipini belirler. */
            font-family: Arial, sans-serif;
        }

        body {
            /* Sayfanın arka plan rengini belirler. */
            background: #f4f4f4;

            /* Sayfanın en az ekran yüksekliğinde olmasını sağlar. */
            min-height: 100vh;

            /* İçerikleri esnek kutu sistemiyle hizalar. */
            display: flex;

            /* İçeriği yatayda ortalar. */
            justify-content: center;

            /* İçeriği dikeyde ortalar. */
            align-items: center;

            /* Sayfanın kenarlarına boşluk ekler. */
            padding: 20px;
        }

        .onay-kutusu {
            /* Onay kutusunun arka planını beyaz yapar. */
            background: white;

            /* Kutunun genişliğinin bulunduğu alanı aşmasını engeller. */
            width: 100%;
            max-width: 550px;

            /* Kutunun iç boşluğunu ayarlar. */
            padding: 40px;

            /* Kutunun köşelerini yuvarlatır. */
            border-radius: 20px;

            /* Kutunun içindeki yazıları ortalar. */
            text-align: center;

            /* Kutuya gölge efekti verir. */
            box-shadow: 0 5px 25px rgba(0,0,0,0.1);
        }

        .ikon {
            /* Onay işaretinin boyutunu belirler. */
            font-size: 55px;

            /* Onay işaretinin rengini belirler. */
            color: #533B3B;

            /* Alt tarafta boşluk bırakır. */
            margin-bottom: 20px;
        }

        h1 {
            /* Ana başlığın rengini belirler. */
            color: #533B3B;

            /* Başlığın alt boşluğunu ayarlar. */
            margin-bottom: 15px;
        }

        p {
            /* Paragrafların yazı rengini belirler. */
            color: #666;

            /* Paragraf yazı boyutunu belirler. */
            font-size: 16px;

            /* Satırlar arasındaki mesafeyi ayarlar. */
            line-height: 1.6;
        }

        .bilgiler {
            /* Kullanıcı bilgilerinin bulunduğu alanın arka planını belirler. */
            background: #f4eeee;

            /* Bilgi kutusunun iç boşluğunu ayarlar. */
            padding: 20px;

            /* Bilgi kutusunun köşelerini yuvarlatır. */
            border-radius: 12px;

            /* Kutunun üst ve alt dış boşluğunu ayarlar. */
            margin: 25px 0;

            /* Bilgileri sola hizalar. */
            text-align: left;
        }

        .bilgiler p {
            /* Bilgi satırları arasındaki boşluğu ayarlar. */
            margin: 10px 0;

            /* Bilgi yazılarının rengini belirler. */
            color: #333;

            /* Uzun metinlerin kutudan taşmasını engeller. */
            overflow-wrap: anywhere;
        }

        .btn {
            /* Bağlantının buton gibi görünmesini sağlar. */
            display: inline-block;

            /* Butonun arka plan rengini belirler. */
            background: #533B3B;

            /* Buton yazısının rengini beyaz yapar. */
            color: white;

            /* Bağlantının alt çizgisini kaldırır. */
            text-decoration: none;

            /* Butonun iç boşluğunu ayarlar. */
            padding: 13px 25px;

            /* Butonun köşelerini yuvarlatır. */
            border-radius: 8px;

            /* Butonun üst tarafına boşluk ekler. */
            margin-top: 15px;
        }

        .btn:hover {
            /* Fare butonun üzerine geldiğinde rengini değiştirir. */
            background: #382727;
        }
    </style>
</head>

<body>

    <!-- Kullanıcıya gösterilecek onay kutusunu oluşturur. -->
    <div class="onay-kutusu">

        <!-- İşlem başarılı olduğunu gösteren onay işaretidir. -->
        <div class="ikon">✓</div>

        <!-- Kullanıcıya teşekkür başlığını gösterir. -->
        <h1>Teşekkür Ederiz!</h1>

        <!-- Form bilgilerinin başarıyla alındığını bildirir. -->
        <p>İletişim bilgileriniz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.</p>

        <!-- Kullanıcının gönderdiği bilgilerin gösterildiği alanı oluşturur. -->
        <div class="bilgiler">

            <!-- PHP ile güvenli isim bilgisini ekrana yazdırır. -->
            <p><strong>İsim:</strong> <?php echo $guvenliIsim; ?></p>

            <!-- PHP ile güvenli e-posta bilgisini ekrana yazdırır. -->
            <p><strong>E-posta:</strong> <?php echo $guvenliMail; ?></p>

            <!-- PHP ile güvenli telefon bilgisini ekrana yazdırır. -->
            <p><strong>Telefon:</strong> <?php echo $guvenliTelefon; ?></p>

            <!-- Formun gönderildiği tarih ve saati ekrana yazdırır. -->
            <p><strong>Gönderim Tarihi:</strong> <?php echo $tarih; ?></p>

        </div>

        <!-- Tıklandığında kullanıcıyı ana sayfaya yönlendirir. -->
        <a href="index.html" class="btn">Ana Sayfaya Dön</a>

    </div>

</body>
</html>