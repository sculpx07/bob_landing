export interface Review {
  id: string
  name: string
  /** the occasion, or how long ago it was written ("2 months ago") */
  meta: string
  rating: number
  text: string
}

/**
 * TODO: STAND-IN TEXT. These nine reviews are the placeholders from the bob-talkies website
 * (shown there until Google reviews is connected). They are NOT real Google reviews.
 * Replace them with real ones copied from your Google Business Profile before launch,
 * and set SITE.googleReviewsUrl in site.ts so the "See all reviews on Google" button appears.
 */
export const REVIEWS: Review[] = [
  { id: '1', name: 'Priya & Rohit', meta: 'Anniversary', rating: 5, text: 'We booked The Delight for our 5th anniversary and it was absolutely magical. Rose petals, fairy lights, a custom banner. When my husband walked in, he was in tears. Best anniversary ever!' },
  { id: '2', name: 'Karthik S.', meta: 'Birthday', rating: 5, text: 'BOB Talkies made it effortless. Balloons, a photo wall, the cake, everything. When she walked in and saw 12 friends, she burst out crying. Never seen her so happy.' },
  { id: '3', name: 'Meera & Arjun', meta: 'Proposal', rating: 5, text: 'I proposed here and she said YES! Roses, candles, our favourite song playing. The entire theatre was ours. The team made the moment absolutely perfect.' },
  { id: '4', name: 'Vikram & Team', meta: 'Farewell', rating: 5, text: 'An unforgettable farewell! We played a surprise video compilation on the big screen and there was not a dry eye in the room. Staff made everything flawless.' },
  { id: '5', name: 'Rahul M.', meta: 'Vibe Hall', rating: 5, text: 'Watched the IPL final with 20 friends and it was an absolute blast! The 250" screen and Atmos surround made every boundary feel like we were in the stadium.' },
  { id: '6', name: 'Divya & Suresh', meta: 'Date Night', rating: 5, text: 'Intimate, romantic, absolutely perfect. Comfort food, recliners, and a surprise message on screen before the movie. Pure bliss!' },
  { id: '7', name: 'Anjali T.', meta: 'Birthday', rating: 5, text: "Third time booking with BOB Talkies and it still gets better every time. The team remembered my husband's favourite setup. Truly feels like family here." },
  { id: '8', name: 'Srinivas P.', meta: 'Anniversary', rating: 5, text: "Booked Cosmos for our group anniversary surprise. Everyone was amazed. The décor was beyond expectations and the team's attention to detail was incredible." },
  { id: '9', name: 'Nisha R.', meta: 'Proposal', rating: 5, text: 'He surprised me here and I literally could not stop crying. The setup was everything I could have dreamed of. We will be back for every anniversary!' },
]
