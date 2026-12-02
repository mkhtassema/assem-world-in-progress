/**
 * OWNER SETTINGS: edit this file to change your links.
 * An empty string hides that contact.
 */
export const site = {
  name: 'ASSEM',
  contact: {
    email: '', // intentionally empty: no e-mail is published
    linkedin: 'https://www.linkedin.com/in/assem-mukhtarkyzy-1551b4389/',
    github: 'https://github.com/mkhtassema',
  },
  /** Other social links. Add as many as you like. */
  socials: [] as { label: string; url: string }[],
};

/** Order of the rooms. The number is the catalogue number shown in the interface. */
export const rooms = [
  { id: 'about', path: '/about', no: '02' },
  { id: 'exploration', path: '/exploration', no: '03' },
  { id: 'projects', path: '/projects', no: '04' },
  { id: 'journey', path: '/journey', no: '05' },
  { id: 'beyond', path: '/beyond', no: '06' },
  { id: 'connect', path: '/connect', no: '07' },
] as const;

export type RoomId = (typeof rooms)[number]['id'];

/** Number of a room in the tour, counted from 1 (the entry and the home page are not counted). */
export const hallNo = (id: RoomId) => rooms.findIndex((r) => r.id === id) + 1;
