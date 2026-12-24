import {isEditingEnabled} from '@/lib/admin'

export function register() {
  if (!isEditingEnabled()) {
    console.log('The admin panel is off. Set ADMIN_EMAIL and ADMIN_PASSWORD to turn on /admin.')
  }
}
