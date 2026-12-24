import {RichText} from '@payloadcms/richtext-lexical/react'
import type {Metadata} from 'next'
import Link from 'next/link'

import {PageIntro} from '@/components/PageIntro'
import {Photo} from '@/components/Photo'
import {getGlobal, getProducts} from '@/lib/content'
import type {Product} from '@/payload-types'

export const generateMetadata = async (): Promise<Metadata> => ({title: (await getGlobal('products-page')).title})

export default async function ProductsPage() {
  const [page, products] = await Promise.all([getGlobal('products-page'), getProducts()])
  const services = products.filter(({kind}) => kind === 'service')
  const goods = products.filter(({kind}) => kind === 'product')

  return (
    <>
      <PageIntro title={page.title}>
        <RichText data={page.content} disableContainer />
      </PageIntro>
      {services.map(service => (
        <Service key={service.id} service={service} />
      ))}
      <section className="wrap py-section">
        <h2 className="text-head">Made nearby</h2>
        <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {goods.map(product => (
            <li key={product.id}>
              <Link href={`/products/${product.slug}`} className="group block">
                <Photo
                  image={product.image}
                  sizes="(min-width: 48rem) 50vw, 100vw"
                  className="aspect-3/2 w-full object-cover"
                />
                <h3 className="mt-4 text-lead group-hover:underline">{product.title}</h3>
                {product.source && <p>From {product.source}</p>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

function Service({service}: {service: Product}) {
  return (
    <section className="bg-moss text-paper">
      <Link href={`/products/${service.slug}`} className="group grid items-center lg:grid-cols-2">
        <Photo
          image={service.image}
          sizes="(min-width: 64rem) 50vw, 100vw"
          preload
          className="aspect-3/2 w-full object-cover"
        />
        <div className="p-gutter lg:px-16">
          <h2 className="text-head group-hover:underline">{service.title}</h2>
          <p className="mt-5 max-w-[46ch] text-lead">{service.summary}</p>
        </div>
      </Link>
    </section>
  )
}
