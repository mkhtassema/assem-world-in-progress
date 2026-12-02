/**
 * Language-independent data. Text for each id lives in content/{en,ru,kz}.
 *
 * ADD A PROJECT: add an entry here, add its id to ProjectId, then add its text to
 * the three language files. TypeScript will report any language you miss.
 * ADD A TIMELINE ENTRY: same steps with JourneyId.
 */
export type ProjectId = 'filmspace';

export interface ProjectMeta {
  id: ProjectId; // also the URL: /projects/<id>
  cover: string; // '' = generated drawing. Or put a file in public/images and write 'images/file.jpg'
  figure: 0 | 1 | 2; // which generated drawing to use
  technologies: string[]; // e.g. ['…', '…']; leave empty until verified
  github: string;
  demo: string;
}

export const projects: ProjectMeta[] = [
  { id: 'filmspace', cover: '', figure: 0, technologies: ['Angular', 'TypeScript', 'CSS', 'Django', 'Django REST Framework', 'SimpleJWT', 'SQLite'], github: 'https://github.com/mkhtassema/WebDeb-Project', demo: '' },
];

export type JourneyType = 'education' | 'work' | 'project';
export type JourneyId = 'edu-1' | 'work-1' | 'project-1';

export interface JourneyMeta {
  id: JourneyId;
  type: JourneyType;
  date: string; // free text such as '2024' or '2023–2025'; '' hides the date
  url: string; // optional proof or related link
}

/** Listed in display order. Add dates only when the owner has provided them. */
export const journey: JourneyMeta[] = [
  { id: 'edu-1', type: 'education', date: '2024–2028', url: '' },
  { id: 'work-1', type: 'work', date: '', url: '' },
  { id: 'project-1', type: 'project', date: '2026', url: 'https://github.com/mkhtassema/WebDeb-Project' },
];

export type FieldId = 'technology' | 'systems' | 'creative' | 'languages' | 'problems';
export const fields: FieldId[] = ['technology', 'systems', 'creative', 'languages', 'problems'];

export type TopicId = 'languages' | 'reading' | 'sport' | 'interests';
export const topics: TopicId[] = ['languages', 'reading', 'sport', 'interests'];
