# TASKFLOW — Proje Tanıtım Dokümanı

## 1. Projenin Amacı

**TaskFlow**, yazılım ekiplerinin günlük görevlerini, çalışan atamalarını ve iş süreçlerindeki durum değişikliklerini merkezi bir servis üzerinden yönetebilmesi amacıyla geliştirilmiş bir **Görev ve Proje Yönetim Sistemi REST API**'sidir.

Proje kapsamında; Node.js çalışma ortamı, Express.js ile sunucu geliştirme, REST API tasarımı, katmanlı routing yapısı, temel middleware (logger) kullanımı, CRUD operasyonları ve JSON tabanlı kalıcı veri yönetimi yetkinliklerinin gerçek hayat senaryosuna uygun biçimde uygulanması hedeflenmiştir.

## 2. Proje Senaryosu

Bir yazılım şirketi, geliştirme ekibi içindeki görevlerin takibini, çalışanlara atanmasını, önceliklendirilmesini ve yaşam döngüsü boyunca güncellenmesini tek bir backend API üzerinden yürütmek istemektedir.

Bu ihtiyacı karşılamak üzere geliştirilen sistem aşağıdaki temel işlevleri destekler:

- Ekip adına yeni görevlerin oluşturulması
- Sistemde kayıtlı tüm görevlerin listelenmesi
- Benzersiz kimlik (`id`) üzerinden belirli bir görevin detaylarının görüntülenmesi
- Mevcut görevlerin başlık, açıklama, durum, öncelik ve atanan kişi bilgilerinin güncellenmesi
- İptal edilen veya artık gerekli olmayan görevlerin sistemden silinmesi
- Sunucuya ulaşan her HTTP isteğinin takip ve denetim amacıyla zaman damgasıyla loglanması

## 3. Sistem Mimarisi ve Kod Organizasyonu

Proje, sürdürülebilirlik ve okunabilirlik gözetilerek TypeScript ile katmanlı mimari yaklaşımında yapılandırılmıştır:

- **Routing Katmanı (`src/routes/task.routes.ts`):** `/tasks` kaynağına gelen HTTP isteklerini ilgili controller metodlarına yönlendirir.
- **Controller Katmanı (`src/controllers/task.controller.ts`):** İstek gövdesini ve parametrelerini işler, temel zorunlu alan kontrolünü yapar ve uygun HTTP durum kodlarıyla standart JSON yanıtları döner.
- **Service Katmanı (`src/services/task.service.ts`):** Görev ekleme, okuma, güncelleme ve silme iş mantığını yönetir; verileri `data/tasks.json` dosyasında kalıcı olarak saklar.
- **Middleware Katmanı (`src/middlewares/logger.middleware.ts`):** Uygulamaya gelen tüm istekleri yakalayarak `[ISO-8601 Zaman Damgası] HTTP_METODU ENDPOINT` formatında kayıt altına alır.
- **Tip Tanımları (`src/types/task.types.ts`):** Görev nesnesi (`Task`), oluşturma (`CreateTaskDTO`) ve güncelleme (`UpdateTaskDTO`) sözleşmelerini tip güvenliğiyle belirler.
- **Uygulama ve Sunucu Ayrımı (`src/app.ts`, `src/server.ts`):** Express yapılandırması ve global hata yönetimi (`404 Not Found` / `500 Internal Server Error`) sunucu başlatma dosyasından ayrıştırılmıştır.

## 4. Veri Modeli Tasarımı

Görev kayıtları `data/tasks.json` içerisinde dizi formatında tutulur. Her bir görev nesnesi aşağıdaki alanlara sahiptir:

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "API dokümantasyonunu hazırla",
  "description": "TaskFlow endpoint açıklamaları ve örnekler eklenecek",
  "status": "pending",
  "priority": "high",
  "assignee": "Ahmet",
  "createdAt": "2026-12-09T13:20:00.000Z",
  "updatedAt": "2026-12-09T13:20:00.000Z"
}
```

| Alan          | Veri Tipi           | Zorunluluk | Açıklama                                                                    |
| :------------ | :------------------ | :--------: | :-------------------------------------------------------------------------- |
| `id`          | `string` (UUID)     |  Otomatik  | Göreve sistem tarafından atanan benzersiz kimlik                            |
| `title`       | `string`            |  Zorunlu   | Görev başlığı                                                               |
| `description` | `string`            | Opsiyonel  | Göreve ait açıklama (varsayılan: `""`)                                      |
| `status`      | `string`            | Opsiyonel  | Görev durumu: `pending`, `in-progress`, `completed` (varsayılan: `pending`) |
| `priority`    | `string`            | Opsiyonel  | Öncelik seviyesi: `low`, `medium`, `high` (varsayılan: `medium`)            |
| `assignee`    | `string`            | Opsiyonel  | Görevin atandığı ekip üyesi (varsayılan: `unassigned`)                      |
| `createdAt`   | `string` (ISO 8601) |  Otomatik  | Görevin oluşturulma zamanı                                                  |
| `updatedAt`   | `string` (ISO 8601) |  Otomatik  | Görevin son güncellenme zamanı                                              |

## 5. API Tasarımı (Endpoint Özeti)

Sistem, `/tasks` ana kaynağı altında 5 temel CRUD operasyonunu sunar:

1. **Görev Ekleme (`POST /tasks`)**
   - JSON gövdesiyle yeni bir görev oluşturur; `title` alanı eksikse `400 Bad Request` döner.
   - Başarılı işlemde oluşturulan görevle birlikte `201 Created` döner.
2. **Tüm Görevleri Listeleme (`GET /tasks`)**
   - Kayıtlı tüm görevleri toplam kayıt sayısı (`count`) ve liste (`data`) halinde `200 OK` koduyla döner.
3. **Tekil Görev Detayı (`GET /tasks/:id`)**
   - Belirtilen `id` değerine sahip görevi `200 OK` koduyla döner; kayıt bulunamazsa `404 Not Found` yanıtı üretir.
4. **Görev Güncelleme (`PUT /tasks/:id`)**
   - Gönderilen alanları mevcut kayıt üzerinde günceller, `updatedAt` zaman damgasını yeniler ve `200 OK` döner; kayıt yoksa `404 Not Found` döner.
5. **Görev Silme (`DELETE /tasks/:id`)**
   - Belirtilen görevi veri kaynağından kaldırır ve silinen kaydı `200 OK` koduyla döner; kayıt yoksa `404 Not Found` döner.

## 6. Test ve Doğrulama

Geliştirilen tüm CRUD endpoint'leri **Postman** üzerinden sırasıyla test edilmiş; istek/yanıt gövdeleri, HTTP durum kodları ve Logger middleware çıktıları doğrulanmıştır. Her bir operasyona ait başarılı test ekran görüntüleri repo içerisindeki `docs/postman-screenshots/` dizininde yer almaktadır.
