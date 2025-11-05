import { Mail, MapPin, Github, Linkedin, Youtube } from "lucide-react"
import { Card } from "@/components/ui/card"

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "salihcetinteam@gmail.com",
      href: "mailto:salihcetinteam@gmail.com",
    },
    {
      icon: MapPin,
      label: "Konum",
      value: "Ankara",
      href: null,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "salih-cetin",
      href: "https://www.linkedin.com/in/salih-cetin/",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "selonilo",
      href: "https://github.com/selonilo",
    },
  ]

  return (
    <section id="contact" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">İletişim</h2>
          <p className="text-lg text-muted-foreground">
            Benimle iletişime geçmek için aşağıdaki bilgileri kullanabilirsiniz
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {contactInfo.map((item) => (
            <Card key={item.label} className="p-6 text-center hover:border-accent transition-colors">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mb-4">
                <item.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">{item.label}</h3>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-foreground hover:text-accent transition-colors break-words text-sm"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-foreground text-sm">{item.value}</p>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Hobilerimi görüntülemek için{" "}
            <a
              href="https://www.youtube.com/channel/UC7aExzL9Xn3Y71V2grtFaSw"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 transition-colors inline-flex items-center gap-1"
            >
              YouTube kanalımıza
              <Youtube className="h-4 w-4" />
            </a>{" "}
            göz atabilirsiniz 🎣🏕️
          </p>
        </div>
      </div>
    </section>
  )
}
