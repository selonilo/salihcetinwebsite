"use client"
import { Award } from "lucide-react"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { useState } from "react"

export function Certificates() {
  const certificates = [
    {
      title: "ISO 9001:2015 Kalite Yönetim Sistemi",
      issuer: "SQR Certification",
      date: "18.11.2020",
      description: "ISO 9001:2015 Kalite Yönetim Sistemi Temel Eğitimi",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser4.jpg-8lYnnLNfU04eCW0gVJngjlTDkpcyMT.png",
    },
    {
      title: "Angular 7",
      issuer: "BTK Akademi & Milyon",
      date: "07.03.2023",
      description: "Angular 7 çevrim içi eğitimini tamamlayarak bu sertifikayı almaya hak kazanmıştır",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser2.jpg-pqXfcablC42wZkQoUfSLa4OkgEWZ9L.png",
    },
    {
      title: "İleri Seviye Java",
      issuer: "BTK Akademi & Milyon",
      date: "22.03.2023",
      description: "İleri Seviye Java çevrim içi eğitimini tamamlayarak bu sertifikayı almaya hak kazanmıştır",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser1.jpg-gzfA7it961Lxf2bEqINZkwAuNCvWZd.png",
    },
    {
      title: "Asp.Net Core Web API",
      issuer: "BTK Akademi & Milyon",
      date: "07.03.2023",
      description: "Asp.Net Core Web API çevrim içi eğitimini tamamlayarak bu sertifikayı almaya hak kazanmıştır",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser3.jpg-2sPfe9P9TFwHtV1sRsXxy0SY1ISmYk.png",
    },
    {
      title: "5. Türksat Model Uydu Yarışması - Finalist",
      issuer: "Türksat & Teknofest",
      date: "2020",
      description:
        "ST FOCOUNT - Sakarya Üniversitesi takımı ile 5. Türksat Model Uydu Yarışması finallerine katılmaya hak kazandı",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser5-SMJKfEXiJgOqbdGrqoPbKO0yQ57BSy.jpg",
    },
    {
      title: "5. Türksat Model Uydu Yarışması - Katılımcı",
      issuer: "Türksat & Teknofest",
      date: "2020",
      description: "ST FOCOUNT - Sakarya Üniversitesi takımı ile 5. Türksat Model Uydu Yarışması'na katıldı",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser10-7AmJdyv0Kf0GeKcURB5B6GZmrdnno3.jpg",
    },
    {
      title: "4. Türksat Model Uydu Yarışması - Katılım Belgesi",
      issuer: "Türksat",
      date: "09-12 Eylül 2019",
      description: "4. Türksat Model Uydu Yarışması'na katılım sağladığınız için teşekkür ederiz",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser6-sxrbMmQEa3xAz9KGvXoj7wRO7Ieq33.jpg",
    },
    {
      title: "4. Türksat Model Uydu Yarışması - Yarışmacı",
      issuer: "Türksat",
      date: "2019",
      description: "ST FOCOUNT - Sakarya Üniversitesi takımı ile 4. Türksat Model Uydu Yarışması'na katıldı",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser9.jpg-0ePK9m6Z4RvNx89zMucyIoio81WoKp.png",
    },
    {
      title: "Boğaziçi Enerji Zirvesi",
      issuer: "IEEE PES & BUEC",
      date: "4 Kasım 2017",
      description:
        "Boğaziçi Üniversitesi Elektroteknoloiji Kulübü ve IEEE Öğrenci Kolu tarafından düzenlenen Enerji Zirvesi'ne katılarak bu belgeyi almaya hak kazanmıştır",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser7.jpg-8gOb2lu06b7tkTLGxLGyTFCmm1i2Yc.png",
    },
    {
      title: "Boğaziçi Enerji Zirvesi 2017 - Etkinlik Katılımcısı",
      issuer: "IEEE PES & BUEC",
      date: "4 Kasım 2017",
      description: "Albert Long Hall'da düzenlenen Boğaziçi Enerji Zirvesi 2017 etkinliğine katılım",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser11.jpg-1uM1Jd5mBZ7wrmMWYubf5To85MAFwL.png",
    },
    {
      title: "Roketsan & TÜBİTAK SAGE",
      issuer: "Roketsan & TÜBİTAK SAGE",
      date: "Teknofest",
      description: "ST FOCOUNT takımı katılımcı kimliği - Türkiye Teknoloji Takımı",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ser8-am4OHIKi7gBoKkyUEfkFads13iOkQu.jpg",
    },
  ]

  const [selectedCert, setSelectedCert] = useState<(typeof certificates)[0] | null>(null)

  return (
    <section id="certificates" className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Sertifikalar</h2>
          <p className="text-lg text-muted-foreground">Profesyonel gelişimim için aldığım sertifikalar</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certificates.map((cert, index) => (
            <Card
              key={index}
              className="p-6 hover:border-accent transition-colors group cursor-pointer"
              onClick={() => setSelectedCert(cert)}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1 group-hover:text-accent transition-colors">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {cert.issuer} • {cert.date}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cert.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {selectedCert && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)}
          >
            <div className="relative max-w-4xl w-full max-h-[90vh] bg-background rounded-lg overflow-hidden">
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 z-10 bg-background/80 hover:bg-background text-foreground rounded-full p-2 backdrop-blur-sm"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{selectedCert.title}</h3>
                <p className="text-muted-foreground mb-4">
                  {selectedCert.issuer} • {selectedCert.date}
                </p>
                <div className="relative w-full aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                  <Image
                    src={selectedCert.image || "/placeholder.svg"}
                    alt={selectedCert.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
