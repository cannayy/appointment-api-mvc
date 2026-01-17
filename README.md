# Appointment Management API

## Proje Açıklaması
Bu proje, Sunucu Tabanlı Programlama dersi kapsamında geliştirilmiş,
MVC mimarisi kullanılarak tasarlanmış bir RESTful API uygulamasıdır.

Uygulama, bir işletme için randevu yönetimini sağlamaktadır.

---

## Senaryo
Müşteriler belirli tarih ve saatler için randevu oluşturabilir.
Sistem, randevuları listeleme, güncelleme, iptal etme ve silme işlemlerini destekler.

---

## İş Kuralları (Özel Senaryolar)
1. Geçmiş tarihli randevu oluşturulamaz.
2. Aynı tarih ve saat için ikinci randevu alınamaz.
3. İptal edilmiş randevu silinemez.

---

## Kullanılan Teknolojiler
- Node.js
- Express.js
- Sequelize ORM
- MySQL
- MVC Mimari Yapısı

---

## Kurulum Adımları
```bash
npm install
cp .env.example .env
npm run dev

## API Endpoint Listesi

### Appointment
- POST /api/appointments → Randevu oluştur
- GET /api/appointments → Randevuları listele
- GET /api/appointments/:id → Randevu detayı
- PUT /api/appointments/:id → Randevu güncelle
- PATCH /api/appointments/:id/cancel → Randevu iptal et
- DELETE /api/appointments/:id → Randevu sil


---

## ER Diyagramı

Sistem üç ana varlık üzerinden modellenmiştir:

- Customer
- Service
- Appointment

Customer ile Appointment arasında bire-çok (1-N),  
Service ile Appointment arasında bire-çok (1-N) ilişki bulunmaktadır.

ER diyagramı PNG formatında repository içerisinde yer almaktadır.

---

## Environment

`.env.example` dosyası proje içerisinde yer almaktadır.
