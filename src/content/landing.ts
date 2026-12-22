import { Cake, Heart, Gem, Trophy, Clapperboard, Users, Sparkles, Volume2, Armchair, PartyPopper, UtensilsCrossed, ShieldCheck, type LucideIcon } from 'lucide-react'

export const CELEBRATIONS = [
  { id: 'birthday', label: 'Birthday Parties', blurb: 'Balloons, cake and your favourite film on a 4K screen.', image: '/Images/Occasions/date-night.webp', icon: Cake },
  { id: 'proposal', label: 'Proposals', blurb: 'A moment she will never forget, planned down to the last light.', image: '/Images/Occasions/proposal-moments.webp', icon: Heart },
  { id: 'anniversary', label: 'Anniversaries & Date Nights', blurb: 'Candle-lit, private and just for the two of you.', image: '/Images/Occasions/Romantic-proposal.webp', icon: Gem },
  { id: 'sports', label: 'Sports Nights', blurb: 'Match day with friends on a giant screen and real surround sound.', image: '/Images/Occasions/sports-nights.webp', icon: Trophy },
  { id: 'fan', label: 'Fan Screenings', blurb: 'First-day, first-show energy, with your own crowd.', image: '/Images/Occasions/fan-screenings.webp', icon: Clapperboard },
] as const satisfies readonly { id: string; label: string; blurb: string; image: string; icon: LucideIcon }[]

export const THEATRES = [
  { id: 'cosmos', name: 'Cosmos', blurb: 'Starry ceiling and plush recliners for an out-of-this-world night.', image: '/Images/Theatres/cosmos.webp' },
  { id: 'delight', name: 'Delight', blurb: 'Warm, cosy and made for intimate celebrations.', image: '/Images/Theatres/delight.webp' },
  { id: 'filmdom', name: 'Filmdom', blurb: 'A true cinema feel for movie lovers and fan groups.', image: '/Images/Theatres/filmdom.webp' },
  { id: 'heavens', name: 'Heavens', blurb: 'Elegant and spacious, ideal for bigger gatherings.', image: '/Images/Theatres/heavens.webp' },
] as const

export const PERKS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Clapperboard, title: '4K Projection', text: 'A huge, razor-sharp screen for movies, matches and your own content.' },
  { icon: Volume2, title: 'Dolby Atmos Sound', text: 'Immersive surround sound that you feel in your seat.' },
  { icon: Armchair, title: 'Recliner Seating', text: 'Comfortable recliners, so the night feels special from the first minute.' },
  { icon: PartyPopper, title: 'In-house Decoration', text: 'Balloons, neon lights and name boards set up before you arrive.' },
  { icon: UtensilsCrossed, title: 'Food & Beverages', text: 'A delicious in-house menu, served right to your seat.' },
  { icon: ShieldCheck, title: 'Private & Safe', text: 'Your own theatre, your own guests. Nobody else in the room.' },
]

export const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Sparkles, title: 'Pick your theatre', text: 'Choose the room that fits your group and the occasion.' },
  { icon: Users, title: 'Choose your slot', text: 'Select a date and time, then add decoration, cake or extras.' },
  { icon: Heart, title: 'Celebrate', text: 'Walk in to a ready room and enjoy your private show.' },
]

export const STATS = [
  { value: '4K', label: 'Projection' },
  { value: 'Dolby', label: 'Atmos Sound' },
  { value: '4', label: 'Themed Theatres' },
  { value: '100%', label: 'Private' },
]

export const FAQS = [
  { id: 'faq-1', question: 'Which movies or shows can we watch? Can we play our own videos?', answer: 'Yes, you can connect your OTT accounts or phone through Chromecast and play content of your choice. We do not provide movies, shows or OTT accounts. We set everything up using your own content and accounts.' },
  { id: 'faq-2', question: 'What is the refund policy?', answer: 'Full refund of the advance payment if the slot is cancelled at least 72 hours before the slot time.' },
  { id: 'faq-3', question: 'Are the seats recliners?', answer: 'Smaller theatres seating up to 2 have recliner seating. Bigger theatres have recliners in front and sofas at the back.' },
  { id: 'faq-4', question: 'Is outside food allowed?', answer: 'We have an in-house food and beverages menu, so please order from us.' },
  { id: 'faq-5', question: 'Are decorations customisable?', answer: 'Decorations follow the photos and videos on our website. Personalisation like neon lights and LED name boards is done to suit your occasion. Balloon colours are not customisable.' },
  { id: 'faq-6', question: 'Are kids chargeable?', answer: 'Charges for kids depend on age and package. Please confirm while booking.' },
  { id: 'faq-7', question: 'Can we smoke, drink or bring pets?', answer: 'No. Smoking, alcohol, illegal substances and pets are not allowed inside the theatre.' },
]
