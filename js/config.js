/*
 * Rocket City Chapter site settings.
 * Edit this file to update the banquet, events, sponsors, and links.
 * Anything marked PLACEHOLDER needs real chapter info before the site goes live.
 */
window.SITE = {
  // Chapter contact email. Leave "" to hide it and have the form fall back to Delta's site.
  email: "", // PLACEHOLDER

  // Photos and video. Files live in assets/media/. Alt text and credits come from the
  // "alt-text-and-credits" sheet in the chapter's Drive media folder.
  media: {
    hero: {
      desktop: ["assets/media/rcdw-hero-1920x1080.mp4"],
      mobile: ["assets/media/rcdw-hero-mobile-1080x1920.mp4"],
      poster: "assets/media/rcdw-hero-poster.jpg",
      mobilePoster: "assets/media/rcdw-hero-mobile-poster.jpg",
      credit: "Hero video: AI-generated illustration (Grok), not footage of chapter members or events."
    },
    gallery: [
      { src: "assets/media/04-hunters-calling.jpg", alt: "Hunter in camouflage blowing a wooden duck call in flooded cypress timber on a misty morning in North Alabama.", credit: "AI" },
      { src: "assets/media/04-hunters-retrieve.jpg", alt: "Black Labrador retriever swimming back through calm water with a mallard drake in its mouth at dawn among cypress trees in North Alabama.", credit: "AI" },
      { src: "assets/media/04-hunters-blind.jpg", alt: "Three hunters in camouflage jackets smiling in a brushed-in blind at dawn, looking out over decoys on a misty North Alabama backwater, shotguns resting muzzles up.", credit: "AI" },
      { src: "assets/media/08-harvest.jpg", alt: "A smiling hunter and his yellow Labrador beside four teal laid neatly side by side on a truck tailgate in a North Alabama field at sunrise.", credit: "AI" }
    ],
    youth: { src: "assets/media/05-youth-blind.jpg", alt: "A smiling boy in camouflage sits in a duck blind beside his dad, who points out decoys on the water in a flooded North Alabama backwater.", credit: "AI" },
    // Full-width image bands.
    missionBand: { src: "assets/media/rcdw-hero-still-flush.jpg", alt: "" },
    banquetBand: { src: "assets/media/rcdw-hero-still-landing.jpg", alt: "Mallards landing among decoys on a misty North Alabama backwater at dawn.", credit: "AI" },
    aiNote: "Illustrative image generated with AI (Grok). Not a photo of chapter members or events."
  },

  banquet: {
    // ISO date with Central time offset (-06:00 in winter, -05:00 in summer).
    // Set to null to show "Date TBA" and hide the clock numbers.
    date: "2027-03-06T18:00:00-06:00", // PLACEHOLDER
    dateLabel: "Saturday, March 6, 2027 · Doors 6:00 PM", // PLACEHOLDER
    venue: "Huntsville, AL · Venue TBA", // PLACEHOLDER
    calendarTitle: "Rocket City Delta Waterfowl Banquet",
    calendarLocation: "Huntsville, AL",
    durationHours: 4,
    // What a typical banquet night includes. Edit to match your real schedule.
    night: ["Doors and social hour", "Dinner", "Silent auction", "Live auction"]
  },

  links: {
    tickets: "https://deltawaterfowl.org", // PLACEHOLDER: chapter's event/ticket page
    join: "https://deltawaterfowl.org",    // PLACEHOLDER: membership page
    donate: "https://deltawaterfowl.org"   // PLACEHOLDER: donation page
  },

  // Chapter events, listed in order. "when" is free text so "TBA" works.
  events: [
    {
      title: "Annual Rocket City Banquet",
      when: "Spring 2027 · Date TBA",
      where: "Huntsville, AL",
      blurb: "Dinner, live and silent auctions, and a room full of North Alabama duck hunters. Our biggest night of the year.",
      cta: { label: "Get Tickets", link: "tickets" }
    },
    {
      title: "Committee Meeting",
      when: "Monthly · Details by email",
      where: "Huntsville, AL",
      blurb: "Planning sessions for the banquet and chapter outreach. New volunteers are always welcome.",
      cta: { label: "Ask to Join", prefill: "volunteer" }
    },
    {
      title: "New Hunter Outreach",
      when: "Date TBA",
      where: "North Alabama",
      blurb: "Helping first-time and young hunters learn the basics of waterfowl hunting, safety, and ethics.",
      cta: { label: "Get Updates", prefill: "general" }
    }
  ],

  // Sponsors by tier. Add { name, url, logo } entries (logo optional, e.g. "assets/sponsors/acme.png").
  // PLACEHOLDER: tier names and perks are examples. Match them to your real sponsorship packet.
  sponsors: [
    { tier: "Flagship", note: "Top billing at the banquet and on this site.", items: [] },
    { tier: "Mission Partner", note: "Logo on banquet signage and this site.", items: [] },
    { tier: "Supporter", note: "Name listed at the banquet and on this site.", items: [] }
  ],

  // Map pins. x/y are positions on the 640x400 schematic map.
  // North Alabama map. mx/my are % positions on the satellite image (assets/media/sat/).
  // Facts were checked against official sources in December 2026. Rules change
  // every season, so keep the "Good to know" lines general and point to the official page.
  mapImage: {
    src: "assets/media/sat/north-alabama-2000.jpg",
    srcSmall: "assets/media/sat/north-alabama-1200.jpg",
    alt: "Satellite image of North Alabama showing Huntsville, the Tennessee River through Wheeler Lake, and Lake Guntersville.",
    credit: "Satellite imagery: contains modified Copernicus Sentinel data (2025), processed by the chapter",
    milesWide: 86.4,
    towns: [
      { name: "Athens", mx: 19.19, my: 20.49 },
      { name: "Decatur", mx: 18.54, my: 49.76 },
      { name: "Madison", mx: 33.69, my: 35.46 },
      { name: "Scottsboro", mx: 80.88, my: 39.13 },
      { name: "Arab", mx: 50.3, my: 90.88 }
    ]
  },
  spots: [
    {
      id: "huntsville", name: "Huntsville", type: "home", mx: 44.49, my: 30.89,
      sat: "assets/media/sat/huntsville.jpg",
      photo: { src: "assets/media/07-map-huntsville-saturn-v.jpg", alt: "Saturn V rocket on display in the Davidson Center for Space Exploration at the U.S. Space & Rocket Center in Huntsville, Alabama.", credit: "Saturn V at the U.S. Space & Rocket Center: Antony-22, CC BY-SA 4.0, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Saturn_V_of_U.S._Space_%26_Rocket_Center_2025b.jpg" },
      kicker: "Home base · Madison County",
      text: "The Rocket City. Our chapter is based here, with Wheeler Lake on the Tennessee River along the south side of town and good duck water in every direction.",
      facts: [
        ["Chapter", "Rocket City Chapter of Delta Waterfowl"],
        ["On the river", "Wheeler Lake, the stretch of the Tennessee between Guntersville Dam and Wheeler Dam"],
        ["Nearby", "Wheeler NWR, Swan Creek, Lake Guntersville and the Jackson County areas"]
      ]
    },
    {
      id: "wheeler", name: "Wheeler National Wildlife Refuge", type: "spot", mx: 20.49, my: 58.32,
      sat: "assets/media/sat/wheeler.jpg",
      photo: { src: "assets/media/07-map-wheeler-nwr.jpg", alt: "Whooping cranes wading in a flooded holding pen at Wheeler National Wildlife Refuge near Decatur, Alabama.", credit: "Whooping cranes at Wheeler NWR: U.S. Fish and Wildlife Service Southeast Region, public domain, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:WhoopingCranesInHoldingPen2_(6852832677).jpg" },
      kicker: "Decatur · Wheeler Lake",
      text: "Set aside in 1938 as a wintering area for ducks, geese and other migratory birds. Thousands of waterfowl and cranes still winter here every year.",
      facts: [
        ["Managed by", "U.S. Fish and Wildlife Service"],
        ["Size", "About 35,000 acres in Morgan, Limestone and Madison counties"],
        ["Distance", "About 24 miles southwest of downtown Huntsville"],
        ["Good to know", "Parts of the refuge are closed waterfowl sanctuary in winter. Check refuge hunting rules and maps first."]
      ],
      link: { label: "Refuge website", url: "https://www.fws.gov/refuge/wheeler" }
    },
    {
      id: "swancreek", name: "Swan Creek WMA", type: "spot", mx: 17.68, my: 39.71,
      sat: "assets/media/sat/swancreek.jpg",
      photo: { src: "assets/media/07-map-swan-creek-substitute-decatur-wheeler-lake.jpg", alt: "View of Wheeler Lake on the Tennessee River from a lakeside viewpoint in Decatur, Alabama.", credit: "Wheeler Lake from Decatur (nearby view, not Swan Creek WMA itself): National Trails Office, U.S. National Park Service, public domain, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:A_viewpoint,_near_railroad_tracks,_overlooking_Wheeler_Lake_in_Decatur,_Alabama_(78ac9754-fb11-4827-91e2-6e18c6ec329b).JPG" },
      kicker: "Tanner · Limestone County",
      text: "State waterfowl ground on Wheeler Lake between Decatur and Athens. Close to Huntsville, popular, and worth scouting early.",
      facts: [
        ["Managed by", "Alabama Department of Conservation and Natural Resources"],
        ["Size", "About 8,870 acres"],
        ["Distance", "About 23 miles west of downtown Huntsville"],
        ["Good to know", "Needs a WMA license and HIP certification. The dewatering unit is hunted by limited quota draw."]
      ],
      link: { label: "Alabama WMA info", url: "https://www.outdooralabama.com/WMARules" }
    },
    {
      id: "guntersville", name: "Lake Guntersville", type: "spot", mx: 63.93, my: 86.53,
      sat: "assets/media/sat/guntersville.jpg",
      photo: { src: "assets/media/07-map-lake-guntersville.jpg", alt: "Shallow, grassy backwater on Lake Guntersville in North Alabama under a blue sky with pine and hardwood shorelines.", credit: "Lake Guntersville: KyleRobles, CC BY-SA 4.0, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Lake_Guntersville,_Alabama.jpg" },
      kicker: "Marshall County · Tennessee River",
      text: "Alabama's largest lake. Big water, lots of grass, and wintering divers and puddle ducks.",
      facts: [
        ["Managed by", "Tennessee Valley Authority reservoir (dam finished in 1939)"],
        ["Size", "About 69,000 acres of water"],
        ["Distance", "About 31 miles southeast of downtown Huntsville"],
        ["Good to know", "Hunting is off-limits on some TVA land, like dam reservations. Check TVA and state rules for the spot you plan to hunt."]
      ],
      link: { label: "Lake info (ADCNR)", url: "https://www.outdooralabama.com/reservoirs/lake-guntersville" }
    },
    {
      id: "mudcreek", name: "Mud Creek WMA", type: "spot", mx: 93.1, my: 20.57,
      sat: "assets/media/sat/mudcreek.jpg",
      photo: { src: "assets/media/07-map-mud-creek-substitute-guntersville-aerial.jpg", alt: "Aerial view facing northeast over Lake Guntersville and the Tennessee River in North Alabama.", credit: "Lake Guntersville aerial (nearby view, not Mud Creek WMA itself): formulanone, CC BY-SA 2.0, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Lake_Guntersville_Aerial_-_Facing_Northeast_-_January_2015_(43293636214).jpg" },
      kicker: "Jackson County · Upper Guntersville Reservoir",
      text: "Backwater sloughs and flooded timber on the upper end of Guntersville Reservoir, northeast of Scottsboro. One of three Jackson County waterfowl areas, with Crow Creek and Raccoon Creek.",
      facts: [
        ["Managed by", "Alabama Department of Conservation and Natural Resources"],
        ["Size", "About 8,000 acres"],
        ["Distance", "About 42 miles east of downtown Huntsville"],
        ["Good to know", "The Jackson County waterfowl areas have their own rules, including a shell limit. The dewatering unit runs on its own schedule."]
      ],
      link: { label: "Alabama WMA info", url: "https://www.outdooralabama.com/WMARules" }
    }
  ]
};
