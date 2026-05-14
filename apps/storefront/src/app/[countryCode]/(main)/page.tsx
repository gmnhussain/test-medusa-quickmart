import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Medusa Next.js Starter Template",
  description:
    "A performant frontend ecommerce starter template with Next.js 15 and Medusa.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <div className="py-12">
        <section className="mx-auto w-full max-w-7xl px-6 pb-10">
          <div className="rounded-2xl border border-ui-border-base bg-ui-bg-base p-6">
            <h2 className="text-xl font-semibold text-ui-fg-base">
              Welcome to Quickmart Test
            </h2>
            <p className="mt-2 text-sm text-ui-fg-subtle">
              You’re viewing the storefront for region:{" "}
              <span className="font-medium uppercase text-ui-fg-base">
                {countryCode}
              </span>
            </p>
          </div>
        </section>

        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>
    </>
  )
}
