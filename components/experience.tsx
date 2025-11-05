import { Briefcase, Calendar, MapPin } from "lucide-react"
import { Card } from "@/components/ui/card"
import Image from "next/image"

export function Experience() {
  const experiences = [
    {
      company: "MilSOFT Yazılım Teknolojileri A.Ş.",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/milsoft_logo-JTSrHMi3hdCJDLyaCegUpBNt1diEMZ.jpeg",
      position: "Software Engineer",
      type: "Tam Zamanlı",
      period: "Ağustos 2025 - Halen",
      location: "Ankara",
      description: "",
      technologies: [],
    },
    {
      company: "Forte Bilgi İletişim Teknolojileri",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/forte_teknoloji_logo-41dp2RvbLtdaT1TueMkbSY1eVNclB8.jpeg",
      position: "Software Engineer",
      type: "Tam Zamanlı",
      period: "Eylül 2022 - Ağustos 2025",
      location: "Ankara",
      description:
        "HAVELSAN & MSB Bilgi Sistemi Modernizasyon Projesi'nde görev aldım. Azerbaycan Savunma Bakanlığı projesinde sıfırdan geliştirme ve teslim süreçlerinde full-stack yazılım mühendisi olarak görev aldım.",
      technologies: ["Java Spring Boot", "Angular", "PostgreSQL", "Docker", "Azure", "JIRA"],
    },
    {
      company: "CMV Teknoloji",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cmv_teknoloji_logo-IwnJHRKHPPZFRu4004RXCNY9x0LyYk.jpeg",
      position: "Backend Developer",
      type: "Tam Zamanlı",
      period: "Mart 2021 - Ağustos 2022",
      location: "Sakarya",
      description:
        "Java Spring Boot ile mikroservis geliştirdim. PostgreSQL ve Raspberry Pi ile akıllı sistemler geliştirdim. Python ve Altium Designer ile gömülü sistem projeleri yaptım.",
      technologies: ["Java Spring Boot", "PostgreSQL", "Raspberry Pi", "Python", "Altium Designer"],
    },
    {
      company: "AKES",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fabertr_logo-ENGDzwBLJHg9RbkmOkJsjtrz4lB4JW.jpeg",
      position: "Stajyer",
      type: "Staj",
      period: "Haziran 2019 - Temmuz 2019",
      location: "",
      description: "Sitelere kurulan akıllı ev sistemlerinin kurulum ve bakım çalışmalarına katıldım.",
      technologies: [],
    },
    {
      company: "TEKNOFEST",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/teknofest_logo-COlae8obtHA1PDGMfrEmL7GLfjryZA.png",
      position: "Yarışmacı",
      type: "Gönüllü",
      period: "Eylül 2018 - Ekim 2020",
      location: "",
      description:
        "2019 Teknofest Model Uydu Yarışması – Haberleşme ve Veri İşleme. 2020 Teknofest Roket ve Uydu – Uçuş Yazılımı Alt Sistemi. Takım içi yazılım geliştirme süreçlerini yönettim.",
      technologies: [],
    },
  ]

  return (
    <section id="experience" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">İş Deneyimi</h2>
          <p className="text-lg text-muted-foreground">Profesyonel kariyerim boyunca edindiğim deneyimler</p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-6 sm:p-8 hover:border-accent transition-colors">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 relative rounded-lg overflow-hidden bg-background border border-border">
                    <Image
                      src={exp.logo || "/placeholder.svg"}
                      alt={`${exp.company} logo`}
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{exp.position}</h3>
                      <div className="flex items-center gap-2 text-muted-foreground mb-1">
                        <Briefcase className="h-4 w-4" />
                        <span>{exp.company}</span>
                        {exp.type && <span className="text-sm">· {exp.type}</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
                    {exp.location && (
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  {exp.description && <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>}

                  {exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full border border-accent/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
