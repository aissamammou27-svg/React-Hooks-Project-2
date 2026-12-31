export const groups = ['Work', 'Friends', 'Family']

const samples = [
  ['Amelia Chen', 'women/44', 'Work', true],
  ['Benjamin Reed', 'men/32', 'Friends', false],
  ['Chloe Martin', 'women/68', 'Family', false],
  ['Daniel Brooks', 'men/52', 'Work', false],
  ['Elena Silva', 'women/47', 'Friends', true],
  ['Faris Ali', 'men/11', 'Work', false],
  ['Grace Wilson', 'women/65', 'Family', true],
  ['Henry Davis', 'men/75', 'Work', false],
  ['Isla Parker', 'women/25', 'Friends', false],
]

export const examples = samples.map(([fullName, photo, group, favorite], i) => ({
  id: 'sample-' + i,
  fullName, group, favorite,
  email: fullName.toLowerCase().replace(' ', '.') + '@example.com',
  phoneNumber: '+1 (' + [415, 212, 312, 206, 305, 617, 415, 212, 305][i] + ') 555-01' + (12 + i * 6),
  image: 'https://randomuser.me/api/portraits/' + photo + '.jpg',
}))
