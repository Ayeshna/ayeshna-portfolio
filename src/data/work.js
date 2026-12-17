/* Every project on the site, in index order.
   Plain data with no imports: the React pages and scripts/pages.mjs both read it.
   Facts here must match the CV. Image names map to /public/assets/work/<slug>/<name>.webp */

export const FILTERS = ['All', 'Brand', 'Packaging', 'UI', 'Motion and 3D', 'Campaign', 'Game UI']

const CLOUD = 'https://res.cloudinary.com/dw6xbrcbk/video/upload/'

export const films = {
  'ivg-homepage': {
    id: 'ivg-_homepage_n2kcfd',
    at: 1,
    title: 'IVG homepage',
    note: 'A walk through the live design, top to bottom.',
    sound: false,
  },
  'ivg-bespoke': {
    id: 'ivg-bespoke_fbgcx0',
    at: 22,
    title: 'IVG x Bespoke cinema film',
    note: 'The film made for the big screen. Best with sound.',
    sound: true,
  },
  viosimos: {
    id: 'Viosimos_fk5quz',
    at: 4,
    title: 'Viosimos website',
    note: 'The packaging site in motion.',
    sound: false,
  },
}

export const filmSrc = (f, w) => `${CLOUD}q_auto,w_${w}/${f.id}.mp4`
export const filmPoster = (f, w) => `${CLOUD}so_${f.at},w_${w},q_auto/${f.id}.jpg`

