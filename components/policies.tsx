"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const policies = [
  {
    title: "Manutenção de Serviços",
    content: "Realizo manutenção de trabalhos realizados por outras profissionais sob análise.",
  },
  {
    title: "Duração dos Procedimentos",
    content:
      "Os procedimentos de alongamento de unhas podem levar entre 2h30 min a 3h ou mais dependendo do tipo de unha e decoração escolhido pela cliente. Portanto é importante se programar para seu momento de auto cuidado.",
  },
  {
    title: "Desmarcações e Reagendamentos",
    content:
      "Desmarques com menos de 24h de antecedência só poderão ser reagendados mediante o pagamento de um sinal de 30% do valor do procedimento. Este valor não será reembolsado em caso de novo não comparecimento.",
  },
  {
    title: "Decorações e Cutícula",
    content: "Decoração e cutilagem são inclusas em todos os procedimentos.",
  },
  {
    title: "Tolerância de Atrasos",
    content:
      "Tolerância máxima de atraso: 15 minutos, desde que avisado previamente. Passando do prazo de tolerância de atraso não será possível realizar o atendimento, será necessário reagendamento.",
  },
  {
    title: "Acompanhantes",
    content:
      "Não é permitida a presença de acompanhantes, como crianças, amigos, marido, namorado etc. Este é um momento somente seu.",
  },
  {
    title: "Cuidados com as Unhas",
    content:
      "Sempre utilize luvas ao manusear produtos de limpeza. Evite utilizar as unhas como ferramenta, como abrir latas. Não leve as unhas à boca, pois isso pode enfraquecê-las.",
  },
  {
    title: "Sinal de Agendamento",
    content:
      "Sinal de agendamento no valor de R$ 50,00. Caso não tenha retorno de pagamento em 24 horas, o seu horário não será agendado. Pagamento de sinal via cartão de crédito será cobrado taxa. Caso não consiga comparecer, favor avisar com 48 horas de antecedência para que o valor do sinal seja devolvido.",
  },
]

export function Policies() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="regulamento" className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Informações</p>
          <h2 className="text-4xl md:text-5xl font-light text-foreground">Regulamento de Atendimentos</h2>
        </div>

        <div className="space-y-4">
          {policies.map((policy, index) => (
            <div key={index} className="border border-border rounded-xl overflow-hidden bg-background">
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-foreground text-lg">{policy.title}</span>
                <ChevronDown
                  size={20}
                  className={`text-primary transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-muted-foreground leading-relaxed">{policy.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
