"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-2xl font-semibold text-primary tracking-wide">Daiane Silva</span>
          <span className="text-xs text-muted-foreground tracking-[0.3em] uppercase">Beauty</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#servicos" className="text-foreground/80 hover:text-primary transition-colors">
            Serviços
          </Link>
          <Link href="#regulamento" className="text-foreground/80 hover:text-primary transition-colors">
            Regulamento
          </Link>
          <Link href="#contato" className="text-foreground/80 hover:text-primary transition-colors">
            Contato
          </Link>
          <Link
            href="https://wa.me/83986187826"
            target="_blank"
            className="bg-primary text-primary-foreground px-6 py-2 rounded-full hover:bg-primary/90 transition-colors font-medium"
          >
            Agendar
          </Link>
        </nav>

        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden bg-background border-t border-border px-6 py-4 flex flex-col gap-4">
          <Link
            href="#servicos"
            className="text-foreground/80 hover:text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Serviços
          </Link>
          <Link
            href="#regulamento"
            className="text-foreground/80 hover:text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Regulamento
          </Link>
          <Link
            href="#contato"
            className="text-foreground/80 hover:text-primary transition-colors"
            onClick={() => setIsOpen(false)}
          >
            Contato
          </Link>
          <Link
            href="https://wa.me/5531997384737"
            target="_blank"
            className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-center hover:bg-primary/90 transition-colors font-medium"
          >
            Agendar
          </Link>
        </nav>
      )}
    </header>
  )
}
