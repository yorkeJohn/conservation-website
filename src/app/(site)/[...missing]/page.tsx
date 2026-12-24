import {notFound} from 'next/navigation'

/* without this, unknown addresses would miss the site's own layout and 404 page */
export default function MissingPage() {
  notFound()
}
