/* Built-in review writer: no API key or server needed. */
(function () {
  const BANK = {
    design: [
      "The designs are lovely and there was plenty to choose from.",
      "I liked the collection, especially how stylish and wearable the pieces are.",
      "There is a nice range of designs for both daily wear and occasions.",
      "I found a design I really liked without much searching."
    ],
    quality: [
      "The quality and finish of the jewellery are very good.",
      "The piece looks well made and the detailing is neat.",
      "I am happy with the finish and feel of the product.",
      "The craftsmanship is clearly visible in the pieces."
    ],
    purity: [
      "Purity and certification details were explained clearly.",
      "Knowing about the certification gave me confidence in my purchase.",
      "They patiently showed me how to check purity details.",
      "I felt reassured about the authenticity of what I was looking at."
    ],
    pricing: [
      "The pricing and making charges were explained openly.",
      "I understood the price break-up before deciding.",
      "The prices felt reasonable for the designs on offer.",
      "There was no confusion about the charges."
    ],
    staff: [
      "The staff were polite and patient with all my questions.",
      "The team helped me choose without being pushy.",
      "Everyone at the store was friendly and helpful.",
      "I was attended to courteously throughout."
    ],
    store: [
      "The store is neat, comfortable and pleasant to browse in.",
      "It was a relaxed shopping experience from start to finish.",
      "The displays are well arranged, which made browsing easy.",
      "I enjoyed the calm and welcoming feel of the store."
    ],
    exchange: [
      "The exchange and return terms were explained clearly.",
      "It helps to know how exchange works, and they made it simple.",
      "I was comfortable with the exchange and return policy.",
      "They answered my questions about exchange without any fuss."
    ]
  };

  const OPEN = [
    "Really happy with my visit to Candere.",
    "Had a good experience at this Candere store.",
    "My jewellery shopping at Candere was pleasant.",
    "Glad I visited Candere.",
    "My experience with Candere has been positive.",
    "Went in just to look and came away happy.",
    "Good experience overall.",
    ""
  ];
  const GENERAL = [
    "Everything felt easy and well managed.",
    "The visit was smooth from start to finish.",
    "The staff are professional and helpful.",
    "I got all the help I needed.",
    "Everything was explained clearly.",
    "It was a comfortable place to shop."
  ];
  const CLOSE = [
    "Would definitely recommend this store.",
    "Happy with the service.",
    "Worth a visit if you are looking for jewellery.",
    "I would shop here again.",
    "I would suggest them to others.",
    "Keep up the good work.",
    "Looking forward to my next visit.",
    ""
  ];

  const SHORT = [
    "Good experience at Candere, would recommend.",
    "Happy with Candere. The staff are helpful.",
    "Yes, I would suggest Candere. Lovely visit.",
    "Nice jewellery and a pleasant visit to Candere.",
    "Candere was a good choice. Happy with it.",
    "Nice visit overall, the staff were helpful."
  ];

  const seen = new Set();
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const shuffle = list => list.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(p => p[1]);

  function compose(ids) {
    const chosen = shuffle(ids.filter(id => BANK[id]));
    const short = chosen.length <= 1 && Math.random() < 0.35;
    let parts;
    if (chosen.length) {
      parts = chosen.map(id => pick(BANK[id]));
      if (!short) parts = [pick(OPEN), ...parts, pick(CLOSE)];
    } else {
      parts = short ? [pick(SHORT)]
                    : [pick(OPEN), ...shuffle(GENERAL).slice(0, 1 + Math.floor(Math.random() * 2)), pick(CLOSE)];
    }
    return parts.filter(Boolean).join(" ") || pick(GENERAL);
  }

  window.generateLocalReview = function (ids) {
    let text = compose(ids);
    for (let i = 0; i < 60 && seen.has(text); i++) text = compose(ids);
    seen.add(text);
    return text;
  };
})();
