'use client'

import {type ReactNode, useActionState} from 'react'

import {type FormState, submitForm} from '@/app/(site)/submit'

import {buttonClass} from './button'

const initialState: FormState = {status: 'idle', errors: {}, values: {}}

export function MessageForm({form}: {form: 'feedback' | 'burial'}) {
  const [{status, errors, values}, action, isSending] = useActionState(submitForm.bind(null, form), initialState)

  if (status === 'sent') {
    return (
      <p role="status" className="text-lead">
        Thank you for your message. We will get back to you as soon as possible.
      </p>
    )
  }

  /* links a field to its error for screen readers */
  const describe = (name: keyof FormState['errors'], hint?: string) => ({
    id: name,
    name,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': [hint, errors[name] && `${name}-error`].filter(Boolean).join(' ') || undefined
  })

  return (
    <form action={action} noValidate className="grid max-w-xl gap-5">
      <Field name="name" label="Name" error={errors.name}>
        <input
          {...describe('name')}
          className="field"
          autoComplete="name"
          required
          maxLength={40}
          defaultValue={values.name}
        />
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        <input
          {...describe('email')}
          className="field"
          type="email"
          autoComplete="email"
          required
          defaultValue={values.email}
        />
      </Field>
      <Field name="phone" label="Phone (optional)" error={errors.phone}>
        <input {...describe('phone')} className="field" type="tel" autoComplete="tel" defaultValue={values.phone} />
      </Field>
      <Field name="message" label="Message" error={errors.message}>
        <textarea
          {...describe('message')}
          className="field"
          rows={6}
          required
          maxLength={5000}
          defaultValue={values.message}
        />
      </Field>
      {form === 'feedback' && (
        <Field name="photos" label="Photos (optional)" error={errors.photos}>
          <input
            {...describe('photos', 'photos-hint')}
            className="field file:mr-4 file:cursor-pointer file:font-sign file:font-semibold"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
          />
          <p id="photos-hint" className="mt-1.5 text-small">
            Up to 5 photos, each under 5 MB
          </p>
        </Field>
      )}
      <div hidden>
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === 'invalid' && <p role="alert">Your message was not sent. Please fix the fields marked above.</p>}
      {status === 'failed' && (
        <p role="alert">Your message was not sent because something went wrong on our side. Please try again.</p>
      )}
      <button type="submit" disabled={isSending} className={buttonClass('moss')}>
        {isSending ? 'Sending' : 'Send message'}
      </button>
    </form>
  )
}

function Field({name, label, error, children}: {name: string; label: string; error?: string; children: ReactNode}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block font-sign font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-small font-semibold text-trail-rust">
          {error}
        </p>
      )}
    </div>
  )
}
