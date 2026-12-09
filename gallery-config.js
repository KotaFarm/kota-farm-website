// ============================================================
//  GALLERY CONFIGURATION
//  To add a new photo or video, see docs/HOW-TO-ADD-PHOTOS.txt
//
//  Each item has: file, caption, and category.
//  Add  "featured": true  to show a photo in the homepage
//  "Permaculture Cycle" preview (up to 6, in the order listed here).
//  Categories follow the permaculture cycle — the natural rhythm
//  of working with the land, from soil to harvest and back again.
//
//  The Cycle (in display order):
//    "The Land"      — the farm itself, infrastructure, water, pathways
//    "Prepare"       — soil building, cover crops, green manure, composting
//    "Plant"         — seedlings, nursery, saplings, new plantings
//    "Nurture"       — growing crops, food forest, polyculture beds
//    "Harvest"       — the abundance that comes from working with nature
//    "Tend"          — pruning, seasonal care, returning to the cycle
//    "Living Land"   — birds, insects, wildlife the regenerative practices invite back
// ============================================================

const galleryCategories = [
  { id: "the-land",     label: "🌍 The Land",     phase: "foundation" },
  { id: "prepare",      label: "🌱 Prepare",      phase: "cycle" },
  { id: "plant",        label: "🪴 Plant",        phase: "cycle" },
  { id: "nurture",      label: "🌿 Nurture",      phase: "cycle" },
  { id: "harvest",      label: "🌾 Harvest",      phase: "cycle" },
  { id: "tend",         label: "✂️ Tend",         phase: "cycle" },
  { id: "living-land",  label: "🦋 Living Land",  phase: "result" }
];

