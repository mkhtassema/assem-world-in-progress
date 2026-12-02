import type { Content } from '../types';

export const en: Content = {
  ui: {
    siteName: 'ASSEM', description: 'ASSEM is a personal museum website with the studies, projects, interests and plans of a KBTU Information Systems student.', skip: 'Skip to content', menu: 'Menu', close: 'Close', home: 'Home',
    sections: 'Sections', language: 'Language', themeToDark: 'Switch to dark mode', themeToLight: 'Switch to light mode',
    back: 'Back', nextRoom: 'Next room', enterRoom: 'Enter this room', exhibit: 'Exhibit', animate: 'Set in motion',
    scrollHint: 'Scroll to walk through', mainNav: 'Main navigation', replayEntry: 'Replay the entrance', copy: 'Copy address', copied: 'Address copied',
    copyFailed: 'Could not copy. Select the address instead.', opensNewTab: 'opens in a new tab', worldLabel: 'Decorative 3D museum floating in open space',
  },
  titles: { home: 'A World in Progress', explore: 'Explore', entry: 'Entry', about: 'About', exploration: 'Exploration', projects: 'Projects', journey: 'Journey', beyond: 'Beyond', connect: 'Connect', notFound: 'Not found' },
  entry: { subtitle: 'A world in progress', enter: 'Enter my world', loading: 'Raising the museum' },
  home: {
    subtitle: 'A World in Progress',
    intro: 'A space where ideas, experiences, interests and possibilities come together.',
    invite: 'Explore the world', walk: 'Take the guided walk', tourTitle: 'Six rooms, still being built',
    end: 'The museum is open and unfinished. Walk it freely whenever you like.',
  },
  explore: { title: 'Free exploration', hintDesktop: 'Drag to turn the world, scroll to move closer, select an object to enter.', hintTouch: 'Drag to turn, pinch to zoom, tap an object to enter.', reset: 'Reset view', zoomIn: 'Zoom in', zoomOut: 'Zoom out', rotateLeft: 'Turn left', rotateRight: 'Turn right', destinations: 'Destinations' },
  fallback: { note: '3D view is unavailable on this device. Every room is open from this map.' },
  egg: { done: 'For a moment it looked finished. Back to work.' },
  rooms: {
    about: { object: 'The Threshold', teaser: 'Who I am, what I study and where I am heading.', lead: 'An introduction, values, studies and plans.', story: 'A threshold made of arches marks the start of getting to know someone. Two arches are already solid. The third is only an outline: the story is still being written.' },
    exploration: { object: 'The Armillary', teaser: 'What interests me and what I am learning.', lead: 'Areas I am learning about and find interesting.', story: 'An armillary sphere is an old astronomical instrument: a model of the sky made of rings. This free interpretation turns its orbits into an image of interests that circle one shared core.' },
    projects: { object: 'The Construction', teaser: 'Work, shown from problem to result.', lead: 'Each project opens as a case study.', story: 'A construction site shows work in progress. Solid blocks stand for what is built, and outlines for what is still on the drawing board.' },
    journey: { object: 'The Stair', teaser: 'My path: study, internship and projects.', lead: 'Study, internship and projects. There will be more to come.', story: 'A staircase is a path taken step by step. The lower steps are solid. The upper ones are only outlines, because they are still ahead.' },
    beyond: { object: 'The Far Moon', teaser: 'Life outside work.', lead: 'Languages, books, sport and free time.', story: 'A distant moon with a ring and a small companion stands for life away from work. The outlined shape beside it leaves room for something not yet discovered.' },
    connect: { object: 'The Link', teaser: 'Start a conversation.', lead: 'Where to write, and where else to look.', story: 'Two interlocked rings stand for a connection. A third, drawn only as an outline, is waiting for the next conversation.' },
  },
  about: {
    introTitle: 'Introduction',
    intro: [
      'My name is Assem. I am a third-year student at KBTU, majoring in Information Systems.',
    ],
    philosophyTitle: 'Philosophy',
    philosophy: [
      'Curiosity. Independence. An open view of the world.',
    ],
    valuesTitle: 'Values',
    values: [
      {
        name: 'Responsibility',
        text: 'I try to finish what I start and to answer for the result of my work.',
      },
      {
        name: 'Honesty',
        text: 'I try to tell the truth and not to promise what I cannot deliver.',
      },
      {
        name: 'Creativity',
        text: 'I try to see a task from several angles and arrive at a solution of my own.',
      },
      {
        name: 'Openness',
        text: 'I try to listen to other points of view and to discuss questions calmly.',
      },
      {
        name: 'Growth',
        text: 'Each semester I learn something new: right now, for example, the basics of cybersecurity and augmented reality.',
      },
    ],
    educationTitle: 'Education',
    education: [
      {
        school: 'KBTU',
        programme: 'Information Systems',
        period: '2024–2028',
        note: '',
      },
    ],
    subjectsTitle: 'Completed subjects',
    subjects: [
      {
        name: 'Programming and software',
        items: [
          'Programming Principles I',
          'Programming Principles II',
          'Algorithms and Data Structures',
          'Object-Oriented Programming and Design',
          'Web Development',
        ],
      },
      {
        name: 'Systems, data and security',
        items: [
          'Information and Communication Technologies',
          'Computer Systems Architecture',
          'Databases',
          'IT Infrastructure and Computer Networks',
          'Operating Systems Security',
        ],
      },
      {
        name: 'Mathematics',
        items: [
          'Calculus 1',
          'Calculus 2',
          'Linear Algebra for Engineers',
          'Discrete Structures',
          'Statistics',
        ],
      },
      {
        name: 'Languages',
        items: [
          'Foreign Language (English)',
          'Russian Language',
          'Professional Kazakh Language',
        ],
      },
      {
        name: 'Humanities and general',
        items: [
          'History of Kazakhstan',
          'Social and Political Studies module',
          'Physical Education',
        ],
      },
    ],
    currentTitle: 'Studying now',
    current: [
      'Augmented and Virtual Reality',
      'Software Development Tools',
      'Intercultural Communication',
      'Fundamentals of Cybersecurity',
      'Business Fundamentals for Information Systems',
      'Fundamentals of Information Systems',
    ],
    plansTitle: 'Plans',
    plans: [
      'After my bachelor’s degree, I plan to continue with a master’s. I want to deepen my knowledge and grow as a specialist in my profession, discovering new opportunities step by step.',
    ],
  },
  exploration: {
    note: 'Choose a point on the map.',
    mapLabel: 'Map of five areas of interest',
    whatTitle: 'The territory',
    threadsTitle: 'What it includes',
    evidenceTitle: 'Where it shows',
    fields: {
      technology: {
        name: 'Technology',
        description: 'Tools and systems that expand what people can do.',
        threads: 'At university I have studied programming, algorithms, web development and object-oriented design.',
        evidence: 'An internship at Biometric Vision (data annotation for computer vision), the team project FilmSpace, and coursework on GitHub using Python, HTML, CSS and JavaScript.',
      },
      systems: {
        name: 'Information Systems',
        description: 'How information moves between people, processes and software.',
        threads: 'I have studied databases, computer systems architecture, computer networks and operating systems security. I am now learning the fundamentals of information systems, business and cybersecurity.',
        evidence: 'Information Systems is my major at KBTU.',
      },
      creative: {
        name: 'Creative Thinking',
        description: 'Making connections between things that rarely meet.',
        threads: 'Right now I am studying augmented and virtual reality, and intercultural communication.',
        evidence: '',
      },
      languages: {
        name: 'Learning and Languages',
        description: 'Learning how to learn, and meeting the world in more than one language.',
        threads: 'More about languages is in the room “{beyond}”.',
        evidence: 'University courses in English, Russian and professional Kazakh.',
      },
      problems: {
        name: 'Problem Solving',
        description: 'Taking a tangled question apart until the next step is visible.',
        threads: 'At university I have studied algorithms, discrete structures, calculus, linear algebra and statistics.',
        evidence: '',
      },
    },
  },
  projects: {
    note: 'A team course project.', open: 'Open case study', coverAlt: 'Abstract architectural drawing used as a cover', allProjects: 'All projects', previous: 'Previous project', next: 'Next project',
    labels: { description: 'Description', problem: 'Problem', concept: 'Concept', role: 'My role', technologies: 'Technologies', process: 'Development process', results: 'Results', lessons: 'Lessons learned', github: 'GitHub repository', demo: 'Live demo', links: 'Links' },
    items: {
      filmspace: {
        title: 'FilmSpace: Beyond Watching',
        description: 'A team web application for discovering films, made for the Web Development (Angular and Django) course at KBTU.',
        problem: 'Ordinary film catalogues mostly invite browsing. The team wanted discovery to start from a person’s mood and taste.',
        concept: 'Recommendations based on mood, a film personality test, taste comparison between users, polls and reviews.',
        role: 'I worked on the back end (Django) in a team of three.',
        process: [],
        results: 'The repository contains an Angular front end and a Django REST back end, with routes for signing in, films, mood-based recommendations, a personality test, favourites, polls and taste matching.',
        lessons: '',
      },
    },
  },
  journey: {
    note: 'Filter by kind, and open a step to read more.', filterLabel: 'Filter the timeline', all: 'Everything', empty: 'No entries of this kind yet.', details: 'Details', link: 'Related link',
    types: { education: 'Education', work: 'Experience', project: 'Project' },
    items: {
      'edu-1': {
        title: 'Information Systems',
        place: 'KBTU',
        text: 'I am currently in my third year, with graduation expected in 2028.',
      },
      'work-1': {
        title: 'Internship: data annotation for Computer Vision',
        place: 'Biometric Vision',
        text: 'I labelled images for computer vision tasks as part of a team.',
        points: [
          'Labelled images: marked objects, outlines, key points and classes.',
          'Checked the quality of annotations, found mistakes and corrected them.',
          'Worked with annotation tools following ready-made instructions and quality standards.',
          'Followed the labelling rules and kept results consistent.',
          'Tracked the progress of tasks and reported problems and unusual cases.',
          'Clarified requirements with the team to improve data quality.',
          'Gradually learned the basics of Computer Vision, Machine Learning and how data is prepared for training AI models.',
        ],
      },
      'project-1': {
        title: 'FilmSpace',
        place: 'Team course project, KBTU',
        text: 'A web application for discovering films, built by a team of three with Angular and Django.',
      },
    },
  },
  beyond: {
    note: 'Select a subject to open it.',
    topics: {
      languages: {
        name: 'Languages',
        prompt: 'Words that open other rooms.',
        story: 'I am fluent in Kazakh and Russian. My English is at an Upper-Intermediate level, and my Chinese is elementary.',
      },
      reading: {
        name: 'Books',
        prompt: 'Many genres, many points of view.',
        story: 'I read books of many different genres and like finding something new in them.',
      },
      sport: {
        name: 'Sport and boxing',
        prompt: 'Time to move.',
        story: 'Sport is part of my life, and so is boxing.',
      },
      interests: {
        name: 'Free time',
        prompt: 'What free time goes to.',
        story: 'I like walking in the fresh air and meeting up with friends.',
      },
    },
  },
  connect: { closing: 'This world is not finished. Perhaps the next part starts with a conversation.', closingSmall: 'Message me on LinkedIn or take a look at my GitHub.', email: 'Email', linkedin: 'LinkedIn', github: 'GitHub', other: 'Elsewhere', howTo: 'Contact details have not been added yet.', privacyTitle: 'Privacy', privacy: 'This site does not collect personal data: it has no forms, analytics, advertising or cookies. Your browser stores only your choice of language and theme, and a note that you have already seen the entrance. No phone number, address, grades or documents are published here. To get in touch, use LinkedIn. The links lead to outside sites that have their own rules.' },
  notFound: { title: 'This room has not been built', text: 'The address does not match any room in the museum.' },
};
