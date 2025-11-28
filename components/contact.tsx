import { Phone, Mail, MapPin, Instagram, CreditCard, Smartphone } from "lucide-react"
import Link from "next/link"

export function Contact() {
  return (
    <section id="contato" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Entre em Contato</p>
          <h2 className="text-4xl md:text-5xl font-light text-foreground">Agende seu Horário</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="text-xl text-foreground mb-6">Contato</h3>
            <div className="space-y-6">
              <Link
                href="https://wa.me/83986187826"
                target="_blank"
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone size={20} className="text-primary" />
                <span>(83) 9 8618-7826</span>
              </Link>
              <Link
                href="https://instagram.com/daianesilvabeauty"
                target="_blank"
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram size={20} className="text-primary" />
                <span>@daianesilvabeauty</span>
              </Link>
              <Link
                href="mailto:daianenaildesigner8@gmail.com"
                className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail size={20} className="text-primary" />
                <span>daianesilvabeauty@gmail.com</span>
              </Link>
            </div>
          </div>

          {/* Location */}
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="text-xl text-foreground mb-6">Localização</h3>
            <div className="flex items-start gap-4 text-muted-foreground">
              <MapPin size={20} className="text-primary mt-1 flex-shrink-0" />
              <div>
                <p>R. Vitórina B de Oliveira, 204-A</p>
                <p>Primeiro Andar - Malvinas</p>
                <p>Campina Grande - PB</p>
                <p className="text-sm mt-2">(ao lado de Rodolfo Auto-center)</p>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-card rounded-2xl p-8 border border-border">
            <h3 className="text-xl text-foreground mb-6">Formas de Pagamento</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-muted-foreground">
                <CreditCard size={20} className="text-primary" />
                <span>Débito / Crédito</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <Smartphone size={20} className="text-primary" />
                <span>PIX</span>
              </div>
              <div className="mt-6 p-4 bg-secondary rounded-xl">
                <p className="text-sm text-muted-foreground">Chave PIX: 83 9 8618-7826 (Nubank)</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="https://wa.me/83986187826"
            target="_blank"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 rounded-full text-xl hover:bg-primary/90 transition-all hover:scale-105 font-medium"
          >
            <Phone size={24} />
            Agendar pelo WhatsApp
          </Link>
        </div>
      </div>
    </section>
  )
}
