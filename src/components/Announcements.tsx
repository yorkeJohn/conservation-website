import {getAnnouncements} from '@/lib/content'

const tones = {
  news: 'bg-moss text-paper',
  caution: 'bg-ochre text-ink'
}

export async function Announcements() {
  const announcements = await getAnnouncements()

  return announcements.map(({id, text, tone}) => (
    <p key={id} className={`${tones[tone]} px-gutter py-2.5 text-center font-sign text-small font-medium`}>
      {text}
    </p>
  ))
}
