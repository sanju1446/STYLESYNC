// 10 logins x 2 questions = 20 total (spec §5). Each question presents two
// outfit "cards"; whichever the user taps has its tags reinforced and the
// other has its tags softly discouraged (see /api/style-game route).
export const styleGameQuestions = [
  // Login 1
  { loginNumber: 1, questionIndex: 0, prompt: "Pick the look you'd reach for on a lazy Sunday.",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1602293589930-45821b8b7ca8?w=500", tags: { style: ["casual", "minimal"], fit: ["relaxed"], color: ["black", "white"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=500", tags: { style: ["streetwear"], fit: ["oversized"], color: ["olive", "black"] } }
    ] },
  { loginNumber: 1, questionIndex: 1, prompt: "First day at a new office. What are you wearing?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500", tags: { style: ["formal"], fit: ["tailored"], color: ["navy", "white"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500", tags: { style: ["smart_casual"], fit: ["regular"], color: ["beige", "white"] } }
    ] },

  // Login 2
  { loginNumber: 2, questionIndex: 0, prompt: "It's raining and 18°C outside. What would you wear?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", tags: { style: ["streetwear"], fit: ["regular"], color: ["navy", "black"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=500", tags: { style: ["smart_casual"], fit: ["tailored"], color: ["grey"] } }
    ] },
  { loginNumber: 2, questionIndex: 1, prompt: "Which outfit fits your mood right now?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=500", tags: { style: ["minimal"], fit: ["slim"], color: ["cream", "white"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500", tags: { style: ["streetwear"], fit: ["oversized"], color: ["black"] } }
    ] },

  // Login 3
  { loginNumber: 3, questionIndex: 0, prompt: "Dinner with friends downtown — which vibe?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500", tags: { style: ["smart_casual"], fit: ["slim"], color: ["black"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500", tags: { style: ["casual"], fit: ["relaxed"], color: ["denim", "white"] } }
    ] },
  { loginNumber: 3, questionIndex: 1, prompt: "Pick a color story you'd wear on repeat.",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=500", tags: { style: ["minimal"], color: ["beige", "cream", "white"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500", tags: { style: ["streetwear"], color: ["black", "red"] } }
    ] },

  // Login 4
  { loginNumber: 4, questionIndex: 0, prompt: "Wedding invite — formal or smart casual?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=500", tags: { style: ["formal"], fit: ["tailored"], color: ["navy"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1608234808654-2a8875faa7fd?w=500", tags: { style: ["smart_casual"], fit: ["regular"], color: ["grey"] } }
    ] },
  { loginNumber: 4, questionIndex: 1, prompt: "Which fit feels more like you?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500", tags: { fit: ["relaxed"], style: ["minimal"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=500", tags: { fit: ["slim"], style: ["smart_casual"] } }
    ] },

  // Login 5
  { loginNumber: 5, questionIndex: 0, prompt: "Weekend street market with friends.",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500", tags: { style: ["streetwear"], fit: ["oversized"], color: ["black"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500", tags: { style: ["minimal"], fit: ["regular"], color: ["white"] } }
    ] },
  { loginNumber: 5, questionIndex: 1, prompt: "Sunny 32°C afternoon — what's comfortable?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500", tags: { fit: ["relaxed"], color: ["white", "beige"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=500", tags: { style: ["formal"], fit: ["tailored"], color: ["black"] } }
    ] },

  // Login 6
  { loginNumber: 6, questionIndex: 0, prompt: "Which shoes do you gravitate toward?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500", tags: { style: ["minimal", "streetwear"], color: ["white"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500", tags: { style: ["formal"], color: ["black"] } }
    ] },
  { loginNumber: 6, questionIndex: 1, prompt: "A confident, stand-out outfit looks like...",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=500", tags: { style: ["streetwear"], color: ["red", "black"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500", tags: { style: ["formal"], color: ["navy"] } }
    ] },

  // Login 7
  { loginNumber: 7, questionIndex: 0, prompt: "Gym run, then errands after.",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=500", tags: { style: ["casual"], fit: ["relaxed"], color: ["grey"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=500", tags: { style: ["streetwear"], fit: ["oversized"], color: ["black"] } }
    ] },
  { loginNumber: 7, questionIndex: 1, prompt: "Travel day — comfort or polish?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1548624313-0396c75f7db4?w=500", tags: { fit: ["relaxed"], style: ["casual"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=500", tags: { style: ["smart_casual"], fit: ["regular"] } }
    ] },

  // Login 8
  { loginNumber: 8, questionIndex: 0, prompt: "Which outerwear would you actually wear?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500", tags: { style: ["streetwear"], color: ["navy"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=500", tags: { style: ["formal", "smart_casual"], color: ["charcoal"] } }
    ] },
  { loginNumber: 8, questionIndex: 1, prompt: "You want to look classy tonight. Which one?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=500", tags: { style: ["minimal", "formal"], color: ["cream"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500", tags: { style: ["streetwear"], color: ["black"] } }
    ] },

  // Login 9
  { loginNumber: 9, questionIndex: 0, prompt: "Which combo feels the most 'you'?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500", tags: { style: ["smart_casual"], color: ["beige"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=500", tags: { style: ["streetwear"], color: ["olive"] } }
    ] },
  { loginNumber: 9, questionIndex: 1, prompt: "Cold 12°C evening — what's the move?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=500", tags: { style: ["smart_casual"], fit: ["tailored"], color: ["grey"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1544966503-7cc531909a97?w=500", tags: { style: ["streetwear"], fit: ["oversized"], color: ["black"] } }
    ] },

  // Login 10
  { loginNumber: 10, questionIndex: 0, prompt: "Last one — pick your go-to color palette.",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500", tags: { color: ["black", "grey"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=500", tags: { color: ["beige", "cream", "white"] } }
    ] },
  { loginNumber: 10, questionIndex: 1, prompt: "And finally, which fit do you always come back to?",
    options: [
      { id: "a", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500", tags: { fit: ["relaxed"] } },
      { id: "b", image: "https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=500", tags: { fit: ["slim"] } }
    ] }
];

export function getQuestionsForLogin(loginNumber) {
  return styleGameQuestions.filter((q) => q.loginNumber === loginNumber);
}
