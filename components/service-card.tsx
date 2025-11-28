import { Clock } from "lucide-react"

interface ServiceCardProps {
  title: string
  description: string
  time: string
  price: string
  maintenance?: string
  image: string
}

export function ServiceCard({ title, description, time, price, maintenance, image }: ServiceCardProps) {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300">
      <div className="aspect-square overflow-hidden">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h4 className="text-xl text-foreground mb-2">{title}</h4>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{description}</p>
        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
          <Clock size={16} className="text-primary" />
          <span>{time}</span>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Aplicação</p>
            <p className="text-primary text-xl font-medium">{price}</p>
          </div>
          {maintenance && (
            <div className="text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Manutenção</p>
              <p className="text-primary text-xl font-medium">{maintenance}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
