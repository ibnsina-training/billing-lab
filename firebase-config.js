/* Ibn Sina Billing Lab: sign-in settings.
   Leave apiKey empty to run without sign-in (progress stays in this browser only).
   Fill the values from Firebase console > Project settings > Your apps > Web app.
   These values are public identifiers, not secrets. Access is protected by Firebase rules. */
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: ""
};
/* Instructor accounts (lowercase). They must also be listed in the Firestore rules. */
window.INSTRUCTOR_EMAILS = [];
/* false hides the Create account tab (also turn off sign-up in Firebase if you want to block it fully). */
window.ALLOW_SIGNUP = true;
