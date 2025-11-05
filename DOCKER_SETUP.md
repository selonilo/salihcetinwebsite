# Docker Deployment Guide

Bu proje Docker container olarak çalıştırılabilir.

## Docker Compose ile Çalıştırma (Önerilen)

\`\`\`bash
# Container'ı arka planda başlat
docker-compose up -d
\`\`\`

Bu komut:
- Docker image'ını otomatik olarak oluşturur
- Container'ı `salihcetinwebsite` adıyla başlatır
- 5556 portunda çalıştırır
- `unless-stopped` restart policy ile yapılandırır

### Docker Compose Komutları

\`\`\`bash
# Container'ı durdur ve sil
docker-compose down

# Container'ı yeniden başlat
docker-compose restart

# Logları görüntüle
docker-compose logs -f

# Container durumunu kontrol et
docker-compose ps

# Kod değişikliklerinden sonra yeniden build et ve başlat
docker-compose up -d --build
\`\`\`

## Manuel Docker Komutları (Alternatif)

### Docker Image Oluşturma

\`\`\`bash
# Docker image'ı oluştur
docker build -t salihcetinwebsite .
\`\`\`

### Docker Container Çalıştırma

\`\`\`bash
# Container'ı 5556 portunda çalıştır
docker run -d \
  --name salihcetinwebsite \
  -p 5556:3000 \
  --restart unless-stopped \
  salihcetinwebsite
\`\`\`

### Kullanışlı Docker Komutları

\`\`\`bash
# Container'ı durdur
docker stop salihcetinwebsite

# Container'ı başlat
docker start salihcetinwebsite

# Container'ı yeniden başlat
docker restart salihcetinwebsite

# Container loglarını görüntüle
docker logs salihcetinwebsite

# Container loglarını canlı takip et
docker logs -f salihcetinwebsite

# Container'ı sil
docker rm -f salihcetinwebsite

# Image'ı sil
docker rmi salihcetinwebsite
\`\`\`

### Container'ı Güncelleme

\`\`\`bash
# Eski container'ı durdur ve sil
docker stop salihcetinwebsite
docker rm salihcetinwebsite

# Yeni image oluştur
docker build -t salihcetinwebsite .

# Yeni container'ı çalıştır
docker run -d \
  --name salihcetinwebsite \
  -p 5556:3000 \
  --restart unless-stopped \
  salihcetinwebsite
\`\`\`

## Erişim

Container çalıştıktan sonra tarayıcınızda şu adresi ziyaret edin:
- http://localhost:5556 (yerel)
- http://sunucu-ip-adresi:5556 (uzak sunucu)

## Notlar

- Container otomatik olarak yeniden başlatılacak şekilde yapılandırılmıştır (`--restart unless-stopped`)
- Container içinde port 3000 kullanılır, dışarıya 5556 olarak açılır
- Production modunda çalışır
- Multi-stage build kullanılarak optimize edilmiştir
