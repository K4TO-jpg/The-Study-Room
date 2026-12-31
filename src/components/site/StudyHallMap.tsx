'use client'

import { useId, useState } from 'react'

type StudyHallMapProps = {
  address: string
  latitude: number
  longitude: number
}

export function StudyHallMap({
  address,
  latitude,
  longitude,
}: StudyHallMapProps) {
  const [showMap, setShowMap] = useState(false)
  const mapId = useId()

  const bounds = [
    longitude - 0.008,
    latitude - 0.005,
    longitude + 0.008,
    latitude + 0.005,
  ].join(',')

  const params = new URLSearchParams({
    bbox: bounds,
    layer: 'mapnik',
    marker: `${latitude},${longitude}`,
  })

  const embedUrl =
    `https://www.openstreetmap.org/export/embed.html?${params}`

  const mapUrl =
    `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`

  return (
    <section
      aria-label="Study hall location"
      className="space-y-4"
    >
      <p className="font-semibold">{address}</p>

      <p>
        The interactive map is provided by OpenStreetMap.
        Loading it may share technical information,
        such as your IP address, with the map provider.
      </p>

      <button
        type="button"
        aria-expanded={showMap}
        aria-controls={mapId}
        onClick={() => setShowMap(!showMap)}
        className="rounded-lg border px-5 py-3 font-semibold"
      >
        {showMap ? 'Hide interactive map' : 'Load interactive map'}
      </button>

      <div id={mapId}>
        {showMap && (
          <iframe
            title="Interactive map showing the study hall location"
            src={embedUrl}
            className="h-80 w-full rounded-lg border sm:h-96"
            loading="lazy"
          />
        )}
      </div>

      <p>
        <a
          href={mapUrl}
          className="underline"
        >
          View location on OpenStreetMap
        </a>
      </p>

      <p className="text-sm">
        Map data ©{' '}
        <a
          href="https://www.openstreetmap.org/copyright"
          className="underline"
        >
          OpenStreetMap contributors
        </a>
      </p>
    </section>
  )
}