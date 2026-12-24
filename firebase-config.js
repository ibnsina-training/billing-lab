/* Ibn Sina Billing Lab: sign-in settings.
   Leave apiKey empty to run without sign-in (progress stays in this browser only).
   Fill the values from Firebase console > Project settings > Your apps > Web app.
   These values are public identifiers, not secrets. Access is protected by Firebase rules. */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDjQD_CTXTeSbGHZH30F0Letn3KPJpYzV0",
  authDomain: "ibnsina-billing-lab.firebaseapp.com",
  projectId: "ibnsina-billing-lab",
  appId: "1:1087127265460:web:e7f98ab5c6524b8030b7e1"
};
/* Instructor accounts (lowercase). They must also be listed in the Firestore rules. */
window.INSTRUCTOR_EMAILS = ["dr.noosh30@gmail.com", "aya.ibnsina2025@gmail.com"];
/* false hides the Create account tab (also turn off sign-up in Firebase if you want to block it fully). */
window.ALLOW_SIGNUP = true;
