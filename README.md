# React Hooks Project 2 — Folks

[Open the live contact list](https://aissamammou27-svg.github.io/React-Hooks-Project-2/)

Search by full name, switch between A–Z and Z–A, and use the three-dot menu to edit or delete a contact. Star a contact to add it to Favorites. Work, Friends and Family filters work with both grid and list views.

## Development

Run `npm ci` and `npm run dev` and open the printed URL. Run `npm run lint` to check the code and `npm run build` to create the production site.

## Components and data

- App manages contacts, search, order, groups, view and dialog state. Separate effects read and save the list in localStorage. Deleting the last contact preserves an empty array.
- SearchBar controls live filtering, sort direction and layout.
- ContactList renders ContactCard by ID. Each card shows the name, email, phone, image and group. Initials replace missing or unavailable portraits.
- ContactForm validates required names and email addresses. It creates a UUID for new records and retains the original ID during edits.

The nine example entries are fictional and their portraits come from [Random User](https://randomuser.me/photos). Contacts are stored in this browser only. They do not sync across devices. Clearing site data resets the list. Images load from their external URLs.