export const work = [
  {
    slug: 'nanis-chutney',
    title: "Nani's Chutney",
    tags: ['Brand', 'Packaging'],
    outcome: 'Sales up 25% in 3 months. Stocked at D-⁠Mart in Mumbai and Pune.',
    card: { img: 'sign', alt: "Nani's Chutney Co. round orange seal on a glass sign" },
    key: { img: 'pouches', alt: "Three Nani's Chutney pouches in orange and green on a yellow and teal set" },
    details: {
      Type: 'Naming, brand identity and packaging',
      Role: 'Freelance brand and product designer',
      Date: '2020 to 2021',
      Tools: 'Illustrator, Photoshop, InDesign',
    },
    background:
      "Nani's Chutney is an Indian food brand built on family recipes. I joined before it had a name, and took it from naming to a full set of packs.",
    problem:
      'A small heritage brand was walking into a crowded supermarket aisle. It had to stand next to established names without losing the home made, family recipe story that made it worth buying.',
    process: [
      {
        title: 'One seal that says kitchen',
        text: 'I named the brand and drew a round seal with the jar, the chilli and the ingredients inside it. It works in a single colour, so it can sit on a pouch, a glass sign or a business card.',
        images: [{ img: 'sign', alt: 'The round seal in orange and white on a glass sign' }],
      },
      {
        title: 'Two products, three variants, one family',
        text: 'The range is 6 packs: 2 products with 3 variants each. The seal holds the same corner on every pack. Colour and food photography change, so a shopper can find the right one at arm’s length.',
        images: [{ img: 'pouches-close', alt: 'Close view of the pouches, seal in the same corner on each' }],
      },
      {
        title: 'Rules the brand can keep using',
        text: 'The brand manual sets out clear space, colour, logo versions and type, so everything made after launch still looks like the same company.',
        images: [
          { img: 'manual', alt: 'Open brand manual showing clear space and logo versions' },
          { img: 'guidelines', alt: 'Six pages from the brand guidelines' },
        ],
      },
      {
        title: 'Beyond the shelf',
        text: 'The ingredient pattern carries the brand onto stationery, social posts and a launch billboard.',
        images: [
          { img: 'stationery', alt: 'Letterhead, envelope and cards with the ingredient pattern' },
          { img: 'billboard', alt: 'Launch billboard at night with a person walking past' },
          { img: 'social', alt: 'Social posts shown on two phones' },
        ],
      },
    ],
    result: {
      numbers: [
        ['25%', 'more sales in the first 3 months'],
        ['6', 'packs designed as one range'],
        ['2', 'cities on shelf at D-⁠Mart, Mumbai and Pune'],
      ],
      text: 'The packs reached supermarket shelves at D-⁠Mart in Mumbai and Pune.',
    },
  },
  {
    slug: 'merch-collective',
    title: 'IVG Merch Collective',
    tags: ['Packaging', 'Brand'],
    outcome: 'Concept to print ready packs, with turnaround cut from days to hours.',
    card: { img: 'powerbank-range', alt: 'Four power banks in green, white, black and pink in front of their boxes' },
    key: { img: 'powerbank-range', alt: 'Four power banks in green, white, black and pink in front of their boxes' },
    details: {
      Type: 'Packaging and merchandise',
      Role: 'Senior Visual Designer (Brand and UI), IVG',
      Date: 'From 2024',
      Tools: 'Illustrator, Photoshop, Firefly, Midjourney, Claude Code',
    },
    background:
      'The Merch Collective takes the IVG brand off the shop counter and into things people use every day: bottles, power banks, clothing and event pieces.',
    problem:
      'Branded merchandise is easy to ignore. Each piece had to feel like a product someone would choose, and the whole set had to read as one collection across very different materials.',
    process: [
      {
        title: 'Colour leads, the mark stays quiet',
        text: 'Each power bank gets a box in its own colour. The logo is tone on tone on the product and stands out on the box, so the range looks like a set even when the pieces are split up.',
        images: [
          { img: 'powerbank-boxes', alt: 'Green power bank boxes, front and side' },
          { img: 'powerbank-green', alt: 'Close view of the green power bank and its cable' },
          { img: 'powerbank-connector', alt: 'Black power bank with both connectors raised' },
        ],
      },
      {
        title: 'From flat artwork to a folded box',
        text: 'I took the packs through to print ready artwork: panels, folds, precautions, product information and codes, all placed on the dieline.',
        images: [
          { img: 'bottle-dieline', alt: 'Flat dieline for the water bottle box in blue and white' },
          { img: 'powerbank-dieline', alt: 'Flat dieline for the 10000mAh power bank box in red and white' },
          { img: 'powerbank-10000', alt: 'Finished red and white power bank box with the products beside it' },
        ],
      },
      {
        title: 'Faster concepts, human choices',
        text: 'I built an AI pipeline with Firefly, Midjourney and Claude Code for early concepts. It cut the time from concept to asset from days to hours. The art direction and the final calls stayed with me.',
        images: [
          { img: 'bottle', alt: 'Clear IVG water bottle on dark rock with water droplets' },
          { img: 'powerbank-black', alt: 'Two black power banks on a dark surface' },
        ],
      },
      {
        title: 'The same brand on cloth and at events',
        text: 'The collection continues on a cap, a T-shirt, an event wristband and a bar mat.',
        images: [
          { img: 'tshirt', alt: 'Black T-shirt with red and white back print' },
          { img: 'cap', alt: 'Black cap with a raised black logo' },
          { img: 'wristband', alt: 'Event wristband with a red and white geometric pattern' },
          { img: 'bar-mat', alt: 'Black rubber bar mat with a dotted world map' },
        ],
      },
    ],
    result: {
      numbers: [['Days to hours', 'from concept to finished asset']],
      text: 'Bottles, sample boxes and power bank packaging, taken from first concept to print ready artwork.',
    },
  },
  {
    slug: 'ivg-homepage',
    title: 'IVG Homepage',
    tags: ['UI', 'Motion and 3D'],
    outcome: 'Conversion up 38%, bounce rate down 63%, time on page up 70%.',
    card: { img: 'first-screen', alt: 'IVG homepage with a product hero and a row of colour coded product families', pos: 'top' },
    key: { img: 'first-screen', alt: 'IVG homepage with a product hero and a row of colour coded product families', pos: 'top' },
    details: {
      Type: 'E-commerce UI',
      Role: 'Senior Visual Designer (Brand and UI), IVG',
      Date: 'From 2024',
      Tools: 'Figma, Photoshop, Illustrator',
      Live: { label: 'ivapegreat.com', href: 'https://ivapegreat.com/' },
    },
    film: 'ivg-homepage',
    background: 'ivapegreat.com is the online store for IVG. I designed and shipped its homepage.',
    problem:
      'The old homepage worked like a flat list of categories. It was heavy on product images and light on story, and it did not guide people from a first look to a purchase.',
    process: [
      {
        title: 'Wireframe first',
        text: 'I settled the order of the page in grey before any colour went in: one clear message at the top, then the ways into the range. Each pair shows the wireframe and the final design.',
        pair: true,
        images: [
          { img: 'hero-wireframe', alt: 'Grey wireframe of the header and hero', cap: 'Wireframe' },
          { img: 'hero', alt: 'Final header and hero with three devices on blue', cap: 'Final' },
        ],
      },
      {
        title: 'A colour for every family',
        text: 'Each product family gets its own colour, name and one fact that matters, so people can compare without opening six pages.',
        pair: true,
        images: [
          { img: 'categories-wireframe', alt: 'Grey wireframe of six category cards', cap: 'Wireframe' },
          { img: 'categories', alt: 'Final category cards, each in its own colour', cap: 'Final' },
        ],
      },
      {
        title: 'Product cards that get to the point',
        text: 'Name, pack, price, button. The same order on every card, so the eye learns it once.',
        pair: true,
        images: [
          { img: 'products-wireframe', alt: 'Grey wireframe of the product row', cap: 'Wireframe' },
          { img: 'products', alt: 'Final product cards with price and a red button', cap: 'Final' },
        ],
      },
      {
        title: 'What came next',
        text: 'I am now leading the UI overhaul of IVG’s websites as they move from Shopify to BigCommerce. It runs on a Figma design system of 8+ page templates and 60+ responsive components, built to WCAG guidelines.',
        images: [{ img: 'journal', alt: 'The article cards from the homepage' }],
      },
    ],
    result: {
      numbers: [
        ['38%', 'higher conversion'],
        ['63%', 'lower bounce rate'],
        ['70%', 'more time on page'],
      ],
      text: 'The homepage is live, and its patterns feed the wider website overhaul.',
    },
  },
  {
    slug: 'ivg-bespoke',
    title: 'IVG x Bespoke',
    tags: ['Campaign', 'Motion and 3D'],
    outcome: 'One campaign across 8 UK cities, now the template for premium launches.',
    card: { img: 'lightbox', alt: 'Lit display with a row of devices on a rainbow sweep' },
    key: { img: 'bus', alt: 'Red London bus with an IVG side panel' },
    details: {
      Type: 'Cinema and outdoor campaign',
      Role: 'Art direction. Senior Visual Designer (Brand and UI), IVG',
      Date: 'From 2024',
      Tools: 'Cinema 4D, After Effects, Premiere Pro, Photoshop, Illustrator',
    },
    film: 'ivg-bespoke',
    background:
      'IVG x Bespoke ran across 8 UK cities, at Odeon and Vue cinemas and out on the street. I art directed the campaign and coordinated assets, production and installation.',
    problem:
      'The brand needed to move past standard product shots and feel premium on a cinema screen. The same idea then had to hold up on a moving bus and a car door.',
    process: [
      {
        title: 'Start with the biggest screen',
        text: 'The look is made for the cinema: a dark stage, strong light and the product as the hero.',
        images: [{ img: 'screen', alt: 'Cinema foyer screen showing three IVG devices' }],
      },
      {
        title: 'Then make it move',
        text: 'Transport livery and vehicle wraps need a message you can read in seconds. Fewer words, a larger logo, flat colour that follows the shape of the vehicle.',
        images: [
          { img: 'car', alt: 'White car wrapped in red and black IVG graphics' },
          { img: 'shopfront', alt: 'Shopfront windows covered in IVG graphics' },
        ],
      },
      {
        title: 'Carry it into shops and shows',
        text: 'The same language went on to lit displays, poster sets and trade show stands.',
        images: [
          { img: 'lightbox', alt: 'Lit display with a row of devices on a rainbow sweep' },
          { img: 'stand', alt: 'Exhibition stand design with large product graphics' },
          { img: 'posters', alt: 'Wall of ten posters' },
          { img: 'expo-poland', alt: 'Bus shelter poster for a trade show in Poland' },
        ],
      },
    ],
    result: {
      numbers: [
        ['8', 'UK cities'],
        ['2', 'cinema chains, Odeon and Vue'],
      ],
      text: 'The system became the reusable template for later premium launches.',
    },
  },
  {
    slug: 'br01-customs',
    title: 'BR01 Customs',
    tags: ['Brand', 'Campaign'],
    outcome: 'A number plate turned into a full identity, from logo manual to merch.',
    card: { img: 'posters', alt: 'Three car posters with Japanese type on a glass building at night', pos: '50% 34%' },
    key: { img: 'posters', alt: 'Three car posters with Japanese type on a glass building at night', pos: '50% 34%' },
    details: {
      Type: 'Brand identity',
      Role: 'Freelance brand and product designer',
      Date: '2020 to 2021',
      Tools: 'Illustrator, Photoshop, InDesign',
    },
    background:
      'BR01 Customs is a car customisation company in Bihar, India. BR01 is also how local number plates start, and the name doubles as “bro”.',
    problem:
      'The workshop needed an identity with a sense of place that could still sit next to international car culture, and work on everything from a letterhead to a hoodie.',
    process: [
      {
        title: 'The plate is the logo',
        text: 'The mark borrows the shape of a number plate. Above the name sits a skyline of Bihar’s landmarks. The stripes carry the colours across every layout.',
        images: [
          { img: 'logo', alt: 'BR01 Customs logo on red, black and blue stripes' },
          { img: 'logo-design', alt: 'Logo manual page explaining the skyline and number plate' },
        ],
      },
      {
        title: 'A manual the workshop can follow',
        text: 'Seven pages cover the story, logo construction, clear space, type and colour.',
        images: [
          { img: 'colour', alt: 'Logo manual page with primary and secondary colours' },
          { img: 'stationery', alt: 'Letterhead, envelopes and cards' },
        ],
      },
      {
        title: 'Posters with some noise',
        text: 'The campaign posters drop the polite corporate tone and go straight to car culture. I also made the paid social ads.',
        images: [
          { img: 'posters-close', alt: 'Close view of the three car posters' },
          { img: 'magazine', alt: 'Magazine spread advert' },
          { img: 'roller', alt: 'Roller banner on a city street' },
        ],
      },
      {
        title: 'Merch people would wear',
        text: 'Large type down the back, small plate on the cap.',
        images: [
          { img: 'hoodie', alt: 'Blue hoodie with BR01 Customs running down the back' },
          { img: 'cap', alt: 'White cap with the number plate logo' },
        ],
      },
    ],
    result: {
      numbers: [],
      text: 'A complete identity: logo and manual, stationery, posters, print and paid social ads, banners and a merch line, all from one idea.',
    },
  },
  {
    slug: 'jmojo',
    title: 'JMOJO',
    tags: ['Campaign', 'Brand', 'UI'],
    outcome: 'Seasonal campaigns across web, email, social and outdoor for a denim label.',
    card: { img: 'billboards', alt: 'Three fashion billboards under autumn trees' },
    key: { img: 'billboards', alt: 'Three fashion billboards under autumn trees' },
    details: {
      Type: 'Fashion campaigns and web',
      Role: 'Lead Designer (Web and Brand), Red Ox Fashion',
      Date: '2023 to 2024',
      Tools: 'Photoshop, Illustrator, InDesign, Figma',
    },
    background:
      'JMOJO is one of two fashion brands at Red Ox Fashion in Manchester, where I was Lead Designer. I developed its visual identity and owned the seasonal campaigns from start to finish.',
    problem:
      'Each season needed its own mood across web, email, social, print and outdoor, while still looking like JMOJO and not like its sister brand, Herman & Co.',
    process: [
      {
        title: 'One picture idea per season',
        text: 'Every campaign starts from a single image and a short line, strong enough to hold a billboard on its own.',
        images: [
          { img: 'layers', alt: 'Layers for days billboard on a brick wall' },
          { img: 'kiosk', alt: 'Street poster of a model framed by rings' },
          { img: 'signage', alt: 'Switch it up poster with two walking figures' },
        ],
      },
      {
        title: 'Built for the store and the inbox',
        text: 'Banners, launch countdowns and weekly emails were laid out for mobile first.',
        images: [
          { img: 'banners', alt: 'Switch it up web and mobile banners' },
          { img: 'email', alt: 'Four email layouts on yellow' },
        ],
      },
      {
        title: 'Social and print',
        text: 'Black Friday stories, offer posts and folded leaflets used the same type and crop rules.',
        images: [
          { img: 'stories', alt: 'Black Friday stories on a phone and cards' },
          { img: 'social', alt: 'Grid of offer posts' },
        ],
      },
    ],
    result: {
      numbers: [
        ['12%', 'higher conversion across the two Red Ox Shopify redesigns'],
        ['15%', 'higher click through on launch emails'],
      ],
      text: 'The results cover the Red Ox stores as a whole, which I redesigned with the development team on a shared Figma design system.',
    },
  },
  {
    slug: 'viosimos',
    title: 'Viosimos United',
    tags: ['UI', 'Brand', 'Motion and 3D'],
    outcome: 'Conversion up 12%, social engagement up 22%, brand recognition up 14%.',
    card: { img: 'screens', alt: 'Five Viosimos web pages floating around a monitor' },
    key: { img: 'screens', alt: 'Five Viosimos web pages floating around a monitor' },
    details: {
      Type: 'Website, marketplace and brand',
      Role: 'UI/UX and Visual Designer',
      Date: '2021 to 2023',
      Tools: 'Figma, FigJam, Illustrator, Photoshop',
    },
    film: 'viosimos',
    background:
      'Viosimos United makes sustainable paper packaging in India and was opening up to coffee shops and takeaways in Edinburgh.',
    problem:
      'The marketplace, the CRM and the marketing site did not look like one company, and small cafe owners needed a quick way to find the right cup, bag or box.',
    process: [
      {
        title: 'Listen to cafe owners',
        text: 'I ran interviews and a survey with local coffee shop owners, then mapped the journey from first search to repeat order.',
        images: [{ img: 'journey', alt: 'Journey map from first search to repeat order' }],
      },
      {
        title: 'Sort the range',
        text: 'Card sorting shaped how the products are grouped. The site structure and the order flow came out of that.',
        images: [
          { img: 'structure', alt: 'Site structure diagram' },
          { img: 'flow', alt: 'Order flow diagram' },
        ],
      },
      {
        title: 'From grey boxes to kraft paper',
        text: 'I worked from wireframes to finished pages and tested the site with users. The final pages take their colour from the product itself: kraft brown, black ink and clean white.',
        images: [
          { img: 'hifi', alt: 'Grey high fidelity wireframes' },
          { img: 'desktop', alt: 'Final page with two kraft paper cups on a desktop screen' },
        ],
      },
    ],
    result: {
      numbers: [
        ['12%', 'higher conversion'],
        ['22%', 'more social engagement'],
        ['14%', 'higher brand recognition, internal survey'],
      ],
      text: 'The identity, logo and style guide became the base for all marketing. Viosimos has since come back for more projects.',
    },
  },
  {
    slug: 'kyoto-drifts',
    title: 'Kyoto Drifts, Tokyo Rush',
    tags: ['Game UI', 'UI'],
    outcome: 'Course concept: player profile and menus for a night racing game.',
    card: { img: 'title', alt: 'Title screen with a low racing car on a neon street' },
    key: { img: 'title', alt: 'Title screen with a low racing car on a neon street' },
    details: {
      Type: 'Game UI concept',
      Role: 'UI design, course project',
      Date: '2023',
      Tools: 'Illustrator, Photoshop, Firefly',
      Course: 'UI/UX for Gaming, ELVTR, led by Ariel Mallo, Principal UI Artist at Frontier Developments',
    },
    background:
      'A concept for a Japanese street racing game, made on the ELVTR course UI/UX for Gaming in 2023.',
    problem:
      'A player profile has a lot to say: who you are, how you drive, what you have won and what you can spend. It has to say it at a glance without slowing the mood of the game.',
    process: [
      {
        title: 'Map the menus',
        text: 'I started with the flow between home, profile, leader boards and the two customisation screens.',
        images: [{ img: 'flow', alt: 'Flow chart of the game menus' }],
      },
      {
        title: 'A small kit with a strong accent',
        text: 'Slanted bars and tabs bring speed into still screens. Achievements are drawn from Japanese folklore and objects, in two tones so they read at small sizes.',
        images: [{ img: 'elements', alt: 'Type, colours, skill bars, achievement icons and counters' }],
      },
      {
        title: 'Put it on the screen',
        text: 'Driver details and skills sit on the left, rewards and currency on the right. The middle stays free for the driver.',
        images: [
          { img: 'profile-panel', alt: 'Driver name, short story and four skill bars' },
          { img: 'stats-panel', alt: 'Achievement icons above three counters' },
        ],
      },
    ],
    result: {
      numbers: [],
      text: 'A finished interface kit and profile screen design. The background art was generated with Adobe Firefly.',
    },
  },
  {
    slug: 'herman-co',
    title: 'Herman & Co',
    tags: ['Brand'],
    outcome: 'Wordmark, icon and guidelines for a fashion label, in one manual.',
    card: { img: 'storefront', alt: 'Herman & Co sign on a dark shopfront' },
    key: { img: 'storefront', alt: 'Herman & Co sign on a dark shopfront' },
    details: {
      Type: 'Brand identity',
      Role: 'Lead Designer (Web and Brand), Red Ox Fashion',
      Date: '2023 to 2024',
      Tools: 'Illustrator, InDesign, Photoshop',
    },
    background: 'Herman & Co is the second fashion brand at Red Ox Fashion, next to JMOJO.',
    problem:
      'The label needed a voice of its own inside a shared design system, and clear rules so the whole team could apply it the same way.',
    process: [
      {
        title: 'A wordmark with a hard edge',
        text: 'Condensed capitals in a solid frame, with a short HM icon for small spaces.',
        images: [{ img: 'wordmark', alt: 'Guideline page with wordmark and icon versions' }],
      },
      {
        title: 'Colour and stationery',
        text: 'Burgundy and deep navy carry the formal pieces, with a pale blue to lift the rest.',
        images: [
          { img: 'colour', alt: 'Guideline page with the secondary colours' },
          { img: 'stationery', alt: 'Stationery set in navy and burgundy' },
        ],
      },
    ],
    result: { numbers: [], text: 'A corporate design manual that covers logo, clear space, tagline, type and colour.' },
  },
  {
    slug: 'smart-max',
    title: 'IVG Smart Max',
    tags: ['Campaign'],
    outcome: 'Launch set across posters, flavour cards, flyers, web banners and social.',
    card: { img: 'splash', alt: 'Blue device breaking through ice' },
    key: { img: 'poster', alt: 'Framed red and black poster on a dark wall' },
    details: {
      Type: 'Launch campaign',
      Role: 'Senior Visual Designer (Brand and UI), IVG',
      Date: 'From 2024',
      Tools: 'Photoshop, Illustrator, InDesign',
    },
    background: 'Smart Max is a device range from IVG. The launch needed print and digital assets that all told the same story.',
    problem: 'Trade buyers, shops and online customers each see a different piece first. Every one had to carry the full product story alone.',
    process: [
      {
        title: 'In the hand',
        text: 'The flavour card folds out to show the full range at once. Flyers carry the key facts for shops and events.',
        images: [
          { img: 'flavour-card', alt: 'Fold out flavour card, closed and open' },
          { img: 'flyer', alt: 'Purple flyer standing on a dark surface' },
          { img: 'flyer-kits', alt: 'Two flyers showing the device kits' },
        ],
      },
      {
        title: 'On screen',
        text: 'Web banners and social posts bring the devices to the front on a lighter background.',
        images: [
          { img: 'banner', alt: 'Wide web banner with five devices' },
          { img: 'splash', alt: 'Blue device breaking through ice' },
        ],
      },
    ],
    result: { numbers: [], text: 'One consistent launch set for print, web and social.' },
  },
  {
    slug: 'ivg-pro',
    title: 'IVG Pro',
    tags: ['Campaign'],
    outcome: 'Launch visuals that turn a circuit board into light, from teaser to beach flag.',
    card: { img: 'billboard', alt: 'Large lit screen with devices in green, red and amber light' },
    key: { img: 'billboard', alt: 'Large lit screen with devices in green, red and amber light' },
    details: {
      Type: 'Launch campaign',
      Role: 'Senior Visual Designer (Brand and UI), IVG',
      Date: 'From 2024',
      Tools: 'Photoshop, Illustrator, InDesign',
    },
    background: 'IVG Pro launched with a new device and a later set of nicotine strengths.',
    problem: 'The campaign had to look technical without looking cold, and stay recognisable as new colours and strengths joined the range.',
    process: [
      {
        title: 'Circuit lines as the key visual',
        text: 'Glowing circuit lines rise from the device. Their colour changes with the product, so each new release is easy to spot and still part of the set.',
        images: [
          { img: 'teaser', alt: 'Teaser with copper circuit lines rising from the device' },
          { img: 'panel', alt: 'Lit panel with two blue devices' },
          { img: 'posters', alt: 'Six posters in two rows' },
        ],
      },
      {
        title: 'Every format',
        text: 'The same visual was adapted for flavour cards, web banners and flags.',
        images: [
          { img: 'flavour-cards', alt: 'Set of flavour cards laid out on grey' },
          { img: 'flags', alt: 'Two beach flags by the sea' },
          { img: 'banner', alt: 'Wide web banner in blue light' },
          { img: 'banner-strengths', alt: 'Wide web banner for the new strengths' },
        ],
      },
    ],
    result: { numbers: [], text: 'A launch system that stretched from the first teaser to later releases.' },
  },
  {
    slug: 'ivg-aromas',
    title: 'IVG Aroma',
    tags: ['Campaign', 'Brand'],
    outcome: 'One launch, two markets: scent sachets in Latvia, bottles in Spain.',
    card: { img: 'shelter', alt: 'Purple evening poster on a bus shelter', pos: '50% 60%' },
    key: { img: 'kiosk', alt: 'Lit street poster surrounded by leaves' },
    details: {
      Type: 'Launch campaign in two markets',
      Role: 'Senior Visual Designer (Brand and UI), IVG',
      Date: 'From 2024',
      Tools: 'Photoshop, Illustrator, InDesign',
    },
    background:
      'IVG Aroma launched in Latvia as a liquid sachet for scent diffusers, and in Spain as a bottled product. I managed the visual work for both.',
    problem:
      'Two product formats and two sets of rules, but still one brand. The design had to meet the rules in each country and explain a product many people had not used before.',
    process: [
      {
        title: 'Latvia: put scent in a picture',
        text: 'Each scene sets the sachet among its own ingredients, with fruit, leaves and water at dusk.',
        images: [
          { img: 'shelter', alt: 'Purple evening poster on a bus shelter' },
          { img: 'arch', alt: 'Poster with a yellow sachet among leaves, set in an archway' },
          { img: 'social', alt: 'Orange sachet on a run of phone screens' },
        ],
      },
      {
        title: 'Show people how it works',
        text: 'A seven step picture guide and simple leaflets take people from choosing a scent to filling the diffuser.',
        images: [
          { img: 'how-to', alt: 'Seven step picture guide on coral red' },
          { img: 'leaflet', alt: 'Leaflet listing the scents' },
          { img: 'fold-out', alt: 'Folded leaflet on dark stone' },
        ],
      },
      {
        title: 'Spain: same feeling, new format',
        text: 'For the bottled range I adapted the look into posters, flavour cards, web banners and social posts in Spanish.',
        images: [{ img: 'spain', alt: 'Spanish flavour cards laid out on sand' }],
      },
    ],
    result: { numbers: [], text: 'A launch set for each market, print and digital, that still reads as one brand.' },
  },
]

export const bySlug = (slug) => work.find((p) => p.slug === slug)
