import { collections } from './collections.js'

const watchPath = `${import.meta.env.BASE_URL}images/watches/`

function featuredProduct(categoryId, name) {
  const { material, image, alt } = collections.find(({ id }) => id === categoryId)
  return { id: `${categoryId}-featured`, categoryId, name, material, image, alt }
}

function studioProduct(categoryId, { variant, description, priceUsd, dial, caseFinish, strap, bracelet, bezel, display }) {
  const category = collections.find(({ id }) => id === categoryId)
  const slug = `${categoryId}-${variant.toLowerCase()}`
  const band = bracelet ?? strap
  const bandType = bracelet ? 'Bracelet' : 'Strap'
  return {
    id: slug,
    slug,
    categoryId,
    name: `${category.name} ${variant}`,
    material: `${caseFinish} · ${dial} dial`,
    image: `${watchPath}${categoryId}/${slug}.webp`,
    alt: `Watch with a ${dial.toLowerCase()} dial, ${caseFinish.toLowerCase()}, and ${band.toLowerCase()} ${bandType.toLowerCase()}`,
    studioImage: true,
    description,
    demo: {
      priceUsd,
      specifications: {
        Dial: dial,
        Case: caseFinish,
        [bandType]: band,
        ...(bezel ? { Bezel: bezel } : {}),
        ...(display ? { Display: display } : {}),
      },
    },
  }
}

function heritageProduct(details) {
  return studioProduct('heritage', details)
}

