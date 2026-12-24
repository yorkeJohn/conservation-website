import Link from 'next/link'
import type {ComponentProps} from 'react'

const tones = {
  moss: 'bg-moss text-paper hover:bg-moss-deep',
  paper: 'bg-paper text-ink hover:bg-paper-deep'
}

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, 'className'> {
  tone?: keyof typeof tones
}

export function ButtonLink({tone = 'moss', ...props}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      className={`inline-flex min-h-12 w-fit items-center px-6 py-3 font-sign font-semibold transition-colors active:translate-y-px ${tones[tone]}`}
    />
  )
}
