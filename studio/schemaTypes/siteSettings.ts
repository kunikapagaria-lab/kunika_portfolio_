import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Full Name", type: "string" }),
    defineField({
      name: "role",
      title: "Role / Job Title",
      type: "string",
      description: "Shown under your name on the home page, e.g. Full-Stack Developer & Product Designer",
    }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "email", title: "Contact Email", type: "string" }),
    defineField({ name: "cv", title: "CV / Resume", type: "file" }),
  ],
});