export const products = [
  {
    ...featuredProduct('heritage', 'Heritage Chronograph'),
    slug: 'heritage-chronograph',
    description: 'A black chronograph dial framed in rose gold, paired with dark leather.',
    demo: {
      priceUsd: 1450,
      specifications: { Dial: 'Black chronograph', Case: 'Rose gold', Strap: 'Dark leather' },
    },
  },
  heritageProduct({
    variant: 'Royale',
    description: 'A champagne dial and warm gold case, paired with brown leather.',
    priceUsd: 1320,
    dial: 'Champagne',
    caseFinish: 'Gold case',
    strap: 'Brown leather',
  }),
  heritageProduct({
    variant: 'Emerald',
    description: 'An emerald green dial set against warm bronze and brown leather.',
    priceUsd: 1290,
    dial: 'Emerald green',
    caseFinish: 'Bronze case',
    strap: 'Brown leather',
  }),
  heritageProduct({
    variant: 'Azure',
    description: 'A midnight blue dial framed in silver and finished with brown leather.',
    priceUsd: 1190,
    dial: 'Midnight blue',
    caseFinish: 'Silver case',
    strap: 'Brown leather',
  }),
  heritageProduct({
    variant: 'Roman',
    description: 'An ivory dial with Roman numerals, framed in gold on brown leather.',
    priceUsd: 1360,
    dial: 'Ivory Roman numeral',
    caseFinish: 'Gold case',
    strap: 'Brown leather',
  }),
  heritageProduct({
    variant: 'Noir',
    description: 'A black dial and black leather strap with a polished gold case.',
    priceUsd: 1340,
    dial: 'Black',
    caseFinish: 'Gold case',
    strap: 'Black leather',
  }),
  {
    ...featuredProduct('classic', 'Classic Dress Watch'),
    slug: 'classic-dress-watch',
    description: 'An ivory dress dial framed in polished silver and paired with dark leather.',
    demo: {
      priceUsd: 1100,
      specifications: { Dial: 'Ivory dress dial', Case: 'Polished silver', Strap: 'Dark leather' },
    },
  },
  studioProduct('classic', {
    variant: 'Argent',
    description: 'A crisp white dial framed in polished silver on a stainless steel bracelet.',
    priceUsd: 1240,
    dial: 'White',
    caseFinish: 'Polished silver case',
    bracelet: 'Stainless steel',
  }),
  studioProduct('classic', {
    variant: 'Onyx',
    description: 'A minimalist black dial in a slim silver case, paired with black leather.',
    priceUsd: 1090,
    dial: 'Minimalist black',
    caseFinish: 'Slim silver case',
    strap: 'Black leather',
  }),
  studioProduct('classic', {
    variant: 'Rose',
    description: 'An ivory dial and rose gold case with a fine rose gold mesh bracelet.',
    priceUsd: 1360,
    dial: 'Ivory',
    caseFinish: 'Rose gold case',
    bracelet: 'Rose gold mesh',
  }),
  studioProduct('classic', {
    variant: 'Horizon',
    description: 'A midnight blue dial set in polished steel with a matching steel bracelet.',
    priceUsd: 1290,
    dial: 'Midnight blue',
    caseFinish: 'Polished steel case',
    bracelet: 'Steel link',
  }),
  studioProduct('classic', {
    variant: 'Aurelia',
    description: 'A champagne dial in a slim gold case, softened by a tan leather strap.',
    priceUsd: 1190,
    dial: 'Champagne',
    caseFinish: 'Slim gold case',
    strap: 'Tan leather',
  }),
  {
    ...featuredProduct('sport', 'Sport Watch'),
    slug: 'sport-watch',
    description: 'A graphite instrument dial in a black titanium case with a black rubber strap.',
    demo: {
      priceUsd: 1180,
      specifications: { Dial: 'Graphite instrument dial', Case: 'Black titanium', Strap: 'Black rubber' },
    },
  },
  studioProduct('sport', {
    variant: 'Velocity',
    description: 'A black chronograph with red accents, set in dark metal on black rubber.',
    priceUsd: 1490,
    dial: 'Black chronograph',
    caseFinish: 'Dark metallic case',
    strap: 'Black rubber',
  }),
  studioProduct('sport', {
    variant: 'Oceanic',
    description: 'A deep ocean blue dial with a rotating-style timing bezel and a steel bracelet.',
    priceUsd: 1370,
    dial: 'Deep ocean blue',
    caseFinish: 'Steel case',
    bracelet: 'Stainless steel',
    bezel: 'Rotating-style timing bezel',
  }),
  studioProduct('sport', {
    variant: 'Carbon',
    description: 'A carbon-fibre-inspired dial and matte black case on textured black rubber.',
    priceUsd: 1320,
    dial: 'Carbon-fibre-inspired',
    caseFinish: 'Matte black case',
    strap: 'Textured black rubber',
  }),
  studioProduct('sport', {
    variant: 'Terrain',
    description: 'An olive green dial in a brushed titanium-style case with a rugged dark textile strap.',
    priceUsd: 1260,
    dial: 'Olive green',
    caseFinish: 'Brushed titanium-style case',
    strap: 'Dark woven textile',
  }),
  studioProduct('sport', {
    variant: 'Apex',
    description: 'A silver-white chronograph with contrasting subdials, polished steel and a stainless steel bracelet.',
    priceUsd: 1540,
    dial: 'Silver-white chronograph',
    caseFinish: 'Polished steel case',
    bracelet: 'Stainless steel',
  }),
  {
    ...featuredProduct('limited', 'Limited Dress Watch'),
    slug: 'limited-dress-watch',
    description: 'A tonal dress dial in a champagne gold case, paired with brown leather.',
    demo: {
      priceUsd: 1680,
      specifications: { Dial: 'Tonal dress dial', Case: 'Champagne gold', Strap: 'Brown leather' },
    },
  },
  studioProduct('limited', {
    variant: 'Monarch',
    description: 'A rose gold case frames an open-work skeleton dial on textured black leather.',
    priceUsd: 2250,
    dial: 'Open-work skeleton',
    caseFinish: 'Rose gold case',
    strap: 'Textured black leather',
  }),
  studioProduct('limited', {
    variant: 'Obsidian',
    description: 'A black skeleton dial with restrained gold accents in a matte black case on black leather.',
    priceUsd: 2180,
    dial: 'Black skeleton',
    caseFinish: 'Matte black case',
    strap: 'Black leather',
  }),
  studioProduct('limited', {
    variant: 'Celestial',
    description: 'A midnight blue dial with a moonphase-inspired display, framed in warm gold on navy leather.',
    priceUsd: 2340,
    dial: 'Midnight blue',
    caseFinish: 'Warm gold case',
    strap: 'Navy leather',
    display: 'Moonphase-inspired display',
  }),
  studioProduct('limited', {
    variant: 'Imperial',
    description: 'A textured emerald green dial in polished gold, paired with dark brown leather.',
    priceUsd: 1980,
    dial: 'Textured emerald green',
    caseFinish: 'Polished gold case',
    strap: 'Dark brown leather',
  }),
  studioProduct('limited', {
    variant: 'Eternity',
    description: 'A refined silver case frames intricate open-work details on grained black leather.',
    priceUsd: 2390,
    dial: 'Open-work mechanical',
    caseFinish: 'Polished silver case',
    strap: 'Grained black leather',
  }),
]
