/* Fading West home configurator: every home, option and price in one place.
   All pages read this file. Change a number here and it changes everywhere. */
window.FW = {

  /* Option prices, in dollars.
     null       shows "Price to come" and is left out of the estimate
     12000      adds $12,000 to both ends of the estimate
     [9000, 15000]  adds a low and a high price */
  prices: {
    summit: null,           // Summit Series finishes on Cypress and Redwood homes
    brick: null,            // Brick facade
    island: null,           // Kitchen island
    emerald: null,          // Bolt-ons
    castle: null,
    ouray: null,
    garage: null,           // Panelized garage (Cypress)
    vault: null,            // Vaulted ceiling (Cloud Ranch)
    fourthBedroom: null,    // Grays
    breakfastBar: null,     // Torreys
    lowerGarage: null,      // Harvard
    wideOpening: null,      // Cloud Ranch
    largerLiving: null      // Bighorn Ranch
  },

  /* series is the finish series a collection starts with and includes. */
  collections: {
    Cypress: {
      tag: 'The original', page: 'cypress-collection.html', start: 'Antero', series: 'Ascent',
      intro: 'Pick a floor plan and width, choose the look, then add space. The estimate follows every choice.'
    },
    Aspen: {
      tag: 'Exceptional living', page: 'aspen-collection.html', start: 'Blanca', series: 'Summit',
      intro: 'Pick a floor plan, choose the exterior and finishes, then add space. The estimate follows every choice.'
    },
    Redwood: {
      tag: 'Built for efficiency', page: 'redwood-collection.html', start: 'Wilson Ranch', series: 'Ascent',
      intro: 'Pick a floor plan and layout, choose the look, then add space. The estimate follows every choice.'
    }
  },

  /* Interior finishes, from the Ascent and Summit finishes guide. color tints the kitchen drawing. */
  finishes: {
    Ascent: {
      cabinets: [
        { label: 'Shaker White', photo: 'finish-cab-white.jpg', color: '#f2f1ee' },
        { label: 'Shaker Grey', photo: 'finish-cab-grey.jpg', color: '#a7a9ac' }
      ],
      counters: [
        { label: 'Frost White', photo: 'finish-top-frost.jpg', color: '#f1ece9' }
      ]
    },
    Summit: {
      cabinets: [
        { label: 'Shaker Mountain Timber', photo: 'finish-cab-timber.jpg', color: '#a8692f' },
        { label: 'Slim Shaker Dove White', photo: 'finish-cab-dove.jpg', color: '#dedacb' }
      ],
      counters: [
        { label: 'Manhattan Gray', photo: 'finish-top-manhattan.jpg', color: '#4c4743' },
        { label: 'Calacatta Duolina', photo: 'finish-top-duolina.jpg', color: '#dcdcd6' },
        { label: 'Calacatta Ultra', photo: 'finish-top-ultra.jpg', color: '#eff0ec' }
      ]
    }
  },

  /* Added rooms. sqft applies to every home, sqftWide to homes built 18′ wide. */
  bolts: [
    { key: 'emerald', label: 'Emerald', detail: 'Open living, dining or recreation room', beds: 0, baths: 0, sqft: 416, sqftWide: 468 },
    { key: 'castle', label: 'Castle', detail: 'Another ensuite, with extra closet space', beds: 1, baths: 1, sqft: 416, sqftWide: 468 },
    { key: 'ouray', label: 'Ouray', detail: 'Two bedrooms with closets and a full bath', beds: 2, baths: 1, sqft: 416, sqftWide: 468 }
  ],

  /* One entry per floor plan.
     price     published price range
     rate      dollars per square foot, low and high; a size's cost is its square feet times these
     sizes     soon: shown but not selectable, with the reason. price: overrides the rate. drawings: which ones apply
     layouts   price: a name from the prices list above
     brickLook which look already shows brick, counting from 0; -1 when there is no picture yet
     drawings  w and h are relative sizes; x, y and mid line the two levels up */
  models: [
    {
      name: 'Antero', collection: 'Cypress', stories: 2, beds: '2', baths: '1.5', sqft: [1024, 1152],
      price: [184320, 345600], rate: [180, 300], widths: '16′ or 18′', peak: 'Mount Antero, 14,269 ft', thumb: '9434ac8bea0d62adf706cf96b06fe7b6.jpg',
      sizes: [
        { label: '16′ wide', sqft: 1024, note: 'Drawing shows the 18′ width' },
        { label: '18′ wide', sqft: 1152 }
      ],
      layouts: [],
      looks: [
        { label: 'Dark green board-and-batten', photo: '44f66cebf0823e3c06ee61f44ec71ebf.jpg', pos: 'center 40%', alt: 'Antero: a two-story home with dark green board-and-batten siding and a front deck, below the mountains' }
      ],
      brickLook: -1,
      drawings: [
        { file: 'd06963d3d8d4ab50ab0c81d0ed1b2923.png', w: 1135, h: 1815, x: 40, mid: 694, label: 'Level 1', alt: 'Antero level 1: living area, kitchen and dining, pantry, powder room and stairs' },
        { file: '268b3243311ebf85f087f5671a753bad.png', w: 1350, h: 1667, y: 17, mid: 733, label: 'Level 2', alt: 'Antero level 2: two bedrooms, a hall and a full bathroom with laundry' }
      ]
    },
    {
      name: 'Shavano', collection: 'Cypress', stories: 2, beds: '4', baths: '2', sqft: [1216, 1368],
      price: [218880, 410400], rate: [180, 300], widths: '16′ or 18′', peak: 'Mount Shavano, 14,228 ft', thumb: 'b5f3db3eabb3773792e36b11ec97a512.jpg',
      sizes: [
        { label: '16′ wide', sqft: 1216, note: 'Drawing shows the 18′ width' },
        { label: '18′ wide', sqft: 1368 }
      ],
      layouts: [],
      looks: [
        { label: 'White siding and brick', photo: '8555ad61bec361f18d2f99e4f89bd585.jpg', pos: 'center 22%', alt: 'Shavano: a two-story duplex with white and brick siding and upper balconies' }
      ],
      brickLook: 0,
      drawings: [
        { file: 'ba6e05fdc414702d10ff47002b713295.png', w: 995, h: 1772, x: 3, y: 7, mid: 617, label: 'Level 1', alt: 'Shavano level 1: living area, kitchen and dining, one bedroom and a full bathroom' },
        { file: '7a2a9eb607f067b72f7f539e16ac21d1.png', w: 995, h: 1680, mid: 620, label: 'Level 2', alt: 'Shavano level 2: three bedrooms, a full bathroom and laundry' }
      ]
    },
    {
      name: 'Grays', collection: 'Cypress', stories: 2, beds: '3 or 4', baths: '3', sqft: [1600, 1800],
      price: [288000, 540000], rate: [180, 300], widths: '16′ or 18′', peak: 'Grays Peak, 14,278 ft', thumb: '98f173c2b26a2430a5e88b000a5527cd.jpg',
      sizes: [
        { label: '16′ wide', sqft: 1600, note: 'Drawing shows the 18′ width' },
        { label: '18′ wide', sqft: 1800 }
      ],
      layouts: [
        { label: 'Family room upstairs', detail: '3 bedrooms', beds: 3 },
        { label: 'Fourth bedroom', detail: 'Adds a wall, door and closet', beds: 4, price: 'fourthBedroom' }
      ],
      looks: [
        { label: 'Duplex, as built', photo: '7b6bacf459a991286018f1b1ef968e98.jpg', pos: 'center 58%', alt: 'Grays: a mirrored two-story duplex with twin garages between the homes' }
      ],
      brickLook: -1,
      drawings: [
        { file: '74b2ca97c2ab8cdac51c583348157317.png', w: 1014, h: 1950, x: 7, mid: 509, label: 'Level 1', alt: 'Grays level 1: living area, kitchen and dining, one bedroom and a full bathroom' },
        { file: '295bb452d7c83daea0b844ea7c988f31.png', w: 1030, h: 1855, y: 2, mid: 516, label: 'Level 2', alt: 'Grays level 2: two bedrooms, two full bathrooms and a family room' }
      ]
    },
    {
      name: 'Torreys', collection: 'Cypress', stories: 2, beds: '3', baths: '2.5', sqft: [1600, 1800],
      price: [288000, 540000], rate: [180, 300], widths: '16′ or 18′', peak: 'Torreys Peak, 14,275 ft', thumb: 'c7f4468fcdf0c38db7358848d0919442.jpg',
      sizes: [
        { label: '16′ wide', sqft: 1600, note: 'Drawing shows the 18′ width' },
        { label: '18′ wide', sqft: 1800 }
      ],
      layouts: [
        { label: 'Standard kitchen' },
        { label: 'Breakfast bar', detail: 'Adds seating by the kitchen', price: 'breakfastBar' }
      ],
      looks: [
        { label: 'White and wood-tone siding', photo: 'c1b98aaf931a02c205a12a2cbce2331b.jpg', pos: 'center', alt: 'Torreys: a two-story home with white and wood-tone siding, a covered porch and an attached garage' }
      ],
      brickLook: -1,
      drawings: [
        { file: 'c8864a852aff6adffc929d7db9eeecad.png', w: 1058, h: 2045, x: 8, mid: 552, label: 'Level 1', alt: 'Torreys level 1: living area, kitchen and dining, pantry, laundry and powder room' },
        { file: '75a04886a20392541f882053343cc988.png', w: 1040, h: 1932, mid: 560, label: 'Level 2', alt: 'Torreys level 2: three bedrooms and two full bathrooms' }
      ]
    },
    {
      name: 'Harvard', collection: 'Cypress', stories: 2, beds: '3', baths: '3.5', sqft: [1800, 2048],
      price: [368640, 819200], rate: [180, 400], widths: '16′ or 18′', peak: 'Mount Harvard, 14,421 ft', thumb: '2701798a79ae282b76858f12a22e4c99.jpg',
      sizes: [
        { label: '16′ wide', sqft: 1800, soon: 'Price to come' },
        { label: '18′ wide', sqft: 2048 }
      ],
      layouts: [
        { label: 'Recreation room', detail: 'On the lower level' },
        { label: 'Garage', detail: 'In place of the recreation room', price: 'lowerGarage' }
      ],
      looks: [
        { label: 'Dark and white siding', photo: '9aea4e02824ace5ff9d8d6e13dfbaadc.jpg', pos: 'center 14%', alt: 'Harvard: a two-story home with dark and white siding, a front porch and a second-floor balcony' }
      ],
      brickLook: -1,
      drawings: [
        { file: '0cc9986bcbe13f59904c7fa3490878c8.png', w: 960, h: 1367, mid: 479, label: 'Level 1', alt: 'Harvard level 1: living room, kitchen, flex and dining room, recreation room, bathroom and two porches' },
        { file: '9d7e960789989ac26c895421f13dee78.png', w: 957, h: 1290, x: 2, y: 16, mid: 478, label: 'Level 2', alt: 'Harvard level 2: main suite with balcony, two more bedrooms, two more bathrooms and a loft' }
      ]
    },
    {
      name: 'Democrat', collection: 'Cypress', stories: 1, beds: '1', baths: '1', sqft: [608, 684],
      price: [109440, 205200], rate: [180, 300], widths: '16′ or 18′', peak: 'Mount Democrat, 14,148 ft', thumb: '4fbc7bb8942b0a82c1e438003717f0f4.jpg',
      sizes: [
        { label: '16′ wide', sqft: 608, drawings: [0] },
        { label: '18′ wide', sqft: 684, drawings: [1] }
      ],
      layouts: [],
      looks: [
        { label: 'Shed roof', photo: 'c5d61c67ff5c008c5c8f32484a333a1e.jpg', pos: 'center', alt: 'Democrat: a single-story home with cedar and stone siding and a shed roof' },
        { label: 'Gable roof', photo: 'c02512c75b609a985275dcfe3ce20a48.jpg', pos: 'center 55%', alt: 'Democrat with a gable roof, wood siding and a stone base' }
      ],
      brickLook: -1,
      drawings: [
        { file: '385e26099db913eaa460774918c8e503.png', w: 800, h: 1610, label: '16′ wide', alt: 'Democrat 16-foot plan, 608 square feet: living room, kitchen and dining, one bedroom and one bathroom' },
        { file: '6899f16118666e53d2ac903da3c775ea.png', w: 1008, h: 1610, label: '18′ wide', alt: 'Democrat 18-foot plan, 684 square feet: living room, kitchen and dining, one bedroom and one bathroom' }
      ]
    },
    {
      name: 'Lincoln', collection: 'Cypress', stories: 1, beds: '1', baths: '1', sqft: [800, 900],
      price: [144000, 270000], rate: [180, 300], widths: '16′ or 18′', peak: 'Mount Lincoln, 14,293 ft', thumb: 'd9b80f0b2392e697268c702797f13de9.jpg',
      sizes: [
        { label: '16′ wide', sqft: 800, drawings: [0] },
        { label: '18′ wide', sqft: 900, drawings: [1] }
      ],
      layouts: [],
      looks: [
        { label: 'Shed roof', photo: '4676a68b809683f6e4f392e8b44e6f66.jpg', pos: 'center', alt: 'Lincoln: a single-story home with a shed roof and a lit patio at dusk' },
        { label: 'Gable roof', photo: '877f082091c8372e5a8f733c6f09533d.jpg', pos: 'center 58%', alt: 'Lincoln with a gable roof and brown siding, in a pine forest' }
      ],
      brickLook: -1,
      drawings: [
        { file: '52925517d0070e11e82155a85b8d2259.png', w: 778, h: 1692, label: '16′ wide', alt: 'Lincoln 16-foot plan, 800 square feet: living area, kitchen and dining, pantry, one bedroom and one bathroom' },
        { file: 'cc41b9b16160cb6b7d0d95aa8c5cae10.png', w: 845, h: 1692, label: '18′ wide', alt: 'Lincoln 18-foot plan, 900 square feet: living area, kitchen and dining, pantry, one bedroom and one bathroom' }
      ]
    },
    {
      name: 'Maui', collection: 'Cypress', stories: 1, beds: '1', baths: '1', sqft: [800, 1200],
      price: [144000, 360000], rate: [180, 300], widths: '14′, 16′ or 18′', peak: 'Haleakalā, 10,023 ft', thumb: '87a1da3a6423f73642247ffcefb4d8f3.jpg',
      sizes: [
        { label: '800 sq ft', sqft: 800 },
        { label: '1,200 sq ft', sqft: 1200 }
      ],
      layouts: [
        { label: 'Type A', detail: 'One bathroom', baths: 1, drawings: [0] },
        { label: 'Type B', detail: 'Two bathrooms', baths: 2, drawings: [1] }
      ],
      looks: [
        { label: 'Gray lap siding', photo: '783362c4433c758a746c101c5b114bed.jpg', pos: 'center 52%', alt: 'Maui: a single-level home with gray lap siding joined to a green two-story home' }
      ],
      brickLook: -1,
      drawings: [
        { file: 'a29c8365b1dd4c4dfc89085b56e9c365.png', w: 742, h: 2254, label: 'Type A', alt: 'Maui type A: two bedrooms and one bathroom, with an open kitchen, dining and living area' },
        { file: 'cc8ab25e0df23adee53bb1e6d55ebc59.png', w: 738, h: 2217, label: 'Type B', alt: 'Maui type B: two bedrooms and two bathrooms at opposite ends of an open living area' }
      ]
    },
    {
      name: 'Elk Ranch', collection: 'Cypress', stories: 1, beds: '2', baths: '1.5', sqft: [1150],
      price: [207000, 345000], rate: [180, 300], widths: '16′ or 18′', peak: 'Elk Mountain, 12,657 ft', thumb: '64d40ce0a3c83491f14c4c47fcfd0575.jpg',
      sizes: [
        { label: '16′ wide', soon: 'Size to come' },
        { label: '18′ wide', sqft: 1150 }
      ],
      layouts: [],
      looks: [
        { label: 'Blue and gray siding', photo: '258e1ed7b8264b0ec6d5510f2bbdd463.jpg', pos: '46% center', alt: 'Elk Ranch: a single-story home with blue and gray siding and a timber-trimmed gable' },
        { label: 'White siding', photo: '0bdf7b43108330d5d6b1069e5b0e6969.jpg', pos: 'center 68%', alt: 'Elk Ranch in white siding at sunset' }
      ],
      brickLook: -1,
      drawings: [
        { file: '749c21c1e64340caddb3c3e8774360b4.png', w: 1728, h: 1800, alt: 'Elk Ranch plan: two bedrooms and a full bathroom on one side, kitchen, dining, living area and powder room on the other' }
      ]
    },
    {
      name: 'Eagle', collection: 'Cypress', stories: 1, beds: '3', baths: '2', sqft: [1368],
      price: [246240, 410400], rate: [180, 300], widths: '16′ or 18′', peak: 'Eagle Peak, 13,008 ft', thumb: '09f9c2878a5c1000b1d2edd2884000d1.jpg',
      sizes: [
        { label: '16′ wide', soon: 'Size to come' },
        { label: '18′ wide', sqft: 1368 }
      ],
      layouts: [],
      looks: [
        { label: 'Gray siding, metal roof', photo: 'bef60309033b7a993429f018ee675925.jpg', pos: 'center', alt: 'Eagle: a single-story home with a hipped metal roof and gray siding, below a mountain ridge' },
        { label: 'Stone base, covered entry', photo: 'ae162098d4a88b449398df67375d0296.jpg', pos: 'center', alt: 'Eagle with a stone base and covered entry at sunset' }
      ],
      brickLook: -1,
      drawings: [
        { file: '74af077c7360ef00dc6c39c60101f6a7.png', w: 1490, h: 1800, alt: 'Eagle plan: three bedrooms, two bathrooms, a family room, and an open kitchen, dining and living area' }
      ]
    },
    {
      name: 'Cloud Ranch', collection: 'Cypress', stories: 1, beds: '4', baths: '3', sqft: [1800],
      price: [324000, 432000], rate: [180, 240], widths: '16′ or 18′', peak: 'Cloud Peak, 13,179 ft', thumb: '4affe1bbc1b24712420a82aeaab32f8f.jpg',
      sizes: [
        { label: '16′ wide', soon: 'Size to come' },
        { label: '18′ wide', sqft: 1800 }
      ],
      layouts: [
        { label: 'Standard opening', detail: 'Between modules' },
        { label: '18′ opening', detail: 'Between modules', price: 'wideOpening' }
      ],
      looks: [
        { label: 'Green and white siding', photo: 'a7e15d899ce5920a5f150066f5f9df5e.jpg', pos: '46% center', alt: 'Cloud Ranch: a raised single-story home with green and white siding, a metal roof and a wide front deck' }
      ],
      brickLook: -1,
      drawings: [
        { file: '0025620dc7f687ad3672de1954dd2e6b.png', w: 1136, h: 1800, alt: 'Cloud Ranch plan: four bedrooms and three bathrooms around an open kitchen, dining and living area' }
      ]
    },
    {
      name: 'Bighorn Ranch', collection: 'Cypress', stories: 1, beds: '3', baths: '2.5', sqft: [1620],
      price: [291600, 388800], rate: [180, 240], widths: '16′ or 18′', peak: 'Bighorn Mountain, 11,443 ft', thumb: 'ca4302f026e47aa735cec71363495dd1.jpg',
      sizes: [
        { label: '16′ wide', soon: 'Size to come' },
        { label: '18′ wide', sqft: 1620 }
      ],
      layouts: [
        { label: 'Standard living room' },
        { label: 'Larger living room', detail: 'Changes the middle modules', price: 'largerLiving' }
      ],
      looks: [
        { label: 'Brown siding, stone entry', photo: 'ffbd9ce80a6d95ba488d91b248f6c687.jpg', pos: '46% center', alt: 'Bighorn Ranch: a single-story home with brown siding, a metal roof and a stone and timber entry' },
        { label: 'Timber and stone', photo: '133c22088ac5a8fb596033b9095028cf.jpg', pos: 'center 38%', alt: 'Bighorn Ranch with timber and stone siding and covered porches on both sides' }
      ],
      brickLook: -1,
      drawings: [
        { file: 'f5b4c8e4a85c44830fa09c52102ed7c2.png', w: 2330, h: 1800, alt: 'Bighorn Ranch plan: a central kitchen and living area, two bedrooms on one side and a primary suite on the other' }
      ]
    },
    {
      name: 'Blanca', collection: 'Aspen', stories: 2, beds: '4', baths: '4.5', sqft: [3008],
      price: [902400, 1804800], rate: [300, 600], widths: '14′ or 16′', peak: 'Blanca Peak, 14,350 ft', thumb: 'a7203acacd9a0151dc583763b40fc6d1.jpg',
      sizes: [
        { label: '', sqft: 3008 }
      ],
      layouts: [],
      looks: [
        { label: 'Modern cedar and stone', photo: '85e554fbd94cbee48d088d73db60a4b7.jpg', pos: 'center', alt: 'Blanca: a two-story modern home with cedar and stone siding, a two-car garage and a terrace above it' },
        { label: 'Board-and-batten and brick', photo: 'ed096d6b8072a074ef9a7a146d643b9c.jpg', pos: 'center', alt: 'Blanca in white board-and-batten and brick, with a gable roof and a terrace over the garage' }
      ],
      brickLook: 1,
      drawings: [
        { file: '1e01372a92d0f52f006058c3f0230cee.png', w: 2397, h: 1128, mid: 1574, label: 'Level 1', alt: 'Blanca level 1: entry, guest room, full bathroom, dining room, powder room, pantry, kitchen, living area and garage' },
        { file: '9fe571e9ba300e0d16ee0ffa91470a63.png', w: 1649, h: 1125, x: 747, mid: 826, label: 'Level 2', alt: 'Blanca level 2: main suite with bathroom and walk-in closet, two more bedrooms, two more bathrooms, loft or office and laundry' }
      ]
    },
    {
      name: 'Crestone', collection: 'Aspen', stories: 1, beds: '2', baths: '2', sqft: [1298],
      price: [389400, 778800], rate: [300, 600], widths: '14′ or 16′', peak: 'Crestone Peak, 14,294 ft', thumb: 'f3f9a4961f5163e1fa5602f205f2cc0f.jpg',
      sizes: [
        { label: '', sqft: 1298 }
      ],
      layouts: [],
      looks: [
        { label: 'Charcoal and cedar', photo: 'dcdf7d8e5e2383a0820d3336b005d2c3.jpg', pos: 'center', alt: 'Crestone: a single-story home with charcoal and cedar siding, timber gables, stone columns and a two-car garage' },
        { label: 'White board-and-batten', photo: '24445268b2e1496442234ca12f9ba875.jpg', pos: 'center', alt: 'Crestone in white board-and-batten with a black metal roof and a covered front porch' }
      ],
      brickLook: -1,
      drawings: [
        { file: 'e8e0d2cc2f8c59d51027e08fb028439c.png', w: 1781, h: 1102, alt: 'Crestone plan: entry, laundry, kitchen, family room, two bedrooms, two bathrooms, front porch and back patio' }
      ]
    },
    {
      name: 'Ellingwood', collection: 'Aspen', stories: 2, beds: '4', baths: '3.5', sqft: [2418],
      price: [725400, 1450800], rate: [300, 600], widths: '14′ or 16′', peak: 'Ellingwood Point, 14,042 ft', thumb: '7393aee88c314f1fd41a294ce13a7452.jpg',
      sizes: [
        { label: '', sqft: 2418 }
      ],
      layouts: [],
      looks: [
        { label: 'Modern hacienda, stucco', photo: '40587fe0f3c7894fc473da72e850365e.jpg', pos: 'center', alt: 'Ellingwood: a two-story modern hacienda home with stucco and wood siding and a balcony over the garage' },
        { label: 'Board-and-batten and brick', photo: 'd4d2686c380665f45632712aa60e4930.jpg', pos: 'center', alt: 'Ellingwood in white board-and-batten and brick, with a gable roof and a balcony over the garage' }
      ],
      brickLook: 1,
      drawings: [
        { file: 'c05d13eb4ae7aebf3b2528f04073b773.png', w: 1832, h: 1081, mid: 1014, label: 'Level 1', alt: 'Ellingwood level 1: entry, dining room, family room, kitchen, pantry, powder room and garage' },
        { file: 'beda689e08f485ddeee0e8f3781cb1d5.png', w: 1632, h: 1081, x: 196, mid: 818, label: 'Level 2', alt: 'Ellingwood level 2: main suite with bathroom and walk-in closet, three more bedrooms, two more bathrooms and laundry' }
      ]
    },
    {
      name: 'Shasta', collection: 'Aspen', stories: 1, beds: '3', baths: '2.5', sqft: [1915],
      price: [574500, 1149000], rate: [300, 600], widths: '14′ or 16′', peak: 'Mount Shasta, 14,163 ft', thumb: '6f5a447c774d436634a25c8fb1fd4a1e.jpg',
      sizes: [
        { label: '', sqft: 1915 }
      ],
      layouts: [],
      looks: [
        { label: 'White siding, timber posts', photo: 'e828c543c6609b611ada04097f12373d.jpg', pos: 'center', alt: 'Shasta: a single-story home with white siding, timber posts, stone columns and a two-car garage' },
        { label: 'Black and white siding', photo: 'b6eba38683f5c9a182522b722986f150.jpg', pos: 'center', alt: 'Shasta in white and black board-and-batten with a metal roof, below the mountains' }
      ],
      brickLook: -1,
      drawings: [
        { file: 'c8e209ed92b253c2154b465bcda8e0ec.png', w: 2788, h: 1096, alt: 'Shasta plan: garage, entry, laundry and powder room, kitchen, living and dining area, three bedrooms and two bathrooms' }
      ]
    },
    {
      name: 'Crestone Ranch', collection: 'Redwood', stories: 1, beds: '2', baths: '2', sqft: [1150],
      price: [264500, 460000], rate: [230, 400], widths: '14′ or 16′', peak: 'Crestone Peak, 14,294 ft', thumb: '59abc48b38497985b9e77834038a38f4.jpg',
      sizes: [
        { label: '', sqft: 1150 }
      ],
      layouts: [],
      looks: [
        { label: 'Gable roof', photo: '98f2d05d78e3db89b2278d3e4d30c8ee.jpg', pos: 'center', alt: 'Crestone Ranch: a single-story white board-and-batten home with a black metal gable roof and a covered entry' },
        { label: 'Split shed roof', photo: '7edcc89410553c24b937c83309baf3d9.jpg', pos: 'center', alt: 'Crestone Ranch in white board-and-batten with a modern split shed roof' }
      ],
      brickLook: -1,
      drawings: [
        { file: '902cf872ca6d71691058c7a9b2c64a4c.png', w: 2073, h: 1183, alt: 'Crestone Ranch plan: deck, laundry, kitchen, living area, two bedrooms and two bathrooms' }
      ]
    },
    {
      name: 'Gladstone', collection: 'Redwood', stories: 1, beds: '2', baths: '1.5 or 2', sqft: [745, 749],
      price: [172270, 299600], rate: [230, 400], widths: '14′', peak: 'Gladstone Peak, 13,913 ft', thumb: 'e1a32d6bee3e682c9a93adfa73bc9af8.jpg',
      sizes: [
        { label: 'Two full baths', sqft: 745, baths: 2, price: [172270, 299600], drawings: [0] },
        { label: 'One bath and a powder room', sqft: 749, baths: 1.5, drawings: [1] }
      ],
      layouts: [],
      looks: [
        { label: 'Gable roof, full porch', photo: 'cb1d348c9fdda7cb79d4a3f1efc4cb56.jpg', pos: 'center', alt: 'Gladstone: a compact home with cedar and gray siding, a gable roof and a full-width covered porch' },
        { label: 'Split shed roof', photo: 'f6776f84a6c11be4d570c8e590de9b4b.jpg', pos: 'center', alt: 'Gladstone with cedar siding, a modern split shed roof and a stone-base porch' }
      ],
      brickLook: -1,
      drawings: [
        { file: 'db04436a5dff9abb1a51cde3c902d4ae.png', w: 1185, h: 1442, label: '745 sq ft, 2 bath', alt: 'Gladstone 745 square foot plan: kitchen, living area, two bedrooms, two full bathrooms, laundry and porch' },
        { file: '9e1aae2360dfdb46e2fb01a475797004.png', w: 1187, h: 1372, label: '749 sq ft, 1.5 bath', alt: 'Gladstone 749 square foot plan: kitchen, living area, two bedrooms, one full bathroom, powder room, laundry and porch' }
      ]
    },
    {
      name: 'Redcloud', collection: 'Redwood', stories: 1, beds: '1', baths: '1', sqft: [640],
      price: [147200, 256000], rate: [230, 400], widths: '14′', peak: 'Redcloud Peak, 14,041 ft', thumb: 'b16d38b31a8fb69788cb18ba22792811.jpg',
      sizes: [
        { label: '', sqft: 640 }
      ],
      layouts: [],
      looks: [
        { label: 'Shed roof', photo: 'a620ac6eb2aa8575ce1d7a6e0a7a8d50.jpg', pos: 'center', alt: 'Redcloud: a compact home with a shed roof, white board-and-batten siding, a stone end wall and high windows' },
        { label: 'Gable roof', photo: '5cbbee9de06665271163cc86b95f6581.jpg', pos: 'center', alt: 'Redcloud with brown siding, a gable roof and solar panels on a mountain site' }
      ],
      brickLook: -1,
      drawings: [
        { file: '0f0a785a4fcaa404da2496143e54cfb7.png', w: 2119, h: 597, alt: 'Redcloud plan: living area, kitchen, mechanical and laundry closet, bathroom and one bedroom' }
      ]
    },
    {
      name: 'Shasta Ranch', collection: 'Redwood', stories: 1, beds: '3', baths: '2.5', sqft: [1600],
      price: [368000, 640000], rate: [230, 400], widths: '14′', peak: 'Mount Shasta, 14,163 ft', thumb: 'bbf546e1951c5c1dbdc7fb5c21fd5d06.jpg',
      sizes: [
        { label: '', sqft: 1600 }
      ],
      layouts: [],
      looks: [
        { label: 'Cedar and stone', photo: '3f979fc24c9c1acb246a7edf21930c63.jpg', pos: 'center', alt: 'Shasta Ranch: a single-story home with cedar siding, a stone front gable and a covered entry' },
        { label: 'White board-and-batten', photo: '7842384147d9274802a40ec931060bed.jpg', pos: 'center', alt: 'Shasta Ranch in white board-and-batten with a black metal roof' }
      ],
      brickLook: -1,
      drawings: [
        { file: 'd3d7edef858bec39f145f24b7d97329d.png', w: 2867, h: 1186, alt: 'Shasta Ranch plan: porch, laundry, powder room, kitchen with island, dining and living area, three bedrooms and two full bathrooms' }
      ]
    },
    {
      name: 'Wilson Ranch', collection: 'Redwood', stories: 1, beds: '3', baths: '3', sqft: [1288, 1355],
      price: [296240, 542000], rate: [230, 400], widths: '14′', peak: 'Wilson Peak, 14,023 ft', thumb: '5fcf179b9bb9afaab036b6758a78c68c.jpg',
      sizes: [
        { label: 'Full-width porch', sqft: 1288, drawings: [0] },
        { label: 'Central living area', sqft: 1355, drawings: [1] }
      ],
      layouts: [],
      looks: [
        { label: 'Shed roof', photo: 'a19b41851d866c1226457dcbcede8089.jpg', pos: 'center', alt: 'Wilson Ranch: a single-story home with white and cedar siding, a modern shed roof and a metal awning' },
        { label: 'Gable roof, corner entry', photo: 'dd364f2bb46bd66239c36497f94dbbc3.jpg', pos: 'center', alt: 'Wilson Ranch in white board-and-batten with a gable roof and a covered corner entry' },
        { label: 'Full-width porch', photo: 'f32fb8ed7eec9f4777f1ca315a6670a0.jpg', pos: 'center', alt: 'Wilson Ranch in white board-and-batten with a full-width covered front porch' }
      ],
      brickLook: -1,
      drawings: [
        { file: 'ed8d3fe6831765b19b9fcfe249f1d55c.png', w: 2345, h: 1196, label: '1,288 sq ft', alt: 'Wilson Ranch 1,288 square foot plan: kitchen, dining and living area, three bedrooms, three full bathrooms and a full-width porch' },
        { file: '9a2fe920a40aa4f7a821a9fa4e834176.png', w: 2343, h: 1195, label: '1,355 sq ft', alt: 'Wilson Ranch 1,355 square foot plan: kitchen, dining, central living area, three bedrooms, three full bathrooms and an entry porch' }
      ]
    }
  ]
};

