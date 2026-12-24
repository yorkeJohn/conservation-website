import type {ReactNode} from 'react'

export function PageIntro({title, children}: {title: string; children?: ReactNode}) {
  return (
    <div className="wrap grid items-end gap-x-16 gap-y-6 pt-14 pb-12 lg:grid-cols-2 lg:pt-24 lg:pb-16">
      <h1 className="max-w-[18ch] text-display">{title}</h1>
      {children && <div className="prose max-w-[46ch] text-lead">{children}</div>}
    </div>
  )
}
