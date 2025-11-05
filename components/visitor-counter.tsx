"use client"

import { useEffect, useState } from "react"
import { Eye } from "lucide-react"

export function VisitorCounter() {
  const [count, setCount] = useState<number>(1000)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const updateAndFetchCount = async () => {
      try {
        // Update count
        await fetch("https://fisherman.salihcetin.org/api/visitor/updateCount", {
          method: "GET",
        })

        // Fetch current count
        const response = await fetch("https://fisherman.salihcetin.org/api/visitor/getCount")
        const data = await response.json()

        if (data && typeof data.count === "number") {
          setCount(data.count)
        }
      } catch (error) {
        console.error("Visitor count error:", error)
        // Keep default value of 1000 on error
      } finally {
        setIsLoading(false)
      }
    }

    updateAndFetchCount()
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="bg-card border border-border rounded-lg px-4 py-3 shadow-lg flex items-center gap-3">
        <Eye className="h-5 w-5 text-accent" />
        <div>
          <p className="text-xs text-muted-foreground">Ziyaretçi</p>
          <p className="text-lg font-bold font-mono">{isLoading ? "..." : count.toLocaleString("tr-TR")}</p>
        </div>
      </div>
    </div>
  )
}
