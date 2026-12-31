import { useState } from 'react'
import { Star, Ellipsis, Mail, Phone, Pencil, Trash2 } from 'lucide-react'

export default function ContactCard({ contact, toggleFavorite, open }) {
  const { fullName, email, phoneNumber, image, favorite, group } = contact
  const [failed, setFailed] = useState(null)
  const initials = fullName.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()

  function action(event, type) {
    event.currentTarget.closest('details').open = false
    open(type, contact)
  }

  return (
    <article>
      <button className="favorite" onClick={() => toggleFavorite(contact.id)}
        aria-label={'Favorite ' + fullName} aria-pressed={favorite}>
        <Star fill={favorite ? 'currentColor' : 'none'} />
      </button>
      <details onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false
      }} onKeyDown={e => {
        if (e.key === 'Escape') {
          e.currentTarget.open = false
          e.currentTarget.querySelector('summary').focus()
        }
      }}>
        <summary aria-label={'Actions for ' + fullName}><Ellipsis /></summary>
        <div className="menu">
          <button onClick={e => action(e, 'edit')}><Pencil />Edit</button>
          <button className="danger" onClick={e => action(e, 'delete')}><Trash2 />Delete</button>
        </div>
      </details>
      <div className="avatar">
        {image && image !== failed
          ? <img src={image} alt={fullName} referrerPolicy="no-referrer" onError={() => setFailed(image)} />
          : initials}
      </div>
      <div className="identity">
        <h2>{fullName}</h2>
        <span className={'tag ' + group}>{group || 'Personal'}</span>
      </div>
      <div className="info">
        <a href={'mailto:' + email}><Mail />{email}</a>
        {phoneNumber ? <a href={'tel:' + phoneNumber.replace(/[^\d+]/g, '')}><Phone />{phoneNumber}</a>
          : <span><Phone />No phone number</span>}
      </div>
    </article>
  )
}