/* Working out a home from its choices. No need to edit below this line. */
(function (FW) {
  var num = function (v) { return Number(v).toLocaleString('en-US'); };
  FW.num = num;
  FW.usd = function (v) { return '$' + num(Math.round(v)); };
  FW.range = function (p) { return FW.usd(p[0]) + ' – ' + FW.usd(p[1]); };
  FW.slug = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-'); };
  FW.img = function (f) { return 'assets/' + f; };
  FW.sqftText = function (m) { return m.sqft.map(num).join(' / ') + ' sq ft'; };
  FW.short = function (v) { return v.replace(' or ', '–'); };
  FW.find = function (name) {
    var s = FW.slug(name || '');
    return FW.models.filter(function (m) { return FW.slug(m.name) === s; })[0] || null;
  };
  FW.inCollection = function (c) { return FW.models.filter(function (m) { return m.collection === c; }); };

  /* A design is a plain list of choices. blank() gives the starting choices for a home. */
  FW.firstSize = function (m) { for (var i = 0; i < m.sizes.length; i++) if (!m.sizes[i].soon) return i; return 0; };
  FW.blank = function (m) {
    return { home: m.name, size: FW.firstSize(m), layout: 0, look: 0, brick: false, series: FW.collections[m.collection].series, cabinet: 0, counter: 0, island: false, add: [], garage: false, vault: false };
  };

  /* The same choices as a web address, so a design can be saved, shared and opened again. */
  FW.toQuery = function (d) {
    var q = ['home=' + FW.slug(d.home), 'size=' + (d.size + 1)];
    if (d.layout) q.push('layout=' + (d.layout + 1));
    if (d.look) q.push('look=' + (d.look + 1));
    if (d.brick) q.push('brick=1');
    q.push('series=' + d.series.toLowerCase(), 'cabinets=' + (d.cabinet + 1), 'counter=' + (d.counter + 1));
    if (d.island) q.push('island=1');
    if (d.add.length) q.push('add=' + d.add.join('.'));
    if (d.garage) q.push('garage=1');
    if (d.vault) q.push('vault=1');
    return '?' + q.join('&');
  };
  FW.fromQuery = function (search) {
    var p = {};
    String(search || '').replace(/^\?/, '').split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) { try { p[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); } catch (e) {} } });
    var m = FW.find(p.home);
    if (!m) {
      var c = Object.keys(FW.collections).filter(function (k) { return FW.slug(k) === p.collection; })[0];
      m = c ? FW.find(FW.collections[c].start) : null;
    }
    if (!m) return null;
    var d = FW.blank(m);
    var pick = function (v, list) { var i = parseInt(v, 10) - 1; return i >= 0 && i < list.length ? i : -1; };
    var s = pick(p.size, m.sizes); if (s >= 0 && !m.sizes[s].soon) d.size = s;
    d.layout = Math.max(0, pick(p.layout, m.layouts));
    d.look = Math.max(0, pick(p.look, m.looks));
    Object.keys(FW.finishes).forEach(function (k) { if (k.toLowerCase() === p.series) d.series = k; });
    d.cabinet = Math.max(0, pick(p.cabinets, FW.finishes[d.series].cabinets));
    d.counter = Math.max(0, pick(p.counter, FW.finishes[d.series].counters));
    d.brick = p.brick === '1'; d.island = p.island === '1';
    d.add = FW.bolts.map(function (b) { return b.key; }).filter(function (k) { return (p.add || '').split('.').indexOf(k) >= 0; });
    d.garage = p.garage === '1' && m.collection === 'Cypress';
    d.vault = p.vault === '1' && m.name === 'Cloud Ranch';
    return d;
  };

  var pair = function (v) { return v == null ? null : Array.isArray(v) ? v : [v, v]; };
  FW.priceText = function (key) { var p = pair(FW.prices[key]); return !p ? 'Price to come' : p[0] === p[1] ? '+ ' + FW.usd(p[0]) : '+ ' + FW.usd(p[0]) + ' – ' + FW.usd(p[1]); };
  FW.sizeCost = function (m, s) { return s.price || [s.sqft * m.rate[0], s.sqft * m.rate[1]]; };
  FW.boltSqft = function (b, size) { return size.label === '18′ wide' ? b.sqftWide : b.sqft; };

  /* Everything the pages show about a design: rooms, square feet, estimate lines and totals. */
  FW.work = function (d) {
    var m = FW.find(d.home), size = m.sizes[d.size], layout = m.layouts[d.layout] || {}, fin = FW.finishes[d.series];
    var cab = fin.cabinets[d.cabinet], top = fin.counters[d.counter];
    var bolts = FW.bolts.filter(function (b) { return d.add.indexOf(b.key) >= 0; });
    var sum = function (k) { return bolts.reduce(function (a, b) { return a + b[k]; }, 0); };
    var addSqft = bolts.reduce(function (a, b) { return a + FW.boltSqft(b, size); }, 0);
    var beds = layout.beds || parseFloat(m.beds), baths = layout.baths || size.baths || parseFloat(m.baths);
    var base = FW.sizeCost(m, size), low = base[0], high = base[1], pending = [];
    var options = [], upgrade = d.series === 'Summit' && FW.collections[m.collection].series !== 'Summit';
    var finishes = d.series + ' Series: ' + cab.label + ', ' + top.label;
    if (upgrade) options.push([finishes, 'summit']);
    if (layout.price) options.push([layout.label, layout.price]);
    if (d.brick) options.push(['Brick facade', 'brick']);
    if (d.island) options.push(['Kitchen island', 'island']);
    bolts.forEach(function (b) { options.push([b.label + ' bolt-on', b.key]); });
    if (d.garage) options.push(['Panelized garage', 'garage']);
    if (d.vault) options.push(['Vaulted ceiling', 'vault']);
    var optionLines = options.map(function (o) {
      var p = pair(FW.prices[o[1]]);
      if (p) { low += p[0]; high += p[1]; } else pending.push(o[1] === 'summit' ? 'Summit Series finishes' : o[0]);
      return { label: o[0], value: FW.priceText(o[1]), soon: !p };
    });
    var lines = [{ label: m.name + (size.label ? ', ' + size.label : ''), value: FW.range(base) }];
    if (layout.label && !layout.price) lines.push({ label: layout.label, value: 'Included' });
    lines.push({ label: m.looks[d.look].label, value: 'Included' });
    if (!upgrade) lines.push({ label: finishes, value: 'Included' });
    if (m.collection === 'Aspen') lines.push({ label: '2-car garage', value: 'Included' });
    return {
      model: m, size: size, layout: layout, cabinet: cab, counter: top, bolts: bolts,
      look: m.looks[d.brick && m.brickLook >= 0 ? m.brickLook : d.look],
      beds: beds + sum('beds'), baths: baths + sum('baths'), sqft: size.sqft + addSqft,
      addBeds: sum('beds'), addBaths: sum('baths'), addSqft: addSqft,
      low: low, high: high, range: FW.range([low, high]), pending: pending,
      lines: lines.concat(optionLines),
      drawings: (layout.drawings || size.drawings || m.drawings.map(function (_, i) { return i; })).map(function (i) { return m.drawings[i]; })
    };
  };

  FW.remember = function (d) { try { window.localStorage.setItem('fwDesign', FW.toQuery(d)); } catch (e) {} };
  FW.recall = function () { try { return FW.fromQuery(window.localStorage.getItem('fwDesign')); } catch (e) { return null; } };
})(window.FW);
