/*
 * Rocket City Chapter site settings.
 * Edit this file to update the banquet, events, sponsors, and links.
 * Anything marked PLACEHOLDER needs real chapter info before the site goes live.
 */
window.SITE = {
  // Chapter contact email. Leave "" to hide it and have the form fall back to Delta's site.
  email: "", // PLACEHOLDER

  banquet: {
    // ISO date with Central time offset (-06:00 in winter, -05:00 in summer).
    // Set to null to show "Date TBA" and hide the clock numbers.
    date: "2027-03-06T18:00:00-06:00", // PLACEHOLDER
    dateLabel: "Saturday, March 6, 2027 · Doors 6:00 PM", // PLACEHOLDER
    venue: "Huntsville, AL · Venue TBA", // PLACEHOLDER
    calendarTitle: "Rocket City Delta Waterfowl Banquet",
    calendarLocation: "Huntsville, AL",
    durationHours: 4
  },

  links: {
    tickets: "https://deltawaterfowl.org", // PLACEHOLDER: chapter's event/ticket page
    join: "https://deltawaterfowl.org",    // PLACEHOLDER: membership page
    donate: "https://deltawaterfowl.org"   // PLACEHOLDER: donation page
  },

  // Chapter events. Dates are free text so "TBA" works.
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
      kicker: "Home base",
      text: "The Rocket City. Our chapter is based here, with the Tennessee River just south of town and good duck water in every direction."
    },
    {
      id: "wheeler", name: "Wheeler National Wildlife Refuge", type: "spot", x: 236, y: 186,
      kicker: "Decatur area · Tennessee River",
      text: "One of the best-known wintering areas for ducks and geese in the Southeast. Parts of the refuge are closed sanctuary, so know the boundaries and refuge rules before you go."
    },
    {
      id: "swancreek", name: "Swan Creek WMA", type: "spot", x: 150, y: 150,
      kicker: "Limestone County · Tennessee River",
      text: "Public waterfowl ground along Wheeler Lake between Decatur and Athens. Popular, close to Huntsville, and worth scouting early."
    },
    {
      id: "guntersville", name: "Lake Guntersville", type: "spot", x: 418, y: 280,
      kicker: "Marshall County · Tennessee River",
      text: "Alabama's largest lake. Big water, lots of grass, and wintering divers and puddle ducks. Check TVA and state rules for the area you plan to hunt."
    },
    {
      id: "mudcreek", name: "Mud Creek WMA", type: "spot", x: 530, y: 128,
      kicker: "Jackson County · Guntersville Reservoir",
      text: "Backwater sloughs and flooded timber in the upper reaches of Guntersville Reservoir, northeast of Scottsboro."
    }
  ]
};
