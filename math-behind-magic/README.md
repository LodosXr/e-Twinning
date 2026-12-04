# Math Behind the Magic - eTwinning Projesi

Modern teknolojinin matematiksel temellerini keşfeden 9 haftalık uluslararası bir öğrenci projesi.

## 🚀 Proje Özellikleri

- **Bilingual (Türkçe / İngilizce)**: TR varsayılan, EN ikincil dil (URL önekleri /tr ve /en)
- **Magazine Kalitesinde Tasarım**: Sinematik hero, zengin animasyonlar
- **Sıfır Runtime Hatası**: Hydration hataları, kırık resim linkleri, UTF-8 kodlama sorunları önlenmiş
- **Responsive**: Mobil ve masaüstü için optimize edilmiş
- **Erişilebilir**: WCAG AA kontrast, klavye navigasyonu, ekran okuyucu desteği

## 🛠️ Teknoloji Yığını

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **next-intl** (i18n)
- **framer-motion** (animasyonlar)
- **lucide-react** (ikonlar)
- **particles.js** (hero efekti)

## 📁 Proje Yapısı

```
math-behind-magic/
├── content/
│   ├── haftalar/          # Haftalık veriler (JSON)
│   │   ├── hafta-01.json
│   │   ├── hafta-02.json
│   │   └── ...
│   └── oyunlar.json       # Oyun verileri
├── public/
│   └── images/
│       ├── logos/         # Logo dosyaları
│       ├── games/         # Oyun thumbnail'ları
│       └── haftalar/      # Hafta fotoğrafları
├── src/
│   ├── app/
│   │   └── [locale]/      # Dil tabanlı sayfalar
│   ├── components/        # React bileşenleri
│   ├── config/            # Konfigürasyon dosyaları
│   ├── i18n/              # i18n ayarları
│   └── messages/          # Çeviri dosyaları
```

## 📝 Yeni Hafta Ekleme

1. **JSON Dosyası Oluştur**

   `content/haftalar/` klasörüne yeni bir JSON dosyası oluşturun (örn: `hafta-04.json`):

   ```json
   {
     "week": 4,
     "phase": 2,
     "dateTR": "Ocak 2025",
     "dateEN": "January 2025",
     "titleTR": "Hafta Başlığı",
     "titleEN": "Week Title",
     "summaryTR": "Hafta özeti Türkçe",
     "summaryEN": "Week summary in English",
     "learnedTR": "Öğrenilenler Türkçe",
     "learnedEN": "What we learned in English",
     "learnedBy": "Katılımcılar",
     "photoCount": 10,
     "products": [
       {
         "labelTR": "Ürün Adı",
         "labelEN": "Product Name",
         "url": "https://example.com"
       }
     ]
   }
   ```

2. **Fotoğrafları Ekleme**

   `public/images/haftalar/hafta-04/` klasörünü oluşturun ve fotoğrafları ekleyin:
   ```
   public/images/haftalar/hafta-04/
   ├── 1.webp
   ├── 2.webp
   └── ...
   ```

3. **Sayfa Oluşturma (Opsiyonel)**

   Detaylı hafta sayfası için `src/app/[locale]/haftalar/[hafta]/page.tsx` oluşturun.

## 🎨 Logo Değiştirme

Logolar `public/images/logos/` klasöründedir. Mevcut logoları kendi logolarınızla değiştirin:

1. **Okul Logosu**: `okul-logo.svg`
2. **eTwinning Logosu**: `etwinning-logo.svg`
3. **Erasmus+ Logosu**: `erasmus-logo.svg`

Logolar SVG formatında olmalı ve yaklaşık 100x100 piksel boyutunda olmalıdır.

## 🌐 Çeviri Ekleme

Çeviriler `src/messages/` klasöründedir:

- `tr.json` - Türkçe çeviriler
- `en.json` - İngilizce çeviriler

Yeni bir çeviri anahtarı eklemek için her iki dosyaya da aynı anahtarı ekleyin:

```json
// tr.json
{
  "nav": {
    "newPage": "Yeni Sayfa"
  }
}

// en.json
{
  "nav": {
    "newPage": "New Page"
  }
}
```

## 🚀 Geliştirme

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Production build
npm run build

# Production sunucusunu başlat
npm start
```

Uygulama `http://localhost:3000` adresinde çalışacaktır.

## ⚠️ Önemli Kurallar

### 1. Hydration Hatası Önleme
- `src/app/[locale]/layout.tsx`'de `<html>` ve `<body>` etiketlerinde `suppressHydrationWarning` kullanılır
- `<body>` statik Tailwind class string'i kullanır: `min-h-full flex flex-col bg-[#F7F5F0] text-[#14181F]`
- `Date.now()` veya `Math.random()` ilk render değerleri için kullanılmaz

### 2. Türkçe Karakterler (UTF-8)
- Tüm `.json`, `.ts`, ve `.tsx` dosyaları UTF-8 kodlamasında kaydedilir
- Türkçe karakterler (ç, ğ, ı, ö, ş, ü) doğrudan kullanılır, HTML entity'leri kullanılmaz

### 3. Resim Fallback
- `next/image` veya `<img>` ile resim render edilirken `onError` handler uygulanır
- Resim yüklenemezse matematik sembolü (∑, π, √) ve gradient arka plan (#E5E1D8 → #D1CDC4) ile stil edilmiş fallback `<div>` gösterilir
- Kırık resim ikonu asla görünmez

### 4. Header Kontrast
- Header sadece Ana Sayfa hero'unda (koyu) transparandır
- Diğer tüm sayfalarda (Sergi, Haftalar vb.) header katı koyu arka plana sahiptir (`bg-[#0B1020]/95 backdrop-blur-md`)
- Beyaz metin açık kağıt arka planına karşı okunabilir

## 🎨 Renk Paleti

- Light bg: `#F7F5F0`
- Dark bg: `#0B1020` → `#071526`
- Text (light): `#14181F`
- Text (dark): `#E8ECF5`
- Deep Blue: `#1F5C8B`
- Amber CTA: `#E8A33D`
- Cyan: `#22D3EE`
- Phase Colors: 1:`#10B981`, 2:`#3B82F6`, 3:`#F59E0B`, 4:`#8B5CF6`

## 📝 Lisans

© 2024-2025 Math Behind the Magic. Tüm hakları saklıdır.
