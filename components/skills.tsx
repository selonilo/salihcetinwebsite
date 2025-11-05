import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

export function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["Angular", "TypeScript", "HTML/CSS", "JavaScript"],
    },
    {
      title: "Backend",
      skills: ["Java Spring Boot", "Python", "C#", "REST API", "Microservices"],
    },
    {
      title: "Database",
      skills: ["PostgreSQL", "Oracle"],
    },
    {
      title: "DevOps & Tools",
      skills: ["Docker", "Jenkins", "Portainer", "Git", "Jira", "Azure"],
    },
    {
      title: "Hardware & Embedded",
      skills: ["Raspberry Pi", "Embedded Systems", "IoT"],
    },
  ]

  return (
    <section id="skills" className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Teknik Yetenekler</h2>
          <p className="text-lg text-muted-foreground">Çeşitli teknolojiler ve araçlarla çalışma deneyimim</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillCategories.map((category) => (
            <Card key={category.title} className="p-6">
              <h3 className="text-xl font-semibold mb-4 text-accent">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
