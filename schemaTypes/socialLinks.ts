// Reusable object type — embed inside other schemas
export const socialLinks = {
  name: 'socialLinks',
  title: 'Social Links',
  type: 'object',
  fields: [
    {
      name: 'website',
      title: 'Website',
      type: 'url',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule: any) => Rule.required().email(),
    },
    {
      name: 'bandcamp',
      title: 'Bandcamp',
      type: 'url',
    },
    {
      name: 'videos',
      title: 'Videos',
      type: 'url',
    },
  ],
}
