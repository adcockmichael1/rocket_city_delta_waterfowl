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
  spots: [
    {
      id: "huntsville", name: "Huntsville", type: "home", x: 307, y: 120,
      photo: { src: "assets/media/07-map-huntsville-saturn-v.jpg", alt: "Saturn V rocket on display in the Davidson Center for Space Exploration at the U.S. Space & Rocket Center in Huntsville, Alabama.", credit: "Saturn V at the U.S. Space & Rocket Center: Antony-22, CC BY-SA 4.0, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Saturn_V_of_U.S._Space_%26_Rocket_Center_2025b.jpg" },
      kicker: "Home base",
      text: "The Rocket City. Our chapter is based here, with the Tennessee River just south of town and good duck water in every direction."
    },
    {
      id: "wheeler", name: "Wheeler National Wildlife Refuge", type: "spot", x: 236, y: 186,
      photo: { src: "assets/media/07-map-wheeler-nwr.jpg", alt: "Whooping cranes wading in a flooded holding pen at Wheeler National Wildlife Refuge near Decatur, Alabama.", credit: "Whooping cranes at Wheeler NWR: U.S. Fish and Wildlife Service Southeast Region, public domain, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:WhoopingCranesInHoldingPen2_(6852832677).jpg" },
      kicker: "Decatur area · Tennessee River",
      text: "One of the best-known wintering areas for ducks and geese in the Southeast. Parts of the refuge are closed sanctuary, so know the boundaries and refuge rules before you go."
    },
    {
      id: "swancreek", name: "Swan Creek WMA", type: "spot", x: 150, y: 150,
      photo: { src: "assets/media/07-map-swan-creek-substitute-decatur-wheeler-lake.jpg", alt: "View of Wheeler Lake on the Tennessee River from a lakeside viewpoint in Decatur, Alabama.", credit: "Wheeler Lake from Decatur (nearby view, not Swan Creek WMA itself): National Trails Office, U.S. National Park Service, public domain, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:A_viewpoint,_near_railroad_tracks,_overlooking_Wheeler_Lake_in_Decatur,_Alabama_(78ac9754-fb11-4827-91e2-6e18c6ec329b).JPG" },
      kicker: "Limestone County · Tennessee River",
      text: "Public waterfowl ground along Wheeler Lake between Decatur and Athens. Popular, close to Huntsville, and worth scouting early."
    },
    {
      id: "guntersville", name: "Lake Guntersville", type: "spot", x: 418, y: 280,
      photo: { src: "assets/media/07-map-lake-guntersville.jpg", alt: "Shallow, grassy backwater on Lake Guntersville in North Alabama under a blue sky with pine and hardwood shorelines.", credit: "Lake Guntersville: KyleRobles, CC BY-SA 4.0, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Lake_Guntersville,_Alabama.jpg" },
      kicker: "Marshall County · Tennessee River",
      text: "Alabama's largest lake. Big water, lots of grass, and wintering divers and puddle ducks. Check TVA and state rules for the area you plan to hunt."
    },
    {
      id: "mudcreek", name: "Mud Creek WMA", type: "spot", x: 530, y: 128,
      photo: { src: "assets/media/07-map-mud-creek-substitute-guntersville-aerial.jpg", alt: "Aerial view facing northeast over Lake Guntersville and the Tennessee River in North Alabama.", credit: "Lake Guntersville aerial (nearby view, not Mud Creek WMA itself): formulanone, CC BY-SA 2.0, via Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Lake_Guntersville_Aerial_-_Facing_Northeast_-_January_2015_(43293636214).jpg" },
      kicker: "Jackson County · Guntersville Reservoir",
      text: "Backwater sloughs and flooded timber in the upper reaches of Guntersville Reservoir, northeast of Scottsboro."
    }
  ]
};
