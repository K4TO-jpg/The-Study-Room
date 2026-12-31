import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const findCategory = cache(async (slug: string) => {
  const payload = await getPayload({ config })

  const found = await payload.find({
    collection: 'facility-categories',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    joins: { facilities: { limit: 100 } },
    overrideAccess: false,
  })

  return found.docs[0]
})

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const category = await findCategory((await params).slug)
  return category ? { title: category.name } : {}
}

export default async function CategoryPage({ params }: Props) {
  const category = await findCategory((await params).slug)

  if (!category) notFound()

  const facilities = (category.facilities?.docs ?? []).filter(
    (facility) => typeof facility === 'object' && facility !== null,
  )

  return (
    <div className="grid gap-block pb-6">
      <PageTitle
        title={category.name}
        intro={category.description}
      />

      <section
        aria-labelledby="facilities"
        className="grid gap-3 px-6 sm:px-10 lg:px-14"
      >
        <h2 id="facilities" className="text-2xl">
          Facilities in this category
        </h2>

        {facilities.length === 0 ? (
          <p>No facilities in this category yet.</p>
        ) : (
          <ul className="grid gap-2">
            {facilities.map((facility) => (
              <li key={facility.id}>
                <Link
                  href={`/facilities/${facility.slug}`}
                  className="underline underline-offset-4"
                >
                  {facility.name}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <Link href="/facilities" className="underline mt-4">
          Back to facilities
        </Link>
      </section>
    </div>
  )
}