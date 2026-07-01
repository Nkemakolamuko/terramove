import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-body font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-forest-700 text-white hover:bg-forest-800 shadow-card hover:shadow-card-hover active:scale-[0.98]',
        gold:
          'bg-gold-400 text-forest-950 hover:bg-gold-500 shadow-gold hover:shadow-card-hover active:scale-[0.98] font-semibold',
        outline:
          'border-2 border-forest-700 text-forest-700 bg-transparent hover:bg-forest-700 hover:text-white active:scale-[0.98]',
        'outline-white':
          'border-2 border-white text-white bg-transparent hover:bg-white hover:text-forest-700 active:scale-[0.98]',
        ghost:
          'bg-transparent text-forest-700 hover:bg-forest-50 active:scale-[0.98]',
        teal:
          'bg-teal-400 text-white hover:bg-teal-500 shadow-card active:scale-[0.98]',
        whatsapp:
          'bg-[#25D366] text-white hover:bg-[#1ebe5a] shadow-card hover:shadow-card-hover active:scale-[0.98] font-semibold',
        link:
          'bg-transparent text-forest-700 underline-offset-4 hover:underline p-0 h-auto',
      },
      size: {
        sm: 'h-9 px-4 text-sm rounded-lg',
        md: 'h-11 px-6 text-sm rounded-xl',
        lg: 'h-13 px-8 text-base rounded-xl',
        xl: 'h-14 px-10 text-base rounded-xl',
        icon: 'h-10 w-10 rounded-xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'

export { buttonVariants }
