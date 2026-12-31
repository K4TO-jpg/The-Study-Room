import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const findFacility = cache(async (slug: string) => {
  const payload = await getPayload({ config })

  const found = await payload.find({
    collection: 'facilities',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    overrideAccess: false,
  })

  return found.docs[0]
})

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const facility = await findFacility((await params).slug)
  return facility ? { title: facility.name } : {}
}

export default async function FacilityPage({ params }: Props) {
  const facility = await findFacility((await params).slug)

  if (!facility) notFound()

  const categories = (facility.categories ?? []).filter(
    (category) => typeof category === 'object' && category !== null,
  )

  return (
    <div className="grid gap-block pb-6">
      <PageTitle
        title={facility.name}
        intro={facility.description}
      />

      <section
        aria-labelledby="categories"
        className="grid gap-3 px-6 sm:px-10 lg:px-14"
      >
        <h2 id="categories" className="text-2xl">Categories</h2>

        {categories.length === 0 ? (
          <p>No categories assigned yet.</p>
        ) : (
          <ul className="grid gap-2">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/categories/${category.slug}`}
                  className="underline underline-offset-4"
                >
                  {category.name}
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