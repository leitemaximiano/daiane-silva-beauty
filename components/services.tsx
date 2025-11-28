import { ServiceCard } from "./service-card"

const nailServices = [
  {
    title: "Model F1",
    description:
      "Alongamento resistente, natural e elegante. Incluso cutilagem Express e decorações. Duração de até 30 dias com manutenção a cada 25 dias, dependendo do tipo de leito.",
    time: "3h",
    price: "R$ 95,00",
    maintenance: "R$ 80,00",
    image: "/elegant-french-tip-nail-art-with-gems.jpg",
  },
  {
    title: "Banho em Gel",
    description:
      "Reforço que fortalece as unhas naturais e aumenta a resistência. Incluso cutilagem Express e decorações. Duração de 25 a 30 dias, dependendo do tipo de leito.",
    time: "3h",
    price: "R$ 70,00",
    maintenance: "R$ 65,00",
    image: "/nude-gel-nails-elegant-manicure.jpg",
  },
  {
    title: "Esmaltação em Gel + Blindagem",
    description:
      "Acabamento impecável, brilho intenso sem descascar. Incluso cutilagem Express. Duração de 15 até 20 dias dependendo do tipo do leito.",
    time: "2h",
    price: "R$ 55,00",
    image: "/red-gel-polish-nails-with-gold-accent.jpg",
  },
]

const beautyServices = [
  {
    title: "Design de Sobrancelha",
    description: "Design definido, natural e elegante. Incluso limpeza, correção e spa.",
    time: "1h - 1h30",
    price: "R$ 50,00",
    image: "/perfect-eyebrow-design-closeup.jpg",
  },
  {
    title: "Extensão de Cílios",
    description:
      "Extensão de cílios que realça o olhar com mais comprimento e volume. Procedimento delicado e confortável. Duração média de 20 a 30 dias, conforme o ciclo natural dos fios.",
    time: "3h",
    price: "R$ 70,00",
    maintenance: "R$ 65,00",
    image: "/beautiful-eyelash-extensions-closeup-eye.jpg",
  },
]

const footServices = [
  {
    title: "Spa dos Pés + Esmaltação em Gel + Blindagem",
    description: "Brilho intenso que dura 30 dias ou mais sem descascar.",
    time: "3h",
    price: "R$ 55,00",
    image: "/beautiful-pedicure-feet-spa-treatment.jpg",
  },
]

export function Services() {
  return (
    <section id="servicos" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Catálogo</p>
          <h2 className="text-4xl md:text-5xl font-light text-foreground">Nossos Serviços</h2>
        </div>

        {/* Nail Services */}
        <div className="mb-20">
          <h3 className="text-2xl text-primary mb-8 flex items-center gap-3">
            <span className="w-12 h-px bg-primary" />
            Unhas
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {nailServices.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>

        {/* Beauty Services */}
        <div className="mb-20">
          <h3 className="text-2xl text-primary mb-8 flex items-center gap-3">
            <span className="w-12 h-px bg-primary" />
            Sobrancelhas & Cílios
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {beautyServices.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>

        {/* Foot Services */}
        <div className="mb-16">
          <h3 className="text-2xl text-primary mb-8 flex items-center gap-3">
            <span className="w-12 h-px bg-primary" />
            Pés
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {footServices.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>

        {/* Additional Services */}
        <div className="bg-card rounded-2xl p-8 border border-border">
          <h4 className="text-xl text-foreground mb-6">Serviços Adicionais</h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="flex justify-between items-center py-3 border-b border-border">
              <span className="text-muted-foreground">Reposição de unha (cada)</span>
              <span className="text-primary font-medium">R$ 10,00</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-border">
              <span className="text-muted-foreground">Remoção</span>
              <span className="text-primary font-medium">R$ 30,00</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-border">
              <span className="text-muted-foreground">Decorações especiais</span>
              <span className="text-primary font-medium">+ R$ 20,00</span>
            </div>
          </div>
          <p className="text-muted-foreground text-sm mt-6">
            * Decorações robustas ou muito trabalhadas terão um acréscimo de R$ 20,00
          </p>
        </div>
      </div>
    </section>
  )
}
