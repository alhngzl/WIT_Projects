// Vücut Kitle Endeksi (VKİ) hesaplama fonksiyonu
function vkiHesapla(kilo, boy) {
    // VKİ formülü: kilo / (boy * boy) (Boy metre cinsinden olmalı, örn: 1.75)
    let vki = kilo / (boy * boy);

    // Sonucu virgülden sonra 2 basamak olacak şekilde yuvarlayalım
    const yuvarlanmisVki = vki.toFixed(2);

    // Durumu belirleyelim
    let durum = "";
    if (vki < 18.5) {
        durum = "Zayıf";
    } else if (vki >= 18.5 && vki < 25) {
        durum = "Normal kilolu";
    } else if (vki >= 25 && vki < 30) {
        durum = "Fazla kilolu";
    } else {
        durum = "Obez";
    }

    // Sonucu konsola yazdıralım
    console.log("Vücut Kitle Endeksiniz: " + yuvarlanmisVki);
    console.log("Durumunuz: " + durum);
    console.log("---------------")
}

// Örnek kullanım: 70 kg, 1.75 metre
vkiHesapla(70, 1.75);