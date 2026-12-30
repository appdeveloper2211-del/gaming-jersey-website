// ============================================================
//  GAMING JERSEY WEBSITE — CONFIG
//  Yahan apni Firebase settings lagani hain.
//  Jab tak neeche wali firebaseConfig values placeholder
//  (YOUR_...) hain, website DEMO MODE me chalegi: sample
//  jerseys dikhen gi, lekin asli upload nahi hoga.
//  Poora tareeqa README-SETUP.md me likha hai.
// ============================================================

window.SITE_CONFIG = {

  // Firebase Console > Project settings > Your apps > Web app
  // wahan se ye values copy karke yahan paste karo.
  firebaseConfig: {
    apiKey: "AIzaSyDUY5nQv0QZqGU2jLvYUU1HqKg05WzEe4E",
    authDomain: "gaming-jersey.firebaseapp.com",
    projectId: "gaming-jersey",
    messagingSenderId: "1036832764038",
    appId: "1:1036832764038:web:fbccfb868bfb299f82a107"
  },

  // Admin Gmail ka SHA-256 hash (asal Gmail code me nahi likha).
  // Sirf wahi Gmail sign in karke admin form dekh sakega.
  // Asli security Firestore rules me hai: write sirf admin Gmail ko.
  ADMIN_EMAIL_HASH: "fd63b802dd0c1628f79004bbf45adaa1839da27895dacbc44b9b3c4a609492ef",

  // Optional: agar website par WhatsApp contact button lagana hai
  // to yahan apna number country code ke sath likho, maslan "923001234567".
  // Khali chhoro ge to button nahi dikhega. (Share button hamesha rahega.)
  WHATSAPP_NUMBER: ""

};
