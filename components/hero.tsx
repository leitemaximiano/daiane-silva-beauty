import Link from "next/link"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-primary tracking-[0.4em] uppercase text-sm mb-6">Nail Designer & Beauty Expert</p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-foreground mb-6 text-balance">
          Realçando
          <span className="block text-primary italic">sua Beleza</span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Especialista em alongamento de unhas, design de sobrancelhas e extensão de cílios. Cada detalhe pensado para
          realçar sua beleza natural.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="https://wa.me/83986187826"
            target="_blank"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-full text-lg hover:bg-primary/90 transition-all hover:scale-105 font-medium"
          >
            Agendar Horário
          </Link>
          <Link
            href="#servicos"
            className="border border-primary text-primary px-8 py-4 rounded-full text-lg hover:bg-primary hover:text-primary-foreground transition-all font-medium"
          >
            Ver Serviços
          </Link>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  )
}
