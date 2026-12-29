/** What the WhatsApp buttons write for the visitor. */
export const MESSAGES = {
  general: "Hi! I'd like to know more about BOB Talkies.",
  book: "Hi! I'd like to book a slot at BOB Talkies.",
  theatre: (name: string) => `Hi! I'd like to book the ${name} theatre.`,
  allTheatres: 'Hi! Please share photos and prices of your theatres.',
  celebration: (label: string) => `Hi! I'd like to book a private theatre for a ${label} celebration.`,
  vibeHall: "Hi! I'm interested in booking Vibe Hall for a group event.",
  vibeHallGroup: 'Hi! I have a group event enquiry for Vibe Hall.',
}
