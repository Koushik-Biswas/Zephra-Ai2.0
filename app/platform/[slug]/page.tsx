import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ServicePage } from '@/components/ServicePage'
import { services } from '@/lib/content'
import { getService } from '@/lib/services'

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const svc = getService((await params).slug)
  if (!svc) return {}
  return {
    title: svc.title,
    description: svc.description,
    alternates: { canonical: `/platform/${svc.slug}` },
    openGraph: { title: `${svc.title} | Zephra AI`, description: svc.description, url: `/platform/${svc.slug}` },
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const svc = getService((await params).slug)
  if (!svc) notFound()
  return <ServicePage svc={svc} />
}
