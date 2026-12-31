import { Search, ArrowDownAZ, ArrowDownZA, LayoutGrid, List } from 'lucide-react'

export default function SearchBar({ search, setSearch, ascending, setAscending, compact, setCompact }) {
  const SortIcon = ascending ? ArrowDownAZ : ArrowDownZA
  return (
    <div className="toolbar">
      <label className="search">
        <Search />
        <input type="search" placeholder="Search contacts..." aria-label="Search by full name"
          value={search} onChange={event => setSearch(event.target.value)} />
      </label>
      <button className="sort" onClick={() => setAscending(!ascending)}>
        <SortIcon />Name {ascending ? 'A–Z' : 'Z–A'}
      </button>
      <div className="switch">
        <button aria-label="Grid view" aria-pressed={!compact} onClick={() => setCompact(false)}><LayoutGrid /></button>
        <button aria-label="List view" aria-pressed={compact} onClick={() => setCompact(true)}><List /></button>
      </div>
    </div>
  )
}
