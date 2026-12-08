export interface AuthorProfile {
  id: string;
  name: string;
  biography: string;
  role?: string;
  travelExperience?: string;
  socialLinks?: { label: string; url: string }[];
}

// Add only genuine contributor profiles supplied and approved by the publisher.
// The same registry powers visible About profiles and Article author markup.
export const AUTHORS: AuthorProfile[] = [
  {
    id: 'chirag-raut',
    name: 'Chirag Gajanan Raut',
    role: 'Publisher & Editor',
    biography: 'Chirag Gajanan Raut runs Explore Maharashtra and is responsible for what it publishes, including corrections sent through the contact page.',
  },
];
export const getAuthor = (id?: string) => AUTHORS.find(author => author.id === id);
