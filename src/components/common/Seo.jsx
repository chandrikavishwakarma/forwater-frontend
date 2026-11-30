import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { siteData } from '../../data/siteData.js'

const BASE_URL = 'https://www.forwater.com'
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/gallery/hero-drilling-rig-field-4477a2_e3d3fc2ad2854656b1a4f5dd684f0301.jpg`

function setMeta(selector, attrName, attrValue, content) {
  let el = document.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

export default function Seo({ title, description, image = DEFAULT_OG_IMAGE, noindex = false }) {
  const { pathname } = useLocation()
  const { company } = siteData

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${company.name}`
      : `${company.name} | ${company.brand}`
    const desc = description || company.description
    const canonicalUrl = `${BASE_URL}${pathname === '/' ? '' : pathname}`

    document.title = fullTitle

    setMeta('meta[name="description"]', 'name', 'description', desc)
    setMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow'
    )
    setCanonical(canonicalUrl)

    // Open Graph
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', `${company.name} (${company.brand})`)
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_US')
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMeta('meta[property="og:description"]', 'property', 'og:description', desc)
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    setMeta('meta[property="og:image"]', 'property', 'og:image', image)

    // Twitter
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', desc)
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image)

    // LocalBusiness structured data for Henniker, NH
    let schemaScript = document.getElementById('forwater-local-business-schema')
    if (!schemaScript) {
      schemaScript = document.createElement('script')
      schemaScript.id = 'forwater-local-business-schema'
      schemaScript.type = 'application/ld+json'
      document.head.appendChild(schemaScript)
    }

    const schema = {
      '@context': 'https://schema.org',
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
      name: company.name,
      alternateName: company.brand,
      url: BASE_URL,
      logo: `${BASE_URL}/images/logos/logo-primary-4477a2_1df4c20e8a1b449389f8903f59ca2869.png`,
      image: DEFAULT_OG_IMAGE,
      description: company.description,
      foundingDate: String(company.founded),
      telephone: '+1-603-428-6060',
      email: company.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '524 Weare Road, PO BOX 2036',
        addressLocality: 'Henniker',
        addressRegion: 'NH',
        postalCode: '03242',
        addressCountry: 'US',
      },
      areaServed: [
        { '@type': 'City', name: 'Henniker, NH' },
        { '@type': 'City', name: 'Concord, NH' },
        { '@type': 'City', name: 'Manchester, NH' },
        { '@type': 'AdministrativeArea', name: 'Southern and Central New Hampshire' },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-603-428-6060',
        contactType: 'emergency service',
        availableLanguage: 'English',
        areaServed: 'US-NH',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '07:00',
          closes: '17:00',
        },
      ],
    }

    schemaScript.textContent = JSON.stringify(schema)
  }, [title, description, image, noindex, pathname, company])

  return null
}
