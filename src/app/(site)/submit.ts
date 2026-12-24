'use server'

import config from '@payload-config'
import {getPayload} from 'payload'

const MAX_PHOTOS = 5
const MAX_PHOTO_BYTES = 5 * 1024 * 1024
const PHOTO_ERROR = 'Choose up to 5 JPEG, PNG or WebP photos, each under 5 MB.'
const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp']

type FieldName = 'name' | 'email' | 'phone' | 'message' | 'photos'

export interface FormState {
  status: 'idle' | 'sent' | 'invalid' | 'failed'
  errors: Partial<Record<FieldName, string>>
  /* what was typed, so that a failed send doesn't empty the form */
  values: Partial<Record<FieldName, string>>
}

export async function submitForm(form: 'feedback' | 'burial', _: FormState, data: FormData): Promise<FormState> {
  const text = (name: string) => String(data.get(name) ?? '').trim()
  const values = {name: text('name'), email: text('email'), phone: text('phone'), message: text('message')}
  const photos =
    form === 'feedback'
      ? data.getAll('photos').filter((item): item is File => item instanceof File && item.size > 0)
      : []

  /* people never see this field, so only bots fill it in */
  if (text('website')) {
    return {status: 'sent', errors: {}, values: {}}
  }

  const errors: FormState['errors'] = {}
  if (!values.name || values.name.length > 40) {
    errors.name = 'Enter your name, using 40 characters or fewer.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter an email address, such as name@example.com.'
  }
  if (values.phone && !/^\+?[\d\s().-]{10,20}$/.test(values.phone)) {
    errors.phone = 'Enter a phone number with its area code, or leave this empty.'
  }
  if (!values.message || values.message.length > 5000) {
    errors.message = 'Enter a message, using 5,000 characters or fewer.'
  }
  if (
    photos.length > MAX_PHOTOS ||
    photos.some(photo => photo.size > MAX_PHOTO_BYTES || !PHOTO_TYPES.includes(photo.type))
  ) {
    errors.photos = PHOTO_ERROR
  }
  if (Object.keys(errors).length > 0) {
    return {status: 'invalid', errors, values}
  }

  const payload = await getPayload({config})
  const photoIds: number[] = []
  try {
    for (const photo of photos) {
      const {id} = await payload.create({
        collection: 'submission-photos',
        data: {},
        file: {
          data: Buffer.from(await photo.arrayBuffer()),
          mimetype: photo.type,
          name: photo.name,
          size: photo.size
        }
      })
      photoIds.push(id)
    }
    await payload.create({collection: 'submissions', data: {form, ...values, photos: photoIds}})
    return {status: 'sent', errors: {}, values: {}}
  } catch (error) {
    if (photoIds.length > 0) {
      await payload.delete({collection: 'submission-photos', where: {id: {in: photoIds}}}).catch(() => undefined)
    }
    /*
     * A rejected upload is a file that isn't really a photo, whatever its name says. Production builds
     * hold two copies of Payload's error classes, so this can't use instanceof.
     */
    if ((error as {status?: number}).status === 400 && photoIds.length < photos.length) {
      return {status: 'invalid', errors: {photos: PHOTO_ERROR}, values}
    }
    payload.logger.error({err: error, msg: `Could not save a ${form} submission`})
    return {status: 'failed', errors: {}, values}
  }
}
