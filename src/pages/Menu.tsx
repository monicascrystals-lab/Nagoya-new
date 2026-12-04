import { useMemo, useState } from 'react'
import { ChevronDown, Search, ArrowUp } from 'lucide-react'
import { menuCategories, type MenuCategory } from '../data/menu'

export default function MenuPage() {
  const [active, setActive] = useState(menuCategories[0].name)
  const [openSubs, setOpenSubs] = useState<Record<string, boolean>>({})
  const [query, setQuery] = useState('')
  const category = menuCategories.find(c => c.name === active) as MenuCategory

  const visibleSubcategories = useMemo(() => category.subcategories.map(sub => ({
    ...sub,
    items: sub.items.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.details?.some(detail => detail.toLowerCase().includes(query.toLowerCase())),
    ),
  })).filter(sub => sub.items.length > 0), [category, query])

  return (
    <main className="menu-page" id="menu-top">
      <section className="menu-hero">
        <p className="eyebrow">Nagoya Restaurant</p>
        <h1>Menu</h1>
      </section>
      <div className="menu-shell">
        <div className="menu-toolbar">
          <label className="search-box"><Search size={18} /><span className="sr-only">Search menu</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search dishes" /></label>
        </div>
        <div className="category-tabs" role="tablist" aria-label="Menu categories">
          {menuCategories.map((cat, i) => (
            <button role="tab" aria-selected={active === cat.name} key={cat.name} className={active === cat.name ? 'active' : ''} onClick={() => { setActive(cat.name); setOpenSubs({}) }}>{cat.name}</button>
          ))}
        </div>
        <div className="subcategory-list">
          {visibleSubcategories.map(sub => {
            const key = `${category.name}-${sub.name}`
            const isOpen = query ? true : openSubs[key] !== false
            return (
              <section className="menu-subcategory" key={sub.name}>
                <button className="subcategory-toggle" aria-expanded={isOpen} onClick={() => setOpenSubs(v => ({ ...v, [key]: !isOpen }))}>
                  <span>{sub.name}</span><ChevronDown className={isOpen ? 'rotated' : ''} />
                </button>
                {isOpen && (
                  <div className="menu-items">
                    {sub.choice && <p className="choice-note">{sub.choice}</p>}
                    {sub.items.map(dish => (
                      <article className="menu-item" key={dish.name}>
                        <div className="menu-item-copy">
                          <h3>{dish.name}</h3>
                          {dish.details && <p className="menu-item-details">{dish.details.join(' · ')}</p>}
                        </div>
                        <div className="prices">{dish.prices.map((p, i) => <span key={i}>{p.label && <small>{p.label}</small>}<strong>R{p.price}</strong></span>)}</div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )
          })}
        </div>
        <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={18} />Back to top</button>
      </div>
    </main>
  )
}
