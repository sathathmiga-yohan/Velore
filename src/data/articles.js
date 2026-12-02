const images = `${import.meta.env.BASE_URL}images/`

const entries = [
  {
    id: 'mechanical-timekeeping',
    related: ['watch-dial', 'watch-care'],
    slug: 'the-art-of-mechanical-timekeeping',
    title: 'The Art of Mechanical Timekeeping',
    category: 'Craftsmanship',
    cover: 'brand/story-movement.webp',
    alt: 'Polished steel bridges and brass gears in a mechanical watch movement',
    introduction: 'A mechanical watch makes an invisible thing tangible. Look closely and the passing seconds become a conversation between stored energy, turning wheels and a steady pulse.',
    sections: [
      {
        heading: 'From winding to motion',
        paragraphs: [
          'Winding a mechanical watch stores energy in a coiled mainspring. As the spring unwinds, a gear train passes that energy through the movement. Left to itself, the spring would give up its energy too quickly. The escapement meters it out in small steps, working with the oscillating balance to give the mechanism its rhythm.',
          'Seen through a display back, these parts have different jobs and different tempos. Some wheels turn slowly enough to seem still, while the balance moves back and forth so quickly that your eye has to settle before it picks out the motion.',
        ],
      },
      {
        heading: 'A closer look',
        paragraphs: [
          'The pleasure of looking at a movement is in noticing how its parts relate. Follow a wheel to where its teeth meet the next one. Look at the bridges that hold the wheels in place and the screws that fix those bridges to the plate. Finish and texture can make the construction easier to read.',
          'The next time you look at a mechanical watch, start with one moving part instead of trying to take in the whole mechanism. The watch becomes more interesting when you can see where the motion goes.',
        ],
      },
    ],
  },
  {
    id: 'signature-timepiece',
    related: ['leather-straps', 'elegance-beyond-trends'],
    slug: 'choosing-your-signature-timepiece',
    title: 'Choosing Your Signature Timepiece',
    category: 'Style',
    cover: 'brand/story-stone.webp',
    alt: 'Rose-gold dress watch on a dark basalt slab',
    introduction: 'The watch you wear most often is usually the one that fits your life. Start with the way you dress, move and read the time.',
    sections: [
      {
        heading: 'Try it at wrist distance',
        paragraphs: [
          'A watch looks different on the wrist than it does in a close-up photograph. Pay attention to where the lugs end, how the strap bends and whether the case sits comfortably as you move. Slip a shirt cuff over it if that is how you dress most days. Take a glance at the dial without turning it toward a light.',
          'Then consider whether you enjoy the details at that scale. A richly textured dial may look quiet at arm’s length. The same can be true of a polished bezel that seemed conspicuous in a photograph.',
        ],
      },
      {
        heading: 'Choose for the ordinary days',
        paragraphs: [
          'Think of three outfits you wear in a typical week. A watch that works with two of them is already doing useful work. If what you want is a watch for a particular occasion, make that occasion part of how you choose instead of asking the watch to suit every day.',
          'Leave room for an instinctive preference. Fit and legibility help narrow the field, but a particular shade of blue or the shape of a hand may be what makes the choice feel like yours.',
        ],
      },
    ],
  },
  {
    id: 'watch-dial',
    related: ['mechanical-timekeeping', 'elegance-beyond-trends'],
    slug: 'understanding-the-beauty-of-a-watch-dial',
    title: 'Understanding the Beauty of a Watch Dial',
    category: 'Design',
    cover: 'journal/journal-dial.webp',
    alt: 'Macro view of a brushed green watch dial with polished hour markers',
    introduction: 'A dial must give the eye the time in an instant. Everything you notice on the second glance belongs to the design as well.',
    sections: [
      {
        heading: 'Read the order of things',
        paragraphs: [
          'Start with the hands. A well-judged pair makes the hour and minute easy to tell apart. Next look at the hour markers and minute track. The shapes, widths and spacing determine how quickly your eye finds its place, especially when colour is doing very little of the work.',
          'Empty space gives those elements room. A dial can carry several displays and still feel clear if there is a deliberate relationship between the centre and the edge. A dial with very little on it can feel unsettled if the scale and spacing are off.',
        ],
      },
      {
        heading: 'Watch what the light does',
        paragraphs: [
          'Turn a finished dial slowly under a window. A radial brushing draws the light in a different direction from a matte surface. Applied markers can catch the light above a darker field, while printed markers offer a flatter, more even impression.',
          'There is no single finish that suits every watch. The useful question is whether the finish supports the character of the dial and whether the time remains clear when the light changes.',
        ],
      },
    ],
  },
  {
    id: 'leather-straps',
    related: ['signature-timepiece', 'watch-care'],
    slug: 'the-timeless-appeal-of-leather-straps',
    title: 'The Timeless Appeal of Leather Straps',
    category: 'Materials',
    cover: 'journal/journal-leather.webp',
    alt: 'Espresso and tan leather watch straps showing their stitching and grain',
    introduction: 'The strap is the part of a watch you feel most often. Leather brings warmth, grain and an easy way to change the character of a familiar piece.',
    sections: [
      {
        heading: 'Small details, different character',
        paragraphs: [
          'A smooth dark strap leaves most of the attention on the case and dial. A grained brown strap draws the eye outward and can make the same watch feel less formal. Stitching makes a difference too. Thread close to the colour of the leather recedes, while contrast stitching emphasises the edges.',
          'Try looking at the strap and case together rather than selecting the leather on its own. The texture that looks beautiful in isolation may compete with an elaborate dial. A plain strap gives a coloured or patterned dial room to lead.',
        ],
      },
      {
        heading: 'Choose for wear',
        paragraphs: [
          'Comfort depends on the thickness, shape and feel of the strap as much as colour. A strap should follow the wrist without having to be drawn tight. If you are replacing one, check the fitting width and how the strap attaches to the case before choosing.',
          'Inspect the underside and the areas close to the buckle from time to time. When the leather or stitching is worn enough to affect how securely the watch sits, replacing the strap lets you keep wearing a familiar watch in a form that still feels right.',
        ],
      },
    ],
  },
  {
    id: 'watch-care',
    related: ['leather-straps', 'mechanical-timekeeping'],
    slug: 'caring-for-your-timepiece',
    title: 'Caring for Your Timepiece',
    category: 'Care',
    cover: 'journal/journal-care.webp',
    alt: 'Silver dress watch on a soft dark cloth beside a small brush',
    introduction: 'Good watch care starts with simple habits and the instructions for the watch you actually own.',
    sections: [
      {
        heading: 'Make care part of the day',
        paragraphs: [
          'When you take the watch off, look for moisture, dust or marks from the day. A soft, dry cloth is a sensible starting point. Blot moisture from a leather strap gently and let it air out away from direct heat. Avoid using a household cleaner on a watch or strap without checking the manufacturer’s guidance.',
          'Give the watch a regular place to rest. A soft surface or separate compartment makes it easier to put down and pick up without setting it next to keys or other hard objects.',
        ],
      },
      {
        heading: 'Know when to stop',
        paragraphs: [
          'Water resistance varies by watch, and the strap may have different limits from the case. Check the manual before getting either wet. If you are uncertain what the watch can tolerate, keep it dry until you can confirm the instructions.',
          'A change in how the crown feels, persistent fog under the crystal or a new change in timekeeping is worth asking a qualified watch specialist about. The manufacturer’s instructions are the best place to check for service guidance specific to your model.',
        ],
      },
    ],
    source: { title: 'Seiko Watch Corporation’s general watch care guidance', url: 'https://www.seikowatches.com/se-en/customerservice/faq/care-maintenance-3' },
  },
  {
    id: 'elegance-beyond-trends',
    related: ['signature-timepiece', 'watch-dial'],
    slug: 'elegance-beyond-trends',
    title: 'Elegance Beyond Trends',
    category: 'Perspective',
    cover: 'journal/journal-elegance.webp',
    alt: 'Slim rose-gold watch beside the cuff of a dark tailored jacket',
    introduction: 'An elegant watch can be quiet or expressive. What makes it worth returning to is the way its details belong together.',
    sections: [
      {
        heading: 'Start with proportion',
        paragraphs: [
          'Look at the width of the bezel alongside the size of the dial. Notice whether the hands seem too heavy or too slight for the markers, and where the case gives way to the strap. These relationships still matter when the colour or finish falls in and out of fashion.',
          'Restraint can make a single detail more expressive. An unusual numeral, a warm seconds hand or a deep dial colour can give a watch character when the surrounding decisions are calm.',
        ],
      },
      {
        heading: 'Make room for your own taste',
        paragraphs: [
          'A watch can feel elegant with a jacket, a plain linen shirt or a worn sweater. Think of it in relation to the clothes and objects you actually use. If it feels at home on your wrist, it has already met a more personal standard than any trend can offer.',
          'The pieces that stay in rotation often reveal why slowly. A dial reads clearly in poor light. A strap feels familiar. The case catches the same afternoon light in a way you still enjoy noticing.',
        ],
      },
    ],
  },
]

export const articles = entries.map(entry => {
  const words = [entry.introduction, ...entry.sections.flatMap(({ heading, paragraphs }) => [heading, ...paragraphs])]
    .join(' ').trim().split(/\s+/).length
  return { ...entry, cover: images + entry.cover, minutes: Math.max(1, Math.ceil(words / 200)) }
})
