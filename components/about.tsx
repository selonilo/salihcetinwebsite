import { Code2, Fish, Tent } from "lucide-react"
import { Card } from "@/components/ui/card"

export function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Backend Geliştirme",
      description: "Java Spring Boot ve Angular ile profesyonel projeler geliştiriyorum",
    },
    {
      icon: Fish,
      title: "Doğa Tutkunu",
      description: "Balık tutmak, kamp yapmak ve yüzmek en sevdiğim hobiler",
    },
    {
      icon: Tent,
      title: "TEKNOFEST Deneyimi",
      description: "Üniversite yıllarımda TEKNOFEST yarışmalarında Raspberry Pi projeleri geliştirdim",
    },
  ]

  return (
    <section id="about" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Hakkımda</h2>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed text-left">
            <p>
              Elektrik Elektronik Mühendisliği lisans eğitimimi Sakarya Üniversitesi'nde tamamladım. Üniversite yıllarım
              boyunca yazılıma büyük bir ilgi duydum ve bu ilgimi TEKNOFEST yarışmalarında geliştirme fırsatı buldum. Bu
              yarışmalarda Raspberry Pi kullanarak çeşitli projelerde görev aldım ve yazılım geliştirme pratiği
              kazandım.
            </p>
            <p>
              Sonrasında Java ile backend geliştirmeye yöneldim ve bu alanda kendimi sürekli olarak geliştirdim. 2021
              yılından itibaren profesyonel olarak yazılım mühendisi olarak çalışıyorum. Çalışma hayatım boyunca
              ağırlıklı olarak Java Spring Boot ve Angular teknolojileriyle projelerde yer aldım.
            </p>
            <p>
              İş dışında doğayla iç içe olmaktan keyif alıyorum. Boş zamanlarımda balık tutmak, kamp yapmak ve yüzmek en
              sevdiğim hobiler arasında yer alıyor.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <Card key={item.title} className="p-6 hover:border-accent transition-colors">
              <item.icon className="h-10 w-10 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-6 sm:p-8">
            <pre className="text-sm font-mono overflow-x-auto">
              <code className="text-accent">{`const`}</code>
              {` salih = {
  `}
              <code className="text-primary">role</code>
              {`: `}
              <code className="text-chart-3">"Software Engineer"</code>
              {`,
  `}
              <code className="text-primary">location</code>
              {`: `}
              <code className="text-chart-3">"Ankara, Turkey"</code>
              {`,
  `}
              <code className="text-primary">education</code>
              {`: `}
              <code className="text-chart-3">"Electrical & Electronics Engineering"</code>
              {`,
  `}
              <code className="text-primary">expertise</code>
              {`: [`}
              <code className="text-chart-3">"Java Spring Boot"</code>
              {`, `}
              <code className="text-chart-3">"Angular"</code>
              {`, `}
              <code className="text-chart-3">"PostgreSQL"</code>
              {`],
  `}
              <code className="text-primary">hobbies</code>
              {`: [`}
              <code className="text-chart-3">"Fishing"</code>
              {`, `}
              <code className="text-chart-3">"Camping"</code>
              {`, `}
              <code className="text-chart-3">"Swimming"</code>
              {`],
  `}
              <code className="text-primary">lifePhilosophy</code>
              {`: `}
              <code className="text-chart-3">"Learn, Build, Explore Nature"</code>
              {`
};`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
