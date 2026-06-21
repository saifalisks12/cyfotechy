import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'secondary' | 'outline'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
      variant === 'default' && 'bg-muted text-muted-foreground',
      variant === 'primary' && 'bg-primary/8 text-primary',
      variant === 'secondary' && 'bg-secondary/10 text-secondary',
      variant === 'outline' && 'border border-border text-foreground',
      className
    )}>
      {children}
    </span>
  )
}
