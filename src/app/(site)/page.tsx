import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { SITE_NAME } from '@/content/campus-cycle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayload({ config })
  const picture = (await payload.find({
    collection: 'media',
    where: { filename: { equals: 'study-hall.png' } },
    limit: 1,
  })).docs[0]

  const home = (await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    limit: 1,
  })).docs[0]

  const rooms = (await payload.find({
    collection: 'clinics',
    sort: '-createdAt',
    depth: 0,
    limit: 50,
  })).docs

  return (
    <div className="grid gap-section pt-6 sm:pt-10">
      <Hero
        image={imageFrom(picture)}
        title={home?.title ?? SITE_NAME}
        text={home?.intro ?? 'Find a study room and reserve your individual study place.'}
        actions={
          <ButtonLink href="/rooms" size="lg">
            Explore study rooms
          </ButtonLink>
        }
      />

      <section aria-labelledby="rooms" className="grid gap-block">
        <h2 id="rooms" className="text-2xl">Our study rooms</h2>

        {rooms.length === 0 ? (
          <Notice tone="warning" label="No study rooms available yet" className="max-w-3xl">
            <p>Our study rooms will appear here as soon as they are added.</p>
          </Notice>
        ) : (
          <ul className="grid gap-block lg:grid-cols-2">
            {rooms.map((room) => (
              <li key={room.id} className="grid">
                <FramedCard
                  title={room.name}
                  href={`/rooms/${room.slug}`}
                  accent="coral"
                  headingLevel="h2"
                >
                  <p className="font-semibold">{formatWhen(room)}</p>
                  <p>{room.summary}</p>
                  <ButtonLink href={`/rooms/${room.slug}`} className="w-fit">
                    View study room
                  </ButtonLink>
                </FramedCard>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
