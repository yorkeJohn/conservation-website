const tones = {
  moss: 'bg-moss text-paper hover:bg-moss-deep',
  paper: 'bg-paper text-ink hover:bg-paper-deep'
}

export type ButtonTone = keyof typeof tones

export const buttonClass = (tone: ButtonTone) =>
  `inline-flex min-h-12 w-fit cursor-pointer items-center px-6 py-3 font-sign font-semibold transition-colors active:translate-y-px disabled:cursor-default disabled:opacity-60 ${tones[tone]}`
