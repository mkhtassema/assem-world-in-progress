import type { RoomId } from '../config/site';
import type { FieldId, JourneyId, JourneyType, ProjectId, TopicId } from './shared';

/**
 * Every language must satisfy this shape, so a missing translation is a build error.
 * An empty string or empty list hides that block. Only add facts the owner has confirmed.
 */
export interface Content {
  ui: {
    siteName: string; description: string; skip: string; menu: string; close: string; home: string;
    sections: string; language: string; themeToDark: string; themeToLight: string;
    back: string; nextRoom: string; enterRoom: string; exhibit: string; animate: string;
    scrollHint: string; mainNav: string; replayEntry: string; copy: string; copied: string;
    copyFailed: string; opensNewTab: string; worldLabel: string;
  };
  titles: Record<RoomId | 'home' | 'explore' | 'entry' | 'notFound', string>;
  entry: { subtitle: string; enter: string; loading: string };
  home: { subtitle: string; intro: string; invite: string; walk: string; tourTitle: string; end: string };
  explore: { title: string; hintDesktop: string; hintTouch: string; reset: string; zoomIn: string; zoomOut: string; rotateLeft: string; rotateRight: string; destinations: string };
  fallback: { note: string };
  egg: { done: string };
  rooms: Record<RoomId, { object: string; teaser: string; lead: string; story: string }>;
  about: {
    introTitle: string; intro: string[];
    philosophyTitle: string; philosophy: string[];
    valuesTitle: string; values: { name: string; text: string }[];
    educationTitle: string; education: { school: string; programme: string; period: string; note: string }[];
    subjectsTitle: string; subjects: { name: string; items: string[] }[];
    currentTitle: string; current: string[];
    plansTitle: string; plans: string[];
  };
  exploration: {
    note: string; mapLabel: string; whatTitle: string; threadsTitle: string; evidenceTitle: string;
    fields: Record<FieldId, { name: string; description: string; threads: string; evidence: string }>;
  };
  projects: {
    note: string; open: string; coverAlt: string; allProjects: string; previous: string; next: string;
    labels: { description: string; problem: string; concept: string; role: string; technologies: string; process: string; results: string; lessons: string; github: string; demo: string; links: string };
    items: Record<ProjectId, { title: string; description: string; problem: string; concept: string; role: string; process: string[]; results: string; lessons: string }>;
  };
  journey: {
    note: string; filterLabel: string; all: string; empty: string; details: string; link: string;
    types: Record<JourneyType, string>;
    items: Record<JourneyId, { title: string; place: string; text: string; points?: string[] }>;
  };
  beyond: { note: string; topics: Record<TopicId, { name: string; prompt: string; story: string }> };
  connect: { closing: string; closingSmall: string; email: string; linkedin: string; github: string; other: string; howTo: string; privacyTitle: string; privacy: string };
  notFound: { title: string; text: string };
}
