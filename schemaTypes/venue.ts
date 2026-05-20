export const venue = {
  name: 'venue',
  title: 'Venue',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string', // swap for 'geopoint' if you want map coordinates
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      // Subset of socialLinks — only website + email
      name: 'links',
      title: 'Links',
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
      ],
    },
  ],
}
