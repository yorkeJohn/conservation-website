import type {CollectionConfig} from 'payload'

import {publicContent} from '@/lib/access'
import {imageField, slugField} from '@/lib/fields'
import {isLineString, lineStringSchema} from '@/lib/geo'
import {refreshCollection} from '@/lib/revalidate'

export const Trails: CollectionConfig = {
  slug: 'trails',
  access: publicContent,
  hooks: refreshCollection,
  defaultSort: 'name',
  admin: {useAsTitle: 'name', defaultColumns: ['name', 'difficulty', 'color'], group: 'Content'},
  fields: [
    {name: 'name', type: 'text', required: true},
    slugField,
    imageField(),
    {
      name: 'difficulty',
      type: 'select',
      required: true,
      options: [
        {label: 'Easy', value: 'easy'},
        {label: 'Moderate', value: 'moderate'},
        {label: 'Difficult', value: 'difficult'}
      ]
    },
    {name: 'elevationGain', type: 'number', required: true, min: 0, admin: {description: 'In metres'}},
    {
      name: 'color',
      type: 'select',
      required: true,
      defaultValue: 'pine',
      admin: {description: 'Line colour on the map'},
      options: [
        {label: 'Pine', value: 'pine'},
        {label: 'Rust', value: 'rust'},
        {label: 'Ochre', value: 'ochre'},
        {label: 'Lake', value: 'lake'},
        {label: 'Plum', value: 'plum'}
      ]
    },
    {name: 'description', type: 'richText', required: true},
    {
      name: 'path',
      type: 'json',
      required: true,
      jsonSchema: {uri: 'a://b/line-string.json', fileMatch: ['a://b/line-string.json'], schema: lineStringSchema},
      validate: value =>
        isLineString(value) || 'Must be a GeoJSON LineString with at least two [longitude, latitude] points',
      admin: {description: 'GeoJSON LineString. Draw one at geojson.io and paste its "geometry" here.'}
    }
  ]
}
