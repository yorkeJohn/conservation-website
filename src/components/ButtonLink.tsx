import Link from 'next/link'
import type {ComponentProps} from 'react'

import {buttonClass, type ButtonTone} from './button'

export function ButtonLink({
  tone = 'moss',
  ...props
}: Omit<ComponentProps<typeof Link>, 'className'> & {tone?: ButtonTone}) {
  return <Link {...props} className={buttonClass(tone)} />
}
