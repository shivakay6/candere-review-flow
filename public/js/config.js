/* Everything you are likely to change lives in this file. */
window.APP_CONFIG = {
  brand: {
    name: "CANDERE Lifestyle Jewellery",
    // Save the Candere logo in public/assets and set this to e.g. "assets/logo.png".
    // While empty, the letter "C" is shown.
    logo: ""
  },

  // One entry per store. The QR code for a store points to  .../?store=<key>
  stores: {
    "chennai": {
      name: "Ashok Nagar, Chennai",
      // NOTE: this is the ProManage review box (for the demo). Replace with Candere's link before real use.
      googleReviewUrl: "https://www.google.com/search?q=promanage#lrd=0x3a525d2bdb461105:0xc46b7b03a93e49fd,3,,,,"
    }
  },
  defaultStore: "chennai",

  // Tells the live AI what kind of business this is.
  businessType: "jewellery store",

  // "label" is shown to customers. The ids match the sentence bank in generator.js.
  aspects: [
    { id: "design",   label: "Design Collection" },
    { id: "quality",  label: "Product Quality" },
    { id: "purity",   label: "Purity and Certification" },
    { id: "pricing",  label: "Pricing and Making Charges" },
    { id: "staff",    label: "Staff Behaviour" },
    { id: "store",    label: "Store Experience" },
    { id: "exchange", label: "Exchange and Return Policy" }
  ],

  // Try the server's live AI first; falls back to the built-in writer if unavailable.
  useLiveAI: true
};
