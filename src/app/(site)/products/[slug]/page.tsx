import {RichText} from '@payloadcms/richtext-lexical/react'
import type {Metadata} from 'next'
import {notFound} from 'next/navigation'

import {Detail} from '@/components/Detail'
import {getProducts} from '@/lib/content'

type Props = PageProps<'/products/[slug]'>

const findProduct = async ({params}: Props) => {
  const {slug} = await params
  return (await getProducts()).find(product => product.slug === slug) ?? notFound()
}

export const generateStaticParams = async () => (await getProducts()).map(({slug}) => ({slug}))

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const {title, summary} = await findProduct(props)
  return {title, description: summary}
}

export default async function ProductPage(props: Props) {
  const {title, summary, image, source, description} = await findProduct(props)

  return (
    <Detail
      back={{href: '/products', label: 'All products and services'}}
      title={title}
      lead={summary}
      image={image}
      facts={source ? [['Made by', source]] : []}
    >
      <RichText data={description} disableContainer />
    </Detail>
  )
}
