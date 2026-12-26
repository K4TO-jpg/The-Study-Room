import Link from 'next/link'
import { getPayload } from 'payload'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Facilities',
}

export default async function FacilitiesPage() {
  const payload = await getPayload({ config })

  const { docs: facilities } = await payload.find({
    collection: 'facilities',
    depth: 0,
    limit: 100,
    sort: 'name',
    overrideAccess: false,
  })

  return (
    <div className="grid gap-block pb-6">
      <PageTitle
        title="Facilities"
        intro="Discover the facilities available at The Study Room."
      />

      <section
        aria-label="Available facilities"
        className="grid gap-4 px-6 sm:px-10 lg:px-14"
      >
        {facilities.length === 0 ? (
          <p>No facilities have been added yet.</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2">
            {facilities.map((facility) => (
              <li key={facility.id} className="rounded-lg border p-6">
                <h2 className="text-2xl">
                  <Link
                    href={`/facilities/${facility.slug}`}
                    className="underline underline-offset-4"
                  >
                    {facility.name}
                  </Link>
                </h2>
                <p className="mt-3">{facility.description}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}