import { faq, site } from '@/lib/content'

export function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${site.url}/#org`,
        name: site.name,
        url: site.url,
        email: site.email,
        slogan: site.tagline,
        logo: `${site.url}/icon.svg`,
        parentOrganization: { '@type': 'Organization', name: 'Growthsynth' },
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { '@id': `${site.url}/#org` },
      },
      {
        '@type': 'SoftwareApplication',
        name: site.name,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: site.url,
        description: site.description,
        publisher: { '@id': `${site.url}/#org` },
        featureList: [
          'Campaign strategy & audiences',
          'Messaging & creative',
          'Campaigns & budgets across Google, Meta and LinkedIn Ads',
          'Landing pages',
          'Tracking & analytics',
          'Sales-informed optimisation',
        ],
      },
      {
        '@type': 'FAQPage',
        // Must match the questions visible on the page.
        mainEntity: faq.home.map((n) => faq.items[n]).map((i) => ({
          '@type': 'Question',
          name: i.q,
          acceptedAnswer: { '@type': 'Answer', text: i.a },
        })),
      },
    ],
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
