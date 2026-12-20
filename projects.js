/*
  HOW TO EDIT THIS FILE
  =====================
  Every project on the site is one block between { and } below, in the order they appear on the site.

  - To change a text: edit the words between the quotes, e.g.  "text": "Your new text here",
    Keep the quotes and the comma at the end of the line.
  - To change an image: put the new image in the project's folder (e.g. img/seastra/)
    and change its path, e.g.  "src": "img/seastra/hero.webp"  ->  "src": "img/seastra/my-new-render.jpg"
  - To add an image to a section, copy one line like this inside "imgs": [ ... ]
        {"src": "img/seastra/renders-3.jpg", "cap": "My caption"},
    (every line ends with a comma except the last one in the list)
  - "dg" is the diagram that shows when the mouse is over the project on the homepage.
  - The order of the blocks is the order on the site: move a whole block to move a project.
  - "c" is the project's accent colour, "cat" is its filter (Professional, Master, Bachelor, Art),
    "tags" adds extra filters (Computational, Landscape).
  - Images: JPG or WebP, about 1800 px wide, under ~400 KB each.
  - INNESTO has its own page: edit innesto.html. Home and About texts are in index.html.

  After editing, open index.html in your browser to check. If a page turns blank,
  a quote or comma is probably missing near the line you changed.
*/
window.PROJECTS = [
 {
  "slug": "innesto",
  "name": "Innesto",
  "cat": "Master",
  "c": "#4e7a45",
  "place": "Ispra",
  "year": "2025–26",
  "sub": "Architecture as an ecotone · thesis",
  "tags": [
   "Landscape"
  ],
  "url": "innesto.html",
  "hero": {
   "src": "img/innesto/render-dusk.webp",
   "cap": ""
  },
  "dg": "img/innesto/water-strategy.webp"
 },
 {
  "slug": "seastra",
  "name": "Seastra",
  "cat": "Professional",
  "c": "#1a7a7a",
  "place": "Golem, Albania",
  "year": "2025–26",
  "sub": "Aparthotel by the Adriatic",
  "tags": [],
  "text": "Seastra is an aparthotel on the Adriatic coast at Golem, near Kavajë in Albania: about 42,000 m² on a 12,149 m² plot, organised in four buildings of up to 13 floors. Instead of one large block, the programme is broken into sculptural volumes whose stepped, softened forms take after the weathered rocks along the shore. Deep terraces shade the apartments and turn them towards the sea, stone-like façade modules give the buildings a natural texture, and built-in planters let vegetation grow along every edge. Between the buildings, pools and gardens form a shared courtyard.",
  "role": "I joined after the concept stage and worked on the Rhino and Revit models, the renders and visuals, and the façade mock-up pavilion: a full-scale test of the stone-textured 3D panels, glazing and built-in planters.",
  "facts": [
   [
    "Location",
    "Golem, Kavajë, Albania"
   ],
   [
    "Year",
    "2025–26"
   ],
   [
    "Size",
    "~42,000 m² on a 12,149 m² plot"
   ],
   [
    "Role",
    "Architectural team member"
   ]
  ],
  "hero": {
   "src": "img/seastra/hero.webp",
   "cap": "Terraced façade with planters"
  },
  "dg": "img/seastra/concept-4.webp",
  "sections": [
   {
    "title": "Concept: from plot to sculptural massing",
    "imgs": [
     {
      "src": "img/seastra/concept-1.webp",
      "cap": "Massing step 1"
     },
     {
      "src": "img/seastra/concept-2.webp",
      "cap": "Massing step 2"
     },
     {
      "src": "img/seastra/concept-3.webp",
      "cap": "Massing step 3"
     },
     {
      "src": "img/seastra/concept-4.webp",
      "cap": "Massing step 4"
     },
     {
      "src": "img/seastra/concept-5.webp",
      "cap": "Massing step 5"
     },
     {
      "src": "img/seastra/concept-6.webp",
      "cap": "Massing step 6"
     }
    ]
   },
   {
    "title": "Drawings from the Revit model",
    "imgs": [
     {
      "src": "img/seastra/drawings-revit-1.webp",
      "cap": "Ground floor plan"
     },
     {
      "src": "img/seastra/drawings-revit-2.webp",
      "cap": "Plan"
     },
     {
      "src": "img/seastra/drawings-revit-3.webp",
      "cap": "Elevation of the three buildings"
     }
    ]
   },
   {
    "title": "Renders",
    "imgs": [
     {
      "src": "img/seastra/renders-1.webp",
      "cap": "Terrace massing study"
     },
     {
      "src": "img/seastra/renders-2.webp",
      "cap": "Terrace massing study"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "centaurea",
  "name": "Centaurea",
  "cat": "Professional",
  "c": "#7a5ba6",
  "place": "Lake Liqeni i Thatë, Tirana",
  "year": "2025–26",
  "sub": "Biophilic residential development",
  "tags": [
   "Landscape"
  ],
  "text": "Centaurea is a biophilic residential development on the southern slopes near Lake Liqeni i Thatë in Tirana, with about 60,000 m² of homes on a 30,000 m² site. The buildings follow the slope so that every apartment faces south, towards the sun, the hills and the lake. The masterplan takes its geometry from the local Centaurea flower: buildings and stone paths follow Fibonacci spirals that meet in a central landscaped square with a community hub. The curved buildings combine textured plaster, wooden louvres and glazing, with generous balconies and greenery cascading from the terraces, while circulation and gardens on the north side keep the units private.",
  "role": "I designed the floor plans, contributed to the Rhino model on the sloping terrain, developed the diagrams of the radial, Fibonacci-based masterplan and orientation, drew façade and balcony details, and created the Enscape visualisations.",
  "facts": [
   [
    "Location",
    "Lake Liqeni i Thatë, Tirana"
   ],
   [
    "Year",
    "2025–26"
   ],
   [
    "Site / GFA",
    "~30,000 m² / ~60,000 m²"
   ],
   [
    "Role",
    "Architectural team member"
   ]
  ],
  "hero": {
   "src": "img/centaurea/hero.webp",
   "cap": "Curved terraces with cascading greenery"
  },
  "dg": "img/centaurea/concept-2.webp",
  "sections": [
   {
    "title": "Concept: six steps from plot to masterplan",
    "imgs": [
     {
      "src": "img/centaurea/concept-1.webp",
      "cap": "Plot boundary"
     },
     {
      "src": "img/centaurea/concept-2.webp",
      "cap": "Inspiration"
     },
     {
      "src": "img/centaurea/concept-3.webp",
      "cap": "Mass extrusion"
     },
     {
      "src": "img/centaurea/concept-4.webp",
      "cap": "Programme"
     },
     {
      "src": "img/centaurea/concept-5.webp",
      "cap": "Shaped by light and context"
     },
     {
      "src": "img/centaurea/concept-6.webp",
      "cap": "Façade"
     }
    ]
   },
   {
    "title": "Diagrams and plans",
    "imgs": [
     {
      "src": "img/centaurea/diagrams-plans-1.webp",
      "cap": "Exploded diagram of the levels"
     },
     {
      "src": "img/centaurea/diagrams-plans-2.webp",
      "cap": "Fibonacci spirals and orientation strategy"
     },
     {
      "src": "img/centaurea/diagrams-plans-3.webp",
      "cap": "Typical floor plan, building A"
     },
     {
      "src": "img/centaurea/diagrams-plans-4.webp",
      "cap": "Typical floor plan, building B"
     }
    ]
   },
   {
    "title": "Terraces, gardens and streets",
    "imgs": [
     {
      "src": "img/centaurea/terraces-gardens-1.webp",
      "cap": "Terraces stepping down the slope"
     },
     {
      "src": "img/centaurea/terraces-gardens-2.webp",
      "cap": "Gardens between the buildings"
     },
     {
      "src": "img/centaurea/terraces-gardens-3.webp",
      "cap": "Garden passage"
     },
     {
      "src": "img/centaurea/terraces-gardens-4.webp",
      "cap": "Residential garden"
     },
     {
      "src": "img/centaurea/terraces-gardens-5.webp",
      "cap": "Courtyard steps"
     },
     {
      "src": "img/centaurea/terraces-gardens-6.webp",
      "cap": "Pedestrian street between the buildings"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "faliraya",
  "name": "Faliraya",
  "cat": "Professional",
  "c": "#a0651e",
  "place": "Qyteti Studenti, Tirana",
  "year": "2025–26",
  "sub": "Residential complex",
  "tags": [],
  "text": "Faliraya is a residential complex of about 34,000 m² on a 4,587 m² plot in the Qyteti Studenti district of Tirana. The brief asked for two buildings with a mix of one-, two- and three-bedroom flats, shops and a supermarket at street level, and two underground parking floors. The concept comes from the skifter, a bird of precise, directional flight: the two volumes of different heights read as a pair of wings, with carved, stepped massing that catches light and opens views to the city. The banded façades refer to Illyrian Cyclopean masonry, shared by the Balkans and Puglia, and abstract the logic of feathers in warm stone tones.",
  "role": "I designed the floor plans and unit layouts, contributed to the Rhino model of the stepped massing and banded façade, developed the concept diagrams and façade details, and created the Enscape visualisations, refined with AI.",
  "facts": [
   [
    "Location",
    "Qyteti Studenti, Tirana"
   ],
   [
    "Year",
    "2025–26"
   ],
   [
    "Size",
    "~34,000 m² on a 4,587 m² plot"
   ],
   [
    "Role",
    "Architectural team member"
   ]
  ],
  "hero": {
   "src": "img/faliraya/hero.webp",
   "cap": "The two wings in the evening light"
  },
  "dg": "img/faliraya/concept-4.webp",
  "sections": [
   {
    "title": "Concept: six steps from plot to façade",
    "imgs": [
     {
      "src": "img/faliraya/concept-1.webp",
      "cap": "Context analysis"
     },
     {
      "src": "img/faliraya/concept-2.webp",
      "cap": "Mass extrusion"
     },
     {
      "src": "img/faliraya/concept-3.webp",
      "cap": "Shaped by light and context"
     },
     {
      "src": "img/faliraya/concept-4.webp",
      "cap": "Stepped green terraces"
     },
     {
      "src": "img/faliraya/concept-5.webp",
      "cap": "Programme"
     },
     {
      "src": "img/faliraya/concept-6.webp",
      "cap": "Façade"
     }
    ]
   },
   {
    "title": "Plan, section and levels",
    "imgs": [
     {
      "src": "img/faliraya/plan-section-1.webp",
      "cap": "Exploded levels with the unit mix, from level −1 to level 24"
     }
    ]
   },
   {
    "title": "Renders",
    "imgs": [
     {
      "src": "img/faliraya/renders-1.webp",
      "cap": "The towers from the street"
     },
     {
      "src": "img/faliraya/renders-2.webp",
      "cap": "Banded façade among the vegetation"
     },
     {
      "src": "img/faliraya/renders-3.webp",
      "cap": "Apartment interior with loggia"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "karstia",
  "name": "Karstia",
  "cat": "Professional",
  "c": "#8a6d3b",
  "place": "Tirana",
  "year": "2025–26",
  "sub": "Residential tower",
  "tags": [
   "Computational"
  ],
  "text": "Karstia is a residential tower of about 6,240 m² on a compact plot of around 1,600 m² in Tirana, with shops at ground level, one- and two-bedroom apartments above and up to three underground parking floors. The concept comes from the karst landscape of Mount Dajti, where water has carved fractures, grooves and cavities into the limestone. The design does not copy this terrain but abstracts it: the tower is a composition of elongated limestone elements of different heights and depths, balancing solid surfaces, recessed glazing and planted cavities, from which Mediterranean vegetation grows like plants in natural rock.",
  "role": "I developed the concept diagrams and tested the design with the daylight and structural analysis apps I built.",
  "facts": [
   [
    "Location",
    "Tirana, Albania"
   ],
   [
    "Year",
    "2025–26"
   ],
   [
    "Size",
    "~6,240 m² on a ~1,600 m² plot"
   ],
   [
    "Role",
    "Architectural team member"
   ]
  ],
  "hero": {
   "src": "img/karstia/hero.webp",
   "cap": "The tower from the street"
  },
  "dg": "img/karstia/concept-4.webp",
  "sections": [
   {
    "title": "Concept: six steps from site to landscape",
    "imgs": [
     {
      "src": "img/karstia/concept-1.webp",
      "cap": "Site definition: plot boundary and buildable area"
     },
     {
      "src": "img/karstia/concept-2.webp",
      "cap": "Initial massing: vertical extrusion"
     },
     {
      "src": "img/karstia/concept-3.webp",
      "cap": "Geological inspiration: the language of erosion"
     },
     {
      "src": "img/karstia/concept-4.webp",
      "cap": "Massing articulation: shifting volumes, terraces and loggias"
     },
     {
      "src": "img/karstia/concept-5.webp",
      "cap": "Sculptural façade: vertical rhythm and material depth"
     },
     {
      "src": "img/karstia/concept-6.webp",
      "cap": "Integrated landscape: façade greenery and a playful ground level"
     }
    ]
   },
   {
    "title": "Daylight analysis and renders",
    "imgs": [
     {
      "src": "img/karstia/daylight-analysis-1.webp",
      "cap": "Direct sun hours per level, tested with my daylight app"
     },
     {
      "src": "img/karstia/daylight-analysis-2.webp",
      "cap": "Sculptural façade with integrated planters"
     },
     {
      "src": "img/karstia/daylight-analysis-3.webp",
      "cap": "Courtyard garden at the foot of the tower"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "porta-verde",
  "name": "Porta Verde",
  "cat": "Master",
  "c": "#3e6e73",
  "place": "Milan",
  "year": "2023–24",
  "sub": "Sustainable building technologies",
  "tags": [
   "Landscape"
  ],
  "text": "Porta Verde was developed by a team of eleven in the Sustainable Building Technologies course, integrated with Architectural Design. The aim was to reimagine an existing building in Milan through sustainable and energy-efficient strategies, refined over four presentations that combined environmental performance with form and function. The form was hollowed out to open the ground floor, terraces were shaped by shadow analysis, and a roof court was added for food production. A new timber structure, uncommon in Milan, was chosen for its renewable nature and warmth, together with shading systems and thermal buffers that adapt to the seasons.",
  "role": "I worked on form finding and massing, and ran the daylight analysis in ClimateStudio to balance solar gains in winter against overheating in summer.",
  "facts": [
   [
    "Location",
    "Milan, Italy"
   ],
   [
    "Year",
    "2023–24"
   ],
   [
    "Program",
    "SBT + Architecture Design"
   ],
   [
    "Team",
    "Group of 11"
   ]
  ],
  "hero": {
   "src": "img/porta-verde/hero.webp",
   "cap": "The glass and timber building from the street"
  },
  "dg": "img/porta-verde/form-finding-5.webp",
  "sections": [
   {
    "title": "Form finding in seven steps",
    "imgs": [
     {
      "src": "img/porta-verde/form-finding-1.webp",
      "cap": "Step 1"
     },
     {
      "src": "img/porta-verde/form-finding-2.webp",
      "cap": "Step 2"
     },
     {
      "src": "img/porta-verde/form-finding-3.webp",
      "cap": "Step 3"
     },
     {
      "src": "img/porta-verde/form-finding-4.webp",
      "cap": "Step 4"
     },
     {
      "src": "img/porta-verde/form-finding-5.webp",
      "cap": "Step 5"
     },
     {
      "src": "img/porta-verde/form-finding-6.webp",
      "cap": "Step 6"
     },
     {
      "src": "img/porta-verde/form-finding-7.webp",
      "cap": "Step 7"
     },
     {
      "src": "img/porta-verde/form-finding-8.webp",
      "cap": "Mass optioneering: ten options tested for solar exposure"
     }
    ]
   },
   {
    "title": "Plans and landscape",
    "imgs": [
     {
      "src": "img/porta-verde/plans-landscape-1.webp",
      "cap": "Ground floor plan"
     },
     {
      "src": "img/porta-verde/plans-landscape-2.webp",
      "cap": "Third floor plan"
     },
     {
      "src": "img/porta-verde/plans-landscape-3.webp",
      "cap": "Site plan"
     },
     {
      "src": "img/porta-verde/plans-landscape-4.webp",
      "cap": "Landscape plan"
     }
    ]
   },
   {
    "title": "Solar studies, daylight and shading",
    "imgs": [
     {
      "src": "img/porta-verde/solar-studies-1.webp",
      "cap": "Solar study, December–February"
     },
     {
      "src": "img/porta-verde/solar-studies-2.webp",
      "cap": "Solar study, June–August"
     },
     {
      "src": "img/porta-verde/solar-studies-3.webp",
      "cap": "Daylight before and after the shading (ClimateStudio)"
     },
     {
      "src": "img/porta-verde/solar-studies-4.webp",
      "cap": "Shading optioneering"
     }
    ]
   },
   {
    "title": "Passive and active strategies",
    "imgs": [
     {
      "src": "img/porta-verde/passive-active-1.webp",
      "cap": "Summer"
     },
     {
      "src": "img/porta-verde/passive-active-2.webp",
      "cap": "Winter"
     },
     {
      "src": "img/porta-verde/passive-active-3.webp",
      "cap": "Mid-season"
     }
    ]
   },
   {
    "title": "Timber structure and details",
    "imgs": [
     {
      "src": "img/porta-verde/timber-structure-1.webp",
      "cap": "Timber structural model"
     },
     {
      "src": "img/porta-verde/timber-structure-2.webp",
      "cap": "Bridge section"
     },
     {
      "src": "img/porta-verde/timber-structure-3.webp",
      "cap": "Blow-up of the existing building"
     },
     {
      "src": "img/porta-verde/timber-structure-4.webp",
      "cap": "Wall section"
     }
    ]
   },
   {
    "title": "Renders",
    "imgs": [
     {
      "src": "img/porta-verde/renders-1.webp",
      "cap": "Render from the entrance"
     },
     {
      "src": "img/porta-verde/renders-2.webp",
      "cap": "Workshop area under the timber roof"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "koi-no-michi",
  "name": "Koi no Michi",
  "cat": "Master",
  "c": "#3b4ba8",
  "place": "Sendai, Japan",
  "year": "2023–24",
  "sub": "Parametric pavilion · Computational design project",
  "tags": [
   "Computational"
  ],
  "text": "Koi no Michi is a pavilion for Sendai, Japan, designed in the Design Optioneering course with Grasshopper as the main tool. The team explored how Japanese cultural elements could become a dynamic architectural form: the symbolism of the koi, kigumi timber joinery and natural flow patterns. Windrose, solar radiation and catenary studies informed the geometry, while parametric seating and adaptive shading respond to the climate. Plugins such as Ladybug, Kangaroo, Weaverbird, Lunchbox and Pufferfish supported environmental analysis, physics-based form finding and mesh patterns inspired by koi scales.",
  "role": "Concept, computational design and execution: climate analysis, parametric refinement of the seating, structural optimisation and scripting of the adaptive shading in Grasshopper.",
  "facts": [
   [
    "Location",
    "Sendai, Japan"
   ],
   [
    "Year",
    "2023–24"
   ],
   [
    "Program",
    "Design Optioneering"
   ],
   [
    "Tools",
    "Rhino · Grasshopper"
   ]
  ],
  "hero": {
   "src": "img/koi-no-michi/hero.webp",
   "cap": "The pavilion: a koi path in timber"
  },
  "dg": "img/koi-no-michi/model-acoustic-2.webp",
  "sections": [
   {
    "title": "Parametric logic: cells, seats and structure",
    "imgs": [
     {
      "src": "img/koi-no-michi/parametric-logic-1.webp",
      "cap": "Cube logic: hollow box, glass surface, pyramid"
     },
     {
      "src": "img/koi-no-michi/parametric-logic-2.webp",
      "cap": "Cell generation: edges, points and surfaces"
     },
     {
      "src": "img/koi-no-michi/parametric-logic-3.webp",
      "cap": "Shading pattern studies"
     },
     {
      "src": "img/koi-no-michi/parametric-logic-4.webp",
      "cap": "Seat module and joint details"
     },
     {
      "src": "img/koi-no-michi/parametric-logic-5.webp",
      "cap": "Scenarios: daily use and events"
     },
     {
      "src": "img/koi-no-michi/parametric-logic-6.webp",
      "cap": "Kigumi-inspired joint"
     }
    ]
   },
   {
    "title": "Model and acoustic simulation",
    "imgs": [
     {
      "src": "img/koi-no-michi/model-acoustic-1.webp",
      "cap": "Render of the pavilion"
     },
     {
      "src": "img/koi-no-michi/model-acoustic-2.webp",
      "cap": "Acoustic simulation in Grasshopper"
     },
     {
      "src": "img/koi-no-michi/model-acoustic-3.webp",
      "cap": "Acoustic simulation in Grasshopper"
     },
     {
      "src": "img/koi-no-michi/model-acoustic-4.webp",
      "cap": "Acoustic simulation in Grasshopper"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "daylight-slab-analyzer",
  "name": "Daylight Slab Analyzer",
  "cat": "Professional",
  "c": "#9a4f15",
  "place": "Online app",
  "year": "2026",
  "sub": "Computational design tool",
  "tags": [
   "Computational"
  ],
  "text": "An online app that reads a Rhino model and returns floor-by-floor daylight, sunlight and solar-radiation maps, so façades, openings and layouts can be adjusted on evidence rather than intuition.",
  "role": "",
  "facts": [
   [
    "Type",
    "Online app (runs in the browser)"
   ],
   [
    "Input",
    "Rhino model"
   ]
  ],
  "hero": {
   "src": "img/daylight-slab-analyzer/hero.webp",
   "cap": "One-page summary of the app"
  },
  "dg": "img/daylight-slab-analyzer/diagram.webp",
  "sections": [],
  "contain": true,
  "gallery": false
 },
 {
  "slug": "structural-weak-point-analyzer",
  "name": "Structural Weak-Point Analyzer",
  "cat": "Professional",
  "c": "#9a4f15",
  "place": "Online app",
  "year": "2026",
  "sub": "Computational design tool",
  "tags": [
   "Computational"
  ],
  "text": "An online app that reads an architectural Rhino model, checks the reinforced-concrete structure it implies against the Eurocodes, shows where it is weak and proposes an improved structure.",
  "role": "",
  "facts": [
   [
    "Type",
    "Online app (runs in the browser)"
   ],
   [
    "Input",
    "Rhino model"
   ]
  ],
  "hero": {
   "src": "img/structural-weak-point-analyzer/hero.webp",
   "cap": "One-page summary of the app"
  },
  "dg": "img/structural-weak-point-analyzer/diagram.webp",
  "sections": [],
  "contain": true,
  "gallery": false
 },
 {
  "slug": "maison-macaya",
  "name": "Maison Macaya",
  "cat": "Professional",
  "c": "#b5562a",
  "place": "Paris",
  "year": "2025–26",
  "sub": "Extension and vertical expansion",
  "tags": [
   "Computational"
  ],
  "text": "The project extends and partly raises a single-family house on rue des Belles Vues in Paris. The existing house is attached to a taller building on one side, while its garage meets a low construction on the other. A continuous folded roof recomposes these different heights, rising from the low garage side towards the taller neighbour and staying within the 9 m ridge and 6 m eaves limits of the local PLUi. The new rear extension is wrapped in a perforated Corten steel mesh, a “filter pavilion” that gives the house a new, light façade while the floors and roof are built in cross-laminated timber.",
  "role": "I built the complete 3D model and prepared the PCMI permit set. In Rhino and Grasshopper I developed the parametric workflows for the folded roof and the Corten façade, plus the analytical diagrams and PLUi zoning graphics.",
  "facts": [
   [
    "Location",
    "Paris, France"
   ],
   [
    "Year",
    "2025–26"
   ],
   [
    "Type",
    "Single-family house"
   ],
   [
    "Role",
    "Architectural team member"
   ]
  ],
  "hero": {
   "src": "img/maison-macaya/hero.webp",
   "cap": "North façade with the perforated Corten filter pavilion"
  },
  "dg": "img/maison-macaya/context-volume-1.webp",
  "sections": [
   {
    "title": "Context and volume",
    "imgs": [
     {
      "src": "img/maison-macaya/context-volume-1.webp",
      "cap": "Volume studies: the sloped roof recomposes the heights of the neighbours"
     },
     {
      "src": "img/maison-macaya/context-volume-2.webp",
      "cap": "The existing house from the garden"
     },
     {
      "src": "img/maison-macaya/context-volume-3.webp",
      "cap": "Rue des Belles Vues"
     },
     {
      "src": "img/maison-macaya/context-volume-4.webp",
      "cap": "Neighbouring buildings along the street"
     },
     {
      "src": "img/maison-macaya/context-volume-5.webp",
      "cap": "Urban insertion and height analysis for the PLUi"
     }
    ]
   },
   {
    "title": "Permit drawings",
    "imgs": [
     {
      "src": "img/maison-macaya/permit-drawings-1.webp",
      "cap": "PCMI permit set: plans and elevations"
     },
     {
      "src": "img/maison-macaya/permit-drawings-2.webp",
      "cap": "PCMI permit set: section"
     },
     {
      "src": "img/maison-macaya/permit-drawings-3.webp",
      "cap": "Detail of the perforated Corten panels"
     }
    ]
   },
   {
    "title": "Interiors",
    "imgs": [
     {
      "src": "img/maison-macaya/interiors-1.webp",
      "cap": "Bedroom behind the perforated Corten screen"
     },
     {
      "src": "img/maison-macaya/interiors-2.webp",
      "cap": "Living and dining space under the folded roof"
     },
     {
      "src": "img/maison-macaya/interiors-3.webp",
      "cap": "Kitchen and library wall"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "nodo-bovisa",
  "name": "Nodo Bovisa",
  "cat": "Master",
  "c": "#2d6ca3",
  "place": "Bovisa, Milan",
  "year": "2023–24",
  "sub": "Urban regeneration",
  "tags": [
   "Landscape"
  ],
  "text": "This project revitalises the Nodo Bovisa district in Milan as part of the Reinventing Cities programme for sustainable urban development. The main problem was the disconnection between the eastern and western parts of the district. Using the Integrated Modification Methodology, the team analysed the area layer by layer and defined six design ordering principles that prioritise walkability, reduce car traffic and encourage community life through courtyards and plazas. The masterplan combines sustainable mobility with housing, commerce and public spaces, built in cross-laminated timber with triple glazing and rainwater reuse, aiming for a zero-emission hub.",
  "role": "My contribution focused on the site analysis: identifying the urban voids and missing functions, and proposing how to bridge them and improve accessibility.",
  "facts": [
   [
    "Location",
    "Bovisa, Milan"
   ],
   [
    "Year",
    "2023–24"
   ],
   [
    "Program",
    "Sustainable Multidisciplinary Design"
   ],
   [
    "Team",
    "Group project"
   ]
  ],
  "hero": {
   "src": "img/nodo-bovisa/hero.webp",
   "cap": "Masterplan of the Nodo Bovisa extension"
  },
  "dg": "img/nodo-bovisa/design-ordering-5.webp",
  "sections": [
   {
    "title": "IMM site analysis",
    "imgs": [
     {
      "src": "img/nodo-bovisa/imm-site-1.webp",
      "cap": "Horizontal investigation: land use"
     },
     {
      "src": "img/nodo-bovisa/imm-site-2.webp",
      "cap": "Built density"
     },
     {
      "src": "img/nodo-bovisa/imm-site-3.webp",
      "cap": "Urban volumes"
     },
     {
      "src": "img/nodo-bovisa/imm-site-4.webp",
      "cap": "Activity hotspots"
     },
     {
      "src": "img/nodo-bovisa/imm-site-5.webp",
      "cap": "Missing functions"
     },
     {
      "src": "img/nodo-bovisa/imm-site-6.webp",
      "cap": "The east–west disconnection"
     }
    ]
   },
   {
    "title": "Design ordering principles",
    "imgs": [
     {
      "src": "img/nodo-bovisa/design-ordering-1.webp",
      "cap": "Access to public transport"
     },
     {
      "src": "img/nodo-bovisa/design-ordering-2.webp",
      "cap": "Mobility hub"
     },
     {
      "src": "img/nodo-bovisa/design-ordering-3.webp",
      "cap": "Community services"
     },
     {
      "src": "img/nodo-bovisa/design-ordering-4.webp",
      "cap": "Central axis"
     },
     {
      "src": "img/nodo-bovisa/design-ordering-5.webp",
      "cap": "Green corridor"
     },
     {
      "src": "img/nodo-bovisa/design-ordering-6.webp",
      "cap": "Pedestrian bridge"
     }
    ]
   },
   {
    "title": "Masterplan and buildings",
    "imgs": [
     {
      "src": "img/nodo-bovisa/masterplan-buildings-1.webp",
      "cap": "Masterplan and section"
     },
     {
      "src": "img/nodo-bovisa/masterplan-buildings-2.webp",
      "cap": "Solar path study"
     },
     {
      "src": "img/nodo-bovisa/masterplan-buildings-3.webp",
      "cap": "Accessibility"
     },
     {
      "src": "img/nodo-bovisa/masterplan-buildings-4.webp",
      "cap": "Towers: renders and details"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "green-oasis",
  "name": "Green Oasis",
  "cat": "Master",
  "c": "#677625",
  "place": "San Cristoforo, Milan",
  "year": "2023–24",
  "sub": "Urban design and building renovation",
  "tags": [
   "Landscape"
  ],
  "text": "In the Urban Design Studio, our group developed a masterplan for the regeneration of San Cristoforo, a district of Milan with a strong transport network and existing green corridors. The plan renatures the area with pedestrian and cycling paths, a multimodal transport hub, diverse housing and large green spaces that reduce the urban heat island and become places to meet. A central spine links the public and more private parts of the site. At its heart, the Green Oasis is a community-gardening hub that encourages social inclusion and sustainable living, while the renovation studio reworked an existing building to host it.",
  "role": "Urban concept design, visuals and renders, building details and diagrams.",
  "facts": [
   [
    "Location",
    "San Cristoforo, Milan"
   ],
   [
    "Year",
    "2023–24"
   ],
   [
    "Program",
    "Urban Design + Renovation Studio"
   ],
   [
    "Team",
    "Group project"
   ]
  ],
  "hero": {
   "src": "img/green-oasis/hero.webp",
   "cap": "The renovated building and its new square"
  },
  "dg": "img/green-oasis/building-renovation-2.webp",
  "sections": [
   {
    "title": "Strategies and masterplan",
    "imgs": [
     {
      "src": "img/green-oasis/strategies-masterplan-1.webp",
      "cap": "Masterplan with the landscape programme"
     },
     {
      "src": "img/green-oasis/strategies-masterplan-2.webp",
      "cap": "Strategy diagrams: flows and connections"
     },
     {
      "src": "img/green-oasis/strategies-masterplan-3.webp",
      "cap": "Landscape layers"
     },
     {
      "src": "img/green-oasis/strategies-masterplan-4.webp",
      "cap": "Playground, orchard, gardens and market"
     },
     {
      "src": "img/green-oasis/strategies-masterplan-5.webp",
      "cap": "Sport area, wetland and adventure park"
     }
    ]
   },
   {
    "title": "Building renovation",
    "imgs": [
     {
      "src": "img/green-oasis/building-renovation-1.webp",
      "cap": "The renovated building, site plan"
     },
     {
      "src": "img/green-oasis/building-renovation-2.webp",
      "cap": "Exploded layers of the new façade"
     },
     {
      "src": "img/green-oasis/building-renovation-3.webp",
      "cap": "Incremental apartments"
     },
     {
      "src": "img/green-oasis/building-renovation-4.webp",
      "cap": "Rainwater strategy"
     },
     {
      "src": "img/green-oasis/building-renovation-5.webp",
      "cap": "Ventilation strategy"
     },
     {
      "src": "img/green-oasis/building-renovation-6.webp",
      "cap": "Solar strategy"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "homemorph",
  "name": "HomeMorph",
  "cat": "Master",
  "c": "#9c3f78",
  "place": "Virtual world",
  "year": "2024–25",
  "sub": "Interactive VR apartment",
  "tags": [
   "Computational"
  ],
  "text": "HomeMorph uses virtual reality to test an interactive apartment prototype. In a realistic virtual environment, users grab and move furniture with hand gestures or controllers, change wall materials in real time from floating colour and texture palettes, and move through the rooms by teleporting, which keeps navigation comfortable. A scene management panel switches between saved furniture layouts and wall finishes, and world-space buttons make the controls intuitive. The project ran from a Revit model to a Unity application with Meta XR, organised from the start with a Gantt chart that divided the tasks and kept the team on schedule.",
  "role": "I built the apartment model for the VR application and made the diagrams and the presentation.",
  "facts": [
   [
    "Location",
    "Virtual world"
   ],
   [
    "Year",
    "2024–25"
   ],
   [
    "Program",
    "VR/AR for Engineering Design"
   ],
   [
    "Tools",
    "Revit · Unity · Meta XR"
   ]
  ],
  "hero": {
   "src": "img/homemorph/hero.webp",
   "cap": "Moving furniture with hand gestures in VR"
  },
  "dg": "img/homemorph/revit-model-1.webp",
  "sections": [
   {
    "title": "From Revit model to XR interaction",
    "imgs": [
     {
      "src": "img/homemorph/revit-model-1.webp",
      "cap": "The apartment modelled in Revit"
     },
     {
      "src": "img/homemorph/revit-model-2.webp",
      "cap": "From FBX model to XR interface"
     },
     {
      "src": "img/homemorph/revit-model-3.webp",
      "cap": "Scene set-up and scripts in Unity"
     },
     {
      "src": "img/homemorph/revit-model-4.webp",
      "cap": "Testing the interaction"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "iranmall",
  "name": "IranMall Amphitheater",
  "cat": "Professional",
  "c": "#5c6670",
  "place": "Iran Mall, Tehran",
  "year": "2020",
  "sub": "Steel structure, internship project",
  "tags": [],
  "text": "Iran Mall lies between Tehran and Karaj, next to Chitgar Lake, and in 2021 was the largest shopping mall in the world. Besides shopping, it holds an exhibition centre, sports facilities, a book garden and, still under construction, a concert hall and a hotel. I joined the project in October 2020 as a part-time intern, working with a team of architects and engineers on the steel structure of the amphitheater. A valuable part of the internship was working on site: observing the existing structure and the construction in progress made it much easier to draw accurate as-built details.",
  "role": "I drew the construction details of the amphitheater in AutoCAD.",
  "facts": [
   [
    "Location",
    "Iran Mall, Tehran"
   ],
   [
    "Year",
    "2020"
   ],
   [
    "Company",
    "Alumgostar"
   ],
   [
    "Role",
    "Intern"
   ]
  ],
  "hero": {
   "src": "img/iranmall/hero.webp",
   "cap": "The amphitheater structure"
  },
  "dg": "img/iranmall/structure-connection-1.webp",
  "sections": [
   {
    "title": "Structure and connection details",
    "imgs": [
     {
      "src": "img/iranmall/structure-connection-1.webp",
      "cap": "Structure and connection details, drawn in AutoCAD"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "baran-villa",
  "name": "Baran Villa Complex",
  "cat": "Professional",
  "c": "#4a6f8a",
  "place": "Farashkola, Mazandaran",
  "year": "2021",
  "sub": "Built villas by the Caspian Sea",
  "tags": [],
  "text": "The Baran villa complex is in Farashkola, a small coastal town near Royan in Mazandaran, between the Caspian Sea to the north and the Royan Forest to the south. The 140-hectare site has room for 20 properties; construction started in 2020 and six villas have been built so far. The complex will also offer a playground, a sports club with volleyball, football and basketball pitches, a pool and gardening facilities. The villas come in three types, ordered by cost: Type I is the most economical and Type III the most luxurious. I started as a 3D modeller, making the renders and animations, and was then given the design of the villas.",
  "role": "I designed the villas.",
  "facts": [
   [
    "Location",
    "Farashkola, Mazandaran"
   ],
   [
    "Year",
    "2021"
   ],
   [
    "Site",
    "140 ha, 20 properties"
   ],
   [
    "Role",
    "Junior architect"
   ]
  ],
  "hero": {
   "src": "img/baran-villa/hero.webp",
   "cap": "Villa type I"
  },
  "dg": null,
  "sections": [],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "vanak-center",
  "name": "Vanak Center",
  "cat": "Bachelor",
  "c": "#5e6064",
  "place": "Vanak Square, Tehran",
  "year": "2019",
  "sub": "Mixed-use complex",
  "tags": [],
  "text": "The site lies on the northwest side of Vanak Square in Tehran, a busy landmark surrounded by offices, shops and a large taxi station. The brief asked for a complex of about 22,000 m² combining residential, office, commercial and cultural uses. A residential tower with three unit modules, from 40 to 90 m², rises above a base that holds the cultural and commercial programme: workshop, amphitheater, gallery, restaurant, bookstore and shops. Between the two, a town square brings life to the neighbourhood. In the second semester, the project was developed in a team of two into full structural, mechanical and electrical documents.",
  "role": "",
  "facts": [
   [
    "Location",
    "Vanak Square, Tehran"
   ],
   [
    "Year",
    "2019"
   ],
   [
    "Program",
    "Residential, office, cultural"
   ],
   [
    "Team",
    "Individual, then group"
   ]
  ],
  "hero": {
   "src": "img/vanak-center/hero.webp",
   "cap": "The tower and its base from the square"
  },
  "dg": "img/vanak-center/site-programme-4.webp",
  "sections": [
   {
    "title": "Site, programme and massing",
    "imgs": [
     {
      "src": "img/vanak-center/site-programme-1.webp",
      "cap": "Tower modules and typical plans"
     },
     {
      "src": "img/vanak-center/site-programme-2.webp",
      "cap": "The site around Vanak Square"
     },
     {
      "src": "img/vanak-center/site-programme-3.webp",
      "cap": "Site and programme layers"
     },
     {
      "src": "img/vanak-center/site-programme-4.webp",
      "cap": "Massing process"
     }
    ]
   },
   {
    "title": "Section and building services",
    "imgs": [
     {
      "src": "img/vanak-center/section-building-1.webp",
      "cap": "Section through the tower, the base and the square, with the sustainable strategies"
     },
     {
      "src": "img/vanak-center/section-building-2.webp",
      "cap": "Sprinkler plan, parking floor −4"
     },
     {
      "src": "img/vanak-center/section-building-3.webp",
      "cap": "Flow diagrams: air conditioning, water, heating and cooling, rainwater drainage"
     }
    ]
   },
   {
    "title": "Steel frame and details",
    "imgs": [
     {
      "src": "img/vanak-center/steel-frame-1.webp",
      "cap": "Steel frame: columns, beams and foundation"
     },
     {
      "src": "img/vanak-center/steel-frame-2.webp",
      "cap": "Beam–column connection detail"
     },
     {
      "src": "img/vanak-center/steel-frame-3.webp",
      "cap": "Column reinforcement detail"
     },
     {
      "src": "img/vanak-center/steel-frame-4.webp",
      "cap": "Foundation plan of blocks A, B and C"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "hovering-complex",
  "name": "Hovering Complex",
  "cat": "Bachelor",
  "c": "#94653f",
  "place": "Evin, Tehran",
  "year": "2018",
  "sub": "Residential complex",
  "tags": [],
  "text": "The site, about 1,500 m², is in Evin, one of Tehran’s recreational areas thanks to its river, between a school, a future development, a garden and Arabi Street. The complex is built from small 8 × 8 m cubes that echo the fine grain of the neighbourhood. Studios, one-storey and two-storey units suit both single people and families, and the modular plan can be adapted as residents wish. The main aim was to give every unit light, views and its own open, green space, and to step back from the street to create public open space where people of all ages can meet.",
  "role": "",
  "facts": [
   [
    "Location",
    "Evin, Tehran"
   ],
   [
    "Year",
    "2018"
   ],
   [
    "Site",
    "1,500 m²"
   ],
   [
    "Team",
    "Individual project"
   ]
  ],
  "hero": {
   "src": "img/hovering-complex/hero.webp",
   "cap": "The terraced complex from the street"
  },
  "dg": "img/hovering-complex/site-concept-1.webp",
  "sections": [
   {
    "title": "Site and concept",
    "imgs": [
     {
      "src": "img/hovering-complex/site-concept-1.webp",
      "cap": "Site analysis"
     },
     {
      "src": "img/hovering-complex/site-concept-2.webp",
      "cap": "Site information"
     },
     {
      "src": "img/hovering-complex/site-concept-3.webp",
      "cap": "Concept: how the volumes step"
     },
     {
      "src": "img/hovering-complex/site-concept-4.webp",
      "cap": "Terraces"
     }
    ]
   },
   {
    "title": "Unit types, modules and plans",
    "imgs": [
     {
      "src": "img/hovering-complex/unit-types-1.webp",
      "cap": "Floor plans of the unit types"
     },
     {
      "src": "img/hovering-complex/unit-types-2.webp",
      "cap": "The five modules"
     },
     {
      "src": "img/hovering-complex/unit-types-3.webp",
      "cap": "How the modules stack, level by level"
     },
     {
      "src": "img/hovering-complex/unit-types-4.webp",
      "cap": "Basement parking plan"
     },
     {
      "src": "img/hovering-complex/unit-types-5.webp",
      "cap": "Ground floor plan"
     }
    ]
   },
   {
    "title": "Section and interiors",
    "imgs": [
     {
      "src": "img/hovering-complex/section-interiors-1.webp",
      "cap": "Section through the complex"
     },
     {
      "src": "img/hovering-complex/section-interiors-2.webp",
      "cap": "Ground floor"
     },
     {
      "src": "img/hovering-complex/section-interiors-3.webp",
      "cap": "Interior"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "petit-apartment",
  "name": "Petit Apartment",
  "cat": "Bachelor",
  "c": "#4f7575",
  "place": "Evin, Tehran",
  "year": "2018",
  "sub": "Four-unit family house",
  "tags": [],
  "text": "For our first residential design, we were asked to design a four-unit building for our own families, with a scenario for how it might change over time. The 550 m² site in Evin, north Tehran, came with a 60:40 ratio of built to open space, a height limit and three existing trees that had to be preserved. In a neighbourhood where low old houses are being replaced by tall buildings with no identity, the design draws on local elements such as the division of space, materials and the relationship between open, semi-open and closed spaces. Two duplex units and a workspace can later become separate homes for the children.",
  "role": "",
  "facts": [
   [
    "Location",
    "Evin, Tehran"
   ],
   [
    "Year",
    "2018"
   ],
   [
    "Program",
    "Residential"
   ],
   [
    "Team",
    "Individual project"
   ]
  ],
  "hero": {
   "src": "img/petit-apartment/hero.webp",
   "cap": "Street façade"
  },
  "dg": "img/petit-apartment/site-analysis-1.webp",
  "sections": [
   {
    "title": "Site and analysis",
    "imgs": [
     {
      "src": "img/petit-apartment/site-analysis-1.webp",
      "cap": "Site plan"
     },
     {
      "src": "img/petit-apartment/site-analysis-2.webp",
      "cap": "Site analysis: satellite plan, site area, streets, buildings, green spaces"
     }
    ]
   },
   {
    "title": "Plans and section",
    "imgs": [
     {
      "src": "img/petit-apartment/plans-section-1.webp",
      "cap": "Plans of levels −1, 0 and 1"
     },
     {
      "src": "img/petit-apartment/plans-section-2.webp",
      "cap": "Section"
     }
    ]
   },
   {
    "title": "Unit types and interiors",
    "imgs": [
     {
      "src": "img/petit-apartment/unit-types-1.webp",
      "cap": "The three unit types: axonometric, first floor and ground floor"
     },
     {
      "src": "img/petit-apartment/unit-types-2.webp",
      "cap": "Living room"
     },
     {
      "src": "img/petit-apartment/unit-types-3.webp",
      "cap": "Staircase and patio"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": false
 },
 {
  "slug": "sketches-models",
  "name": "Sketches & models",
  "cat": "Art",
  "c": "#5e6064",
  "place": "Daily sketches, watercolours and physical models",
  "year": "2017–22",
  "sub": "Daily sketches, watercolours and physical models",
  "tags": [],
  "text": "",
  "role": "",
  "facts": [],
  "hero": {
   "src": "img/sketches-models/hero.webp",
   "cap": "Physical model"
  },
  "dg": "img/sketches-models/daily-sketches-1.webp",
  "sections": [
   {
    "title": "Daily sketches",
    "imgs": [
     {
      "src": "img/sketches-models/daily-sketches-1.webp",
      "cap": "Daily sketch"
     },
     {
      "src": "img/sketches-models/daily-sketches-2.webp",
      "cap": "Daily sketch"
     },
     {
      "src": "img/sketches-models/daily-sketches-3.webp",
      "cap": "Daily sketch"
     },
     {
      "src": "img/sketches-models/daily-sketches-4.webp",
      "cap": "Daily sketch"
     },
     {
      "src": "img/sketches-models/daily-sketches-5.webp",
      "cap": "Daily sketch"
     },
     {
      "src": "img/sketches-models/daily-sketches-6.webp",
      "cap": "Daily sketch"
     },
     {
      "src": "img/sketches-models/daily-sketches-7.webp",
      "cap": "Daily sketch"
     },
     {
      "src": "img/sketches-models/daily-sketches-8.webp",
      "cap": "Sketch"
     }
    ]
   },
   {
    "title": "Physical models",
    "imgs": [
     {
      "src": "img/sketches-models/physical-models-1.webp",
      "cap": "Physical model"
     },
     {
      "src": "img/sketches-models/hero.webp",
      "cap": "Physical model"
     },
     {
      "src": "img/sketches-models/physical-models-3.webp",
      "cap": "Physical model"
     },
     {
      "src": "img/sketches-models/physical-models-4.webp",
      "cap": "Physical model"
     },
     {
      "src": "img/sketches-models/physical-models-5.webp",
      "cap": "Physical model"
     },
     {
      "src": "img/sketches-models/physical-models-6.webp",
      "cap": "Model photograph"
     }
    ]
   },
   {
    "title": "Window studies in watercolour",
    "imgs": [
     {
      "src": "img/sketches-models/window-studies-1.webp",
      "cap": "Window study, watercolour"
     },
     {
      "src": "img/sketches-models/window-studies-2.webp",
      "cap": "Window study, watercolour"
     },
     {
      "src": "img/sketches-models/window-studies-3.webp",
      "cap": "Window study, watercolour"
     },
     {
      "src": "img/sketches-models/window-studies-4.webp",
      "cap": "Window study, watercolour"
     },
     {
      "src": "img/sketches-models/window-studies-5.webp",
      "cap": "Window study, watercolour"
     },
     {
      "src": "img/sketches-models/window-studies-6.webp",
      "cap": "Window study, watercolour"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": true
 },
 {
  "slug": "photography",
  "name": "Photography",
  "cat": "Art",
  "c": "#5e6064",
  "place": "Architecture, villages and landscapes",
  "year": "",
  "sub": "Architecture, villages and landscapes",
  "tags": [],
  "text": "",
  "role": "",
  "facts": [],
  "hero": {
   "src": "img/photography/hero.webp",
   "cap": "Muqarnas dome"
  },
  "dg": "img/photography/gallery-2.webp",
  "sections": [
   {
    "title": "",
    "imgs": [
     {
      "src": "img/photography/hero.webp",
      "cap": "Muqarnas dome"
     },
     {
      "src": "img/photography/gallery-2.webp",
      "cap": "Dome and oculus"
     },
     {
      "src": "img/photography/gallery-3.webp",
      "cap": "Dome with light well"
     },
     {
      "src": "img/photography/gallery-4.webp",
      "cap": "Concrete doorway"
     },
     {
      "src": "img/photography/gallery-5.webp",
      "cap": "Concrete arcade"
     },
     {
      "src": "img/photography/gallery-6.webp",
      "cap": "Residential tower, balconies"
     },
     {
      "src": "img/photography/gallery-7.webp",
      "cap": "Looking up between two towers"
     },
     {
      "src": "img/photography/gallery-8.webp",
      "cap": "Curved balconies"
     },
     {
      "src": "img/photography/gallery-9.webp",
      "cap": "Hillside village"
     },
     {
      "src": "img/photography/gallery-10.webp",
      "cap": "Village street on the slope"
     },
     {
      "src": "img/photography/gallery-11.webp",
      "cap": "Picnic on a rooftop"
     },
     {
      "src": "img/photography/gallery-12.webp",
      "cap": "Village courtyard"
     },
     {
      "src": "img/photography/gallery-13.webp",
      "cap": "Traditional reed hut"
     },
     {
      "src": "img/photography/gallery-14.webp",
      "cap": "Coastal village"
     },
     {
      "src": "img/photography/gallery-15.webp",
      "cap": "Boats in the wetland"
     },
     {
      "src": "img/photography/gallery-16.webp",
      "cap": "Harbour"
     },
     {
      "src": "img/photography/gallery-17.webp",
      "cap": "Coastal town"
     },
     {
      "src": "img/photography/gallery-18.webp",
      "cap": "On the road in the desert"
     },
     {
      "src": "img/photography/gallery-19.webp",
      "cap": "Palm grove and mountains"
     },
     {
      "src": "img/photography/gallery-20.webp",
      "cap": "Tower balconies"
     }
    ]
   }
  ],
  "contain": false,
  "gallery": true
 }
];
