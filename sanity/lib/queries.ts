import { groq } from "next-sanity";

export const homePageQuery = groq`*[_type == "homePage"][0]{
  eyebrow,
  title,
  highlight,
  subtitle,
  primaryButton,
  secondaryButton,
  heroImage
}`;

export const classesQuery = groq`*[_type == "classItem"] | order(order asc){
  title,
  level,
  schedule,
  hour,
  image
}`;

export const plansQuery = groq`*[_type == "plan"] | order(order asc){
  name,
  price,
  period,
  featured,
  features
}`;

export const coachesQuery = groq`*[_type == "coach"] | order(order asc){
  name,
  role,
  bio,
  image
}`;

export const galleryQuery = groq`*[_type == "galleryImage"] | order(order asc){
  title,
  image
}`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc){
  name,
  text,
  stars
}`;

export const settingsQuery = groq`*[_type == "siteSettings"][0]{
  phone,
  whatsapp,
  email,
  address,
  hours,
  mapQuery
}`;
