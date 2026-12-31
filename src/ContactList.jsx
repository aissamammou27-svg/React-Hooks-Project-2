import ContactCard from './ContactCard'

export default function ContactList({ contacts, compact, toggleFavorite, open, reset, empty }) {
  if (!contacts.length) return (
    <div className="empty">
      <h2>{empty ? 'Your contact list is empty' : 'No matching contacts'}</h2>
      <button className="primary" onClick={empty ? () => open('add') : reset}>
        {empty ? 'Add your first contact' : 'Show all contacts'}
      </button>
    </div>
  )

  return (
    <section aria-label="Contact list" className={compact ? 'contacts compact' : 'contacts'}>
      {contacts.map(contact => (
        <ContactCard key={contact.id} contact={contact} toggleFavorite={toggleFavorite} open={open} />
      ))}
    </section>
  )
}
