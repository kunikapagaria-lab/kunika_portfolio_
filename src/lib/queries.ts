export const PORTFOLIO_QUERY = `{
  "settings": *[_type == "siteSettings"][0]{
    name, role, tagline, email, "cvUrl": cv.asset->url
  },
  "about": *[_type == "about"][0]{
    shortBio, bio, "photoUrl": photo.asset->url, quote, quoteAuthor
  },
  "skillGroups": *[_type == "skillGroup"] | order(order asc){
    title, items
  },
  "journey": *[_type == "journeyEntry"] | order(order asc){
    year, title, detail
  },
  "testimonials": *[_type == "testimonial" && defined(quote)]{
    quote, author, role, "projectTitle": project->title
  },
  "projects": *[_type == "project"] | order(order asc){
    title, "slug": slug.current, category, year, description, "coverImageUrl": coverImage.asset->url, "coverAlt": coverImage.alt,
    "galleryUrls": gallery[].asset->url,
    techStack, problemStatement, solution, githubUrl, siteUrl, featured
  }
}`;

export interface SanityProject {
  title: string;
  slug?: string;
  category: "personal" | "client";
  year?: string;
  description?: string;
  coverImageUrl?: string;
  coverAlt?: string;
  galleryUrls?: string[];
  techStack?: string[];
  problemStatement?: string;
  solution?: string;
  githubUrl?: string;
  siteUrl?: string;
  featured?: boolean;
}

export interface SanityPortfolioData {
  settings: {
    name?: string;
    role?: string;
    tagline?: string;
    email?: string;
    cvUrl?: string;
  } | null;
  about: {
    shortBio?: string;
    bio?: string;
    photoUrl?: string;
    quote?: string;
    quoteAuthor?: string;
  } | null;
  skillGroups: { title: string; items: string[] }[];
  journey: { year: string; title: string; detail: string }[];
  testimonials?: { quote: string; author?: string; role?: string; projectTitle?: string }[];
  projects: SanityProject[];
}
