import { useEffect } from 'react'

// Sets the browser tab title and meta description for the current page.
export default function Seo({ title, description }) {
  useEffect(() => {
    if (title) document.title = title
    if (description) {
      let m = document.querySelector('meta[name="description"]')
      if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m) }
      m.content = description
    }
  }, [title, description])
  return null
}
