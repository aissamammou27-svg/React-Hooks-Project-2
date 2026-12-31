import { useEffect, useRef, useState } from 'react'
import { Users, Star, Plus, X, HardDrive } from 'lucide-react'
import { examples, groups } from './contacts'
import ContactForm from './ContactForm'
import ContactList from './ContactList'
import SearchBar from './SearchBar'

const key = 'folks.contacts.v1'
const all = 'All contacts'
const titles = { add: 'Add contact', edit: 'Edit contact', delete: 'Delete contact?' }

function saveToStorage(contacts, onFailure) {
  try {
    localStorage.setItem(key, JSON.stringify(contacts))
  } catch {
    // Storage can be disabled or full. Keep the in-memory list usable.
    onFailure()
  }
}

function App() {
  const [contacts, setContacts] = useState(null)
  const [search, setSearch] = useState('')
  const [ascending, setAscending] = useState(true)
  const [compact, setCompact] = useState(false)
  const [category, setCategory] = useState(all)
  const [modal, setModal] = useState(null)
  const [storageError, setStorageError] = useState(false)
  const dialog = useRef(null)

  useEffect(() => {
    function load() {
      try {
        const saved = JSON.parse(localStorage.getItem(key))
        if (saved !== null && !Array.isArray(saved)) throw new Error('Invalid saved list')
        setContacts(saved ?? examples)
      } catch {
        setStorageError(true)
        setContacts([])
      }
    }
    load()
  }, [])

  useEffect(() => {
    // Wait for the initial read. A saved empty list is a valid collection.
    if (contacts === null || storageError) return
    saveToStorage(contacts, () => setStorageError(true))
  }, [contacts, storageError])

  useEffect(() => {
    if (modal) dialog.current.showModal()
  }, [modal])

  if (contacts === null) return null

  function open(type, contact) {
    setModal({ type, contact })
  }

  function close() {
    dialog.current.close()
    setModal(null)
  }

  function selectCategory(value) {
    setCategory(value)
    setSearch('')
  }

  function save(contact) {
    setContacts(current => modal.type === 'add'
      ? [...current, contact]
      : current.map(item => item.id === contact.id ? contact : item))
    selectCategory(all)
    close()
  }

  function toggleFavorite(id) {
    setContacts(current => current.map(item =>
      item.id === id ? { ...item, favorite: !item.favorite } : item))
  }

  function inCategory(item, value) {
    if (value === all) return true
    return value === 'Favorites' ? item.favorite : item.group === value
  }

  const query = search.trim().toLowerCase()
  const visible = contacts
    .filter(item => inCategory(item, category) && item.fullName.toLowerCase().includes(query))
    .sort((a, b) => a.fullName.localeCompare(b.fullName, 'en', { sensitivity: 'base' }) * (ascending ? 1 : -1))

  function navButton(value, icon) {
    return (
      <button key={value} aria-pressed={category === value} onClick={() => selectCategory(value)}>
        {icon}{value}<small>{contacts.filter(item => inCategory(item, value)).length}</small>
      </button>
    )
  }

  return (
    <div className="layout">
      <aside>
        <div className="logo"><img width="38" height="38" alt="" src="./favicon.svg" />Folks</div>
        <nav aria-label="Contact filters">
          {navButton(all, <Users />)}
          {navButton('Favorites', <Star />)}
          <h3>Groups</h3>
          {groups.map(group => navButton(group, <i className={group} />))}
        </nav>
        <div className="storage"><HardDrive />{storageError ? 'Session only' : 'Saved on this device'}</div>
      </aside>

      <main>
        <header>
          <h1>{category} <span aria-live="polite">{visible.length}</span></h1>
          <button className="primary" onClick={() => open('add')}><Plus />Add contact</button>
        </header>
        {storageError && <p role="alert">Storage unavailable. Changes will last only for this visit.</p>}
        <SearchBar {...{search, setSearch, ascending, setAscending, compact, setCompact}} />
        <ContactList contacts={visible} compact={compact} toggleFavorite={toggleFavorite}
          open={open} empty={!contacts.length} reset={() => selectCategory(all)} />
      </main>

      <dialog ref={dialog} onCancel={close} aria-labelledby="dialog-title">
        {modal && <>
          <header>
            <h2 id="dialog-title">{titles[modal.type]}</h2>
            <button onClick={close} aria-label="Close"><X /></button>
          </header>
          {modal.type === 'delete' ? <>
            <p>Remove {modal.contact.fullName} from your contacts? This cannot be undone.</p>
            <div className="actions">
              <button onClick={close}>Cancel</button>
              <button className="remove" onClick={() => {
                setContacts(current => current.filter(item => item.id !== modal.contact.id))
                close()
              }}>Delete contact</button>
            </div>
          </> : <ContactForm contact={modal.contact} close={close} save={save} />}
        </>}
      </dialog>
    </div>
  )
}

export default App
