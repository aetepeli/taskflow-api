# TASKFLOW — Görev ve Proje Yönetim Sistemi REST API

TaskFlow, bir yazılım şirketinin ekip içi görevlerini, çalışan sorumluluklarını ve görev durumlarını tek bir servis üzerinden yönetebilmesi için Node.js, Express.js ve TypeScript kullanılarak geliştirilmiş bir REST API projesidir.

## Özellikler

- **RESTful CRUD Operasyonları:** Görev oluşturma, listeleme, tekil detay görüntüleme, güncelleme ve silme
- **Temel Middleware (Logger):** Gelen her isteğin zaman damgası (ISO 8601), HTTP metodu ve endpoint bilgisiyle konsola kayıt altına alınması
- **Katmanlı Mimari:** Route, Controller, Service, Middleware ve Type katmanlarına ayrılmış modüler yapı
- **Kalıcı Veri Yönetimi:** JSON dosya tabanlı veri depolama (`data/tasks.json`)

## Kullanılan Teknolojiler

- **Çalışma Ortamı:** Node.js
- **Web Framework:** Express.js
- **Programlama Dili:** TypeScript
- **Geliştirme Aracı:** tsx
- **API Test Aracı:** Postman

## Proje Klasör Yapısı

```text
taskflow-api/
├── src/
│   ├── app.ts                       # Express yapılandırması, global middleware ve hata yönetimi
│   ├── server.ts                    # Sunucu giriş noktası
│   ├── routes/
│   │   └── task.routes.ts           # /tasks endpoint yönlendirmeleri
│   ├── controllers/
│   │   └── task.controller.ts       # HTTP istek/yanıt yönetimi
│   ├── services/
│   │   └── task.service.ts          # İş mantığı ve JSON dosya okuma/yazma işlemleri
│   ├── middlewares/
│   │   └── logger.middleware.ts     # İstek loglama ara katmanı
│   └── types/
│       └── task.types.ts            # TypeScript veri tipleri ve DTO tanımları
├── data/
│   └── tasks.json                   # Görev kayıtlarının tutulduğu JSON dosyası
├── docs/
│   ├── proje-tanitim.md             # Proje tanıtım dokümanı
│   └── postman-screenshots/         # 5 temel CRUD testine ait Postman ekran görüntüleri
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Gereksinimler

- **Node.js** (v18 veya üzeri önerilir)
- **npm**

## Kurulum ve Çalıştırma

### 1. Projeyi İndirin

```bash
git clone [https://github.com/](https://github.com/)<kullanici-adin>/taskflow-api.git
cd taskflow-api
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Sunucuyu Çalıştırın

**Geliştirme ortamı (canlı yenileme ile):**

```bash
npm run dev
```

**Üretim (production) derlemesi ile:**

```bash
npm run build
npm start
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde ayağa kalkar.

## API Endpoint Listesi

| İşlem                   | HTTP Metodu | Endpoint     | Başarılı Yanıt Kodu |
| :---------------------- | :---------- | :----------- | :-----------------: |
| Yeni Görev Ekleme       | `POST`      | `/tasks`     |    `201 Created`    |
| Tüm Görevleri Listeleme | `GET`       | `/tasks`     |      `200 OK`       |
| Tekil Görev Detayı      | `GET`       | `/tasks/:id` |      `200 OK`       |
| Görev Güncelleme        | `PUT`       | `/tasks/:id` |      `200 OK`       |
| Görev Silme             | `DELETE`    | `/tasks/:id` |      `200 OK`       |

### Örnek Görev Oluşturma İsteği (`POST /tasks`)

```json
{
  "title": "API dokümantasyonunu hazırla",
  "description": "TaskFlow endpoint açıklamaları ve örnekler eklenecek",
  "status": "pending",
  "priority": "high",
  "assignee": "Ahmet"
}
```

## Logger Middleware Çıktısı

Sunucuya gelen tüm istekler otomatik olarak terminalde şu formatta loglanır:

```text
[2026-12-09T13:16:19.372Z] GET /tasks
```

## Dokümantasyon ve Test Kanıtları

- **Proje Tanıtım Dokümanı:** [`docs/proje-tanitim.md`](docs/proje-tanitim.md)
- **Postman Test Ekran Görüntüleri:** [`docs/postman-screenshots/`](docs/postman-screenshots/) klasöründe 5 temel CRUD endpoint'ine ait başarılı test görüntüleri yer almaktadır.
