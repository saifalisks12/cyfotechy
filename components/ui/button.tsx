import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const variants = {
  primary: 'bg-primary text-primary-foreground shadow-sm hover:shadow-md hover:brightness-110 active:brightness-95',
  secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:shadow-md hover:brightness-110',
  outline: 'border border-border bg-transparent hover:bg-muted/60 text-foreground',
  ghost: 'hover:bg-muted/60 text-foreground',
  destructive: 'bg-destructive text-destructive-foreground hover:brightness-110',
  link: 'text-primary underline-offset-4 hover:underline',
}

const sizes = {
  sm: 'h-8 px-4 text-xs',
  default: 'h-10 px-5 text-sm',
  lg: 'h-12 px-7 text-base',
  xl: 'h-14 px-9 text-lg',
  icon: 'h-10 w-10',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
)
Button.displayName = 'Button'
export { Button }
