import Image from 'next/image'

import {asMedia} from '@/lib/content'
import type {Media} from '@/payload-types'

interface PhotoProps {
  image: number | Media
  /* how wide the photo is on screen, so the browser downloads the right size */
  sizes: string
  className?: string
  preload?: boolean
}

export function Photo({image, sizes, className, preload}: PhotoProps) {
  const {url, alt, width, height} = asMedia(image)
  return (
    <Image src={url!} alt={alt} width={width!} height={height!} sizes={sizes} className={className} preload={preload} />
  )
}
