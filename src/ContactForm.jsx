import { useState } from 'react'
import { groups } from './contacts'

export default function ContactForm({ contact, save, close }) {
  const [values, setValues] = useState(contact ?? {
    fullName: '', email: '', phoneNumber: '', image: '', group: 'Work', favorite: false,
  })
  const [error, setError] = useState('')

  function field(name) {
    return {
      value: values[name],
      onChange: event => {
        setValues({ ...values, [name]: event.target.value })
        setError('')
      },
    }
  }

  function submit(event) {
    event.preventDefault()
    const fullName = values.fullName.trim()
    const email = values.email.trim()
    if (!fullName || !email) {
      setError('Enter a full name and email address.')
      return
    }
    save({
      ...values, fullName, email,
      phoneNumber: values.phoneNumber.trim(),
      image: values.image.trim(),
      id: contact?.id ?? crypto.randomUUID(),
    })
  }

  return (
    <form onSubmit={submit}>
      <label>Full name<input required autoComplete="name" {...field('fullName')} /></label>
      <label>Email<input required type="email" autoComplete="email" {...field('email')} /></label>
      <label>Phone number<input type="tel" autoComplete="tel" {...field('phoneNumber')} /></label>
      <label>Image URL<input type="url" pattern="https?://.+" placeholder="https://example.com/photo.jpg" {...field('image')} /></label>
      <label>Group<select {...field('group')}>
        {groups.map(group => <option key={group}>{group}</option>)}
      </select></label>
      {error && <p role="alert">{error}</p>}
      <div className="actions">
        <button type="button" onClick={close}>Cancel</button>
        <button className="primary">{contact ? 'Save changes' : 'Add contact'}</button>
      </div>
    </form>
  )
}
