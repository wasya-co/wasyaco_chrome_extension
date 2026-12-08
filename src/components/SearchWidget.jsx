import { useEffect, useState } from 'react'

import './Widget.scss'

const storageKeyFor = (name) => `searchWidget:${name}`

/**
 * SearchWidget
**/
const SearchWidget = ({ children, ...props }) => {
  const {
    name,
    targetBlank = true,
    url,
  } = props

  const [q, setQ] = useState('')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let cancelled = false
    const key = storageKeyFor(name)

    chrome.storage.local.get([key], (result) => {
      if (cancelled) return
      const saved = result?.[key]
      if (typeof saved === 'string') setQ(saved)
      setReady(true)
    })

    return () => {
      cancelled = true
    }
  }, [name])

  useEffect(() => {
    if (!ready) return
    chrome.storage.local.set({ [storageKeyFor(name)]: q })
  }, [name, q, ready])

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (targetBlank) {
      window.open(url(q), "_blank")
    } else {
      window.location = url(q)
    }
  }

  return <div className='SearchWidget WidgetW'>
    <form onSubmit={handleSubmit} >
      <label>Search {name}</label><br />
      <input type='text' value={q} onChange={(ev) => setQ(ev.target.value) } />
      <button type='submit' className='Btn btn-primary'>Search</button>
    </form>
  </div>
}

export default SearchWidget
