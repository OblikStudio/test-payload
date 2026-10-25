import type { CollectionConfig } from 'payload'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'slug',
    livePreview: {
      url: ({ data, req }) => {
        const origin = req.headers.get('origin') ?? new URL(req.url ?? 'http://localhost:3000').origin
        return `${origin}/${data.slug ?? ''}`
      },
    },
  },
  fields: [
    {
      name: 'slug',
      type: 'text',
      required: true,
    },
    {
      name: 'text',
      type: 'text',
      required: true,
    },
  ],
}
