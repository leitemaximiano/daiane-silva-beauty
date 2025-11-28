import Link from "next/link"
import { Instagram, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-semibold text-primary">Daiane Silva</h3>
            <p className="text-muted-foreground tracking-[0.2em] uppercase text-sm">Beauty</p>
            <p className="text-muted-foreground mt-4 italic">"Realçando sua Beleza"</p>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="https://instagram.com/daianesilvabeauty"
              target="_blank"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </Link>
            <Link
              href="https://wa.me/83986187826"
              target="_blank"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="WhatsApp"
            >
              <Phone size={20} />
            </Link>
            <Link
              href="mailto:daianenaildesigner8@gmail.com"
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Daiane Silva Beauty. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
