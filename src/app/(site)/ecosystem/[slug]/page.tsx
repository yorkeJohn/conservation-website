import {RichText} from '@payloadcms/richtext-lexical/react'
import type {Metadata} from 'next'
import {notFound} from 'next/navigation'

import {ConservationStatus} from '@/components/ConservationStatus'
import {Detail} from '@/components/Detail'
import {getOrganisms} from '@/lib/content'
import {organismTypeLabels} from '@/lib/labels'

type Props = PageProps<'/ecosystem/[slug]'>

const findOrganism = async ({params}: Props) => {
  const {slug} = await params
  return (await getOrganisms()).find(organism => organism.slug === slug) ?? notFound()
}

export const generateStaticParams = async () => (await getOrganisms()).map(({slug}) => ({slug}))

export const generateMetadata = async (props: Props): Promise<Metadata> => ({title: (await findOrganism(props)).name})

export default async function OrganismPage(props: Props) {
  const {name, scientificName, image, type, conservationStatus, description} = await findOrganism(props)

  return (
    <Detail
      back={{href: '/ecosystem', label: 'All species'}}
      title={name}
      lead={<span className="italic">{scientificName}</span>}
      image={image}
      facts={[
        ['Kind', organismTypeLabels[type]],
        ['Conservation status', <ConservationStatus key="status" status={conservationStatus} />]
      ]}
    >
      <RichText data={description} disableContainer />
    </Detail>
  )
}
