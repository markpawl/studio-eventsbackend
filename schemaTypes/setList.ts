// Reusable object type — embedded inside performanceEvent
export const setList = {
  name: 'setList',
  title: 'Set List',
  type: 'object',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'time',
      title: 'Time',
      type: 'string', // e.g. "9:30 PM" — use datetime if you want a full timestamp
    },
    {
      name: 'songs',
      title: 'Songs',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'song' }],
        },
      ],
    },
  ],
}
