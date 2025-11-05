export function Footer() {
  return (
    <footer className="relative border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-mono">{"<"}</span>
            <span>Designed & Developed by</span>
            <span className="font-semibold text-cyan-400">Salih Çetin</span>
            <span className="font-mono">{"/>"}</span>
          </div>
          <div className="h-1 w-32 rounded-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
        </div>
      </div>
    </footer>
  )
}
