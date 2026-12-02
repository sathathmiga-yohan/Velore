const watchPath = `${import.meta.env.BASE_URL}images/watches/`

export const collections = [
  {
    id: 'heritage',
    name: 'Heritage',
    description: 'Inspired by timeless tradition.',
    tone: 'bronze',
    material: 'Rose gold · Black dial',
    alt: 'Rose-gold chronograph with a black dial and dark leather strap',
    features: ['Precision craftsmanship', 'Designed to endure'],
    accent: '#d5a779',
  },
  {
    id: 'classic',
    name: 'Classic',
    description: 'Elegance in its purest form.',
    tone: 'silver',
    material: 'Polished silver · Ivory dial',
    alt: 'Silver dress watch with an ivory dial and dark leather strap',
    features: ['Polished silver case', 'Ivory dress dial'],
    accent: '#a8c3d8',
  },
  {
    id: 'sport',
    name: 'Sport',
    description: 'Precision without compromise.',
    tone: 'graphite',
    material: 'Black titanium · Graphite dial',
    alt: 'Black titanium sport watch with a graphite dial and rubber strap',
    features: ['Black titanium case', 'Graphite instrument dial'],
    accent: '#8ca9ae',
  },
  {
    id: 'limited',
    name: 'Limited',
    description: 'Beyond the extraordinary.',
    tone: 'obsidian',
    material: 'Champagne gold · Tonal dial',
    alt: 'Champagne-gold watch with a tonal dial and brown leather strap',
    features: ['Champagne gold case', 'Tonal dress dial'],
    accent: '#e2c087',
  },
].map((collection) => ({
  ...collection,
  image: `${watchPath}${collection.id}.webp`,
  thumbnail: `${watchPath}${collection.id}-thumb.webp`,
}))
