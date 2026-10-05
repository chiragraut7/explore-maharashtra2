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
export const AUTHORS: AuthorProfile[] = [];
export const getAuthor = (id?: string) => AUTHORS.find(author => author.id === id);
