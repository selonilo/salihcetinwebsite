"use client"

import { useState } from "react"
import Image from "next/image"
import { Youtube, X } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent } from "@/components/ui/dialog"

export function Teknofest() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const images = [
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/teknofest4-7xWaxIZDizc6eJtGJKvPLnXIhlHoAp.jpg",
      alt: "TEKNOFEST ShiftDelete Röportajı",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/teknofest1-SYprka6t7yzzvV2kLobgF9osslNkgC.jpg",
      alt: "TEKNOFEST Takım Fotoğrafı",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/teknofest2.jpg-N1xEffAsxZcO1IfGVaDQsbgbBQrybc.png",
      alt: "TEKNOFEST Roket Modelleri",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/teknofest3-KEuVVYOh3f8HvDNStCeMvIs25t7JLH.jpg",
      alt: "TEKNOFEST Model Uydu",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/teknofest6-jXjrOHlCbtUCazss5H0jb3u0Ez8c1K.jpg",
      alt: "TEKNOFEST FOCOUNT Roket",
    },
    {
      src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/teknofest5-BfB4NOM51l5UxOeqDcSu3vpJ6OPtf2.jpg",
      alt: "TEKNOFEST Roket Hazırlığı",
    },
  ]

  return (
    <section id="teknofest" className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">TEKNOFEST Hatıralarım</h2>
          <p className="text-lg text-muted-foreground mb-8">
            TEKNOFEST yarışmalarında geçirdiğim unutulmaz anlar ve takım çalışmalarımızdan kareler
          </p>

          <div className="inline-flex items-center gap-2 px-6 py-3 bg-accent/10 border border-accent/20 rounded-lg">
            <Youtube className="h-5 w-5 text-accent" />
            <span className="text-sm">
              Teknofest ShiftDelete röportajımı izlemek için{" "}
              <a
                href="https://www.youtube.com/watch?v=zCqFjAuPIRg&list=LL&index=8&t=190s"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent/80 transition-colors font-medium underline"
              >
                tıklayınız
              </a>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <Card
              key={index}
              className="overflow-hidden cursor-pointer hover:border-accent transition-all hover:scale-105"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative aspect-video">
                <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl w-full p-0">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </button>
          {selectedImage && (
            <div className="relative w-full h-[80vh]">
              <Image src={selectedImage || "/placeholder.svg"} alt="TEKNOFEST" fill className="object-contain" />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
