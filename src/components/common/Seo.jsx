import { useEffect } from 'react'
export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | Contoocook Artesian Well Company` : 'Contoocook Artesian Well Company | ForWater'
    let m = document.querySelector('meta[name="description"]')
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m) }
    if (description) m.content = description
  }, [title, description])
  return null
}
