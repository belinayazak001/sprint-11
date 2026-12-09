# Kampüs Etkinlikleri — Frontend Projesi

Bu proje, kampüsteki seminer, atölye, söyleşi ve yarışma gibi etkinliklerin takibi, yönetimi ve duyurusu için geliştirilmiş modern bir React frontend uygulamasıdır.

- **Canlı Yayın (Vercel):** https://belinayazak-frontend.vercel.app
- **Geliştirici:** Belinay Azak (2416501028)

---

##  Proje Özellikleri ve Yönergeler

1. **10 Adet Router Tanımı:**
   - `/` (Ana Sayfa - Yaklaşan 2 Etkinlik)
   - `/events` (Tüm Etkinlikler Listesi)
   - `/events/:id` (Etkinlik Detay & Künye Sayfası)
   - `/management` (Etkinlik Yönetim Tablosu)
   - `/add-event` (Yeni Etkinlik Ekleme Formu)
   - `/edit-event/:id` (Etkinlik Güncelleme Formu)
   - `/login` (Giriş Yap Sayfası)
   - `/register` (Kayıt Ol Sayfası)
   - `/forgot-password` (Şifremi Unuttum Sayfası)
   - `/profile` (Kullanıcı Profil Sayfası)
   - `*` (404 Bulunamadı Sayfası)

2. **Global State & Context API (`AppContext`):**
   - Etkinlik ekleme, güncelleme, silme, arama ve kategoriye göre filtreleme işlevleri global state üzerinde yönetilmektedir.
   - Silme işlemi öncesinde kullanıcıdan onay (`window.confirm`) alınmaktadır.

3. **Form Doğrulamaları (Validation):**
   - Giriş Yap, Kayıt Ol ve Etkinlik Formlarında zorunlu alan, karakter uzunluğu ve biçim kontrolleri uygulanmıştır.
   - Hatalı veya eksik girişlerde form girdileri pembe dolgulu/kırmızı çerçeveli hale gelmekte ve alanların altlarında özel uyarı mesajları görüntülenmektedir.

4. **Tasarım ve Duyarlılık (Responsive):**
   - Orijinal yeşil-beyaz tema (`#789c27`), Serif yazı tipleri ve kart/tablo düzeni birebir uygulanmıştır.
   - Mobil ve masaüstü görünümler tam uyumludur.
   - Tarayıcı sekme başlıkları (`document.title`) aktif sayfaya göre dinamik olarak güncellenmektedir.