const galleryItems = [
  // ── 🌍 The Land ─────────────────────────────────────────────
  // The farm as a whole — infrastructure, water systems, pathways
  {
    "file": "the-land/sunrise-shade-net-lawn.webp",
    "caption": "Sunrise over the shade net nursery, with a young tree belt filling in behind",
    "category": "the-land",
    "featured": true
  },
  {
    "file": "the-land/terrace-view-morning.webp",
    "caption": "Morning from the terrace — lawn below, young trees lining the boundary, open fields beyond",
    "category": "the-land"
  },
  {
    "file": "the-land/farm-aerial-shade-net.webp",
    "caption": "Aerial view of the farm — shade net, crop patches, and open fields stretching to the horizon",
    "category": "the-land"
  },
  {
    "file": "the-land/farm-sunset.webp",
    "caption": "Golden hour over the farm — crops glowing in the evening light",
    "category": "the-land"
  },
  {
    "file": "the-land/farm-pond.webp",
    "caption": "Water harvesting pond — catching every drop of rain",
    "category": "the-land"
  },
  {
    "file": "the-land/stone-pathway.webp",
    "caption": "Pathways that integrate function and beauty",
    "category": "the-land"
  },
  {
    "file": "the-land/farm-gathering.webp",
    "caption": "Community gathers at the farm — knowledge grows when shared",
    "category": "the-land"
  },
  {
    "file": "the-land/farm-tour.mp4",
    "caption": "Walk through the farm: see the systems in action",
    "category": "the-land"
  },

  // ── 🌱 Prepare ──────────────────────────────────────────────
  // Building soil, cover crops, green manure — feeding the earth first
  {
    "file": "prepare/chop-and-drop-mulch.webp",
    "caption": "Chop-and-drop: cut grass left in place as mulch to shade and feed the soil",
    "category": "prepare",
    "featured": true
  },
  {
    "file": "prepare/cover-crops.webp",
    "caption": "Cover crops protect and nourish the soil between seasons",
    "category": "prepare"
  },
  {
    "file": "prepare/mulch-rows-overview.webp",
    "caption": "Mulch rings protect young trees — building soil one layer at a time",
    "category": "prepare",
    "featured": true
  },

  // ── 🪴 Plant ────────────────────────────────────────────────
  // Seedlings, nursery, establishing trees — new life begins
  {
    "file": "plant/shade-net-nursery-rows.webp",
    "caption": "Tomato and brinjal rows growing under the shade net nursery",
    "category": "plant"
  },
  {
    "file": "plant/tree-saplings.webp",
    "caption": "Young saplings establishing along the farm boundary",
    "category": "plant"
  },
  {
    "file": "plant/onion-sprouts.webp",
    "caption": "Onion shoots emerging from freshly prepared beds",
    "category": "plant"
  },

  // ── 🌿 Nurture ──────────────────────────────────────────────
  // Growing crops, food forest thriving, polyculture in action
  {
    "file": "nurture/tree-belt-shade-net.webp",
    "caption": "Around the shade net, young plantings have grown into a thick, layered belt",
    "category": "nurture",
    "featured": true
  },
  {
    "file": "nurture/canopy-over-stone-path.webp",
    "caption": "Young trees now arch over the stone path through the food forest",
    "category": "nurture",
    "featured": true
  },
  {
    "file": "nurture/layered-boundary-bougainvillea.webp",
    "caption": "A boundary in layers — bougainvillea on the fence, young trees above it, mulch sheet at the roots",
    "category": "nurture"
  },
  {
    "file": "nurture/vegetable-beds.webp",
    "caption": "Polyculture beds with drip irrigation — diversity is resilience",
    "category": "nurture"
  },
  {
    "file": "nurture/carrot-field.webp",
    "caption": "Dense carrot beds thriving in open-field polyculture",
    "category": "nurture"
  },
  {
    "file": "nurture/guava-orchard.webp",
    "caption": "Guava orchard fruiting in the food forest",
    "category": "nurture"
  },
  {
    "file": "nurture/fruit-tree.webp",
    "caption": "Fruit trees establishing their canopy in the food forest",
    "category": "nurture"
  },
  {
    "file": "nurture/pomegranate.webp",
    "caption": "Pomegranate forming on a young tree — patience rewarded",
    "category": "nurture"
  },
  {
    "file": "nurture/mulch-coir-rings.webp",
    "caption": "Coir mulch rings and straw around young saplings — moisture locked in",
    "category": "nurture"
  },
  {
    "file": "nurture/shade-net-cauliflower-rows.webp",
    "caption": "Cauliflower seedlings thriving in rows under the shade net nursery",
    "category": "nurture"
  },

  // ── 🌾 Harvest ──────────────────────────────────────────────
  // The abundance that comes from working with nature
  {
    "file": "harvest/first-turmeric-three-bowls.webp",
    "caption": "Our first turmeric harvest — three bowls of fresh rhizomes, dug by hand",
    "category": "harvest"
  },
  {
    "file": "harvest/first-turmeric-two-bowls.webp",
    "caption": "Freshly dug turmeric, still with its fine roots",
    "category": "harvest"
  },
  {
    "file": "harvest/first-turmeric-drying.webp",
    "caption": "The first turmeric spread out to dry on the kitchen table",
    "category": "harvest"
  },
  {
    "file": "harvest/carrot-chickpea-harvest.webp",
    "caption": "Fresh-pulled carrot and chickpea — straight from the soil to hand",
    "category": "harvest"
  },
  {
    "file": "harvest/fresh-harvest.webp",
    "caption": "Abundant harvest: carrots, greens, cauliflower, radishes",
    "category": "harvest"
  },
  {
    "file": "harvest/winter-harvest.webp",
    "caption": "Winter harvest: peas, tomatoes, brinjal, and fresh greens",
    "category": "harvest"
  },
  {
    "file": "harvest/bountiful-harvest-spread.webp",
    "caption": "The day's bounty: tomatoes, brinjal, chillies, potatoes, carrots, and fresh greens",
    "category": "harvest",
    "featured": true
  },

  // ── ✂️ Tend ──────────────────────────────────────────────────
  // Pruning, maintenance, seasonal care — closing the loop
  {
    "file": "tend/moringa-before-pruning.webp",
    "caption": "Moringa grove before seasonal pruning — full canopy",
    "category": "tend"
  },
  {
    "file": "tend/moringa-pruned.webp",
    "caption": "Moringa after winter pruning — ready for spring regrowth",
    "category": "tend"
  },

  // ── 🦋 Living Land ──────────────────────────────────────────
  // Birds, insects, and wild visitors that the farm now welcomes —
  // proof that the regenerative practices are working.
  {
    "file": "living-land/lapwing-family.webp",
    "caption": "Red-wattled Lapwing with three chicks — nesting in the open fields. Lapwings only raise young where the land feels safe and chemical-free.",
    "category": "living-land"
  },
  {
    "file": "living-land/tailorbird-nest.webp",
    "caption": "A Common Tailorbird stitched two leaves together with plant fibre and spider silk to make this nest — chicks tucked safely inside.",
    "category": "living-land"
  },
  {
    "file": "living-land/collared-dove.webp",
    "caption": "Eurasian Collared Dove (फ़ाख्ता / fakhta) perched in a young tree — a gentle, peaceful presence whose soft 'coo-COO-coo' is part of the farm's daily soundscape.",
    "category": "living-land"
  },
  {
    "file": "living-land/house-sparrow.jpeg",
    "caption": "House Sparrow (गौरैया / gauraiya) foraging near the irrigation pipes — a familiar farmyard companion and sign of a healthy, chemical-free environment.",
    "category": "living-land"
  },
  {
    "file": "living-land/cattle-egret.jpeg",
    "caption": "Cattle Egret (बगुला / bagula) in breeding plumage near the drip lines — these farm-friendly waders follow the irrigation activity and keep pest insects in check.",
    "category": "living-land"
  }
];
