// Team Desk settings.
//
// 1. firebase: paste the values from your Firebase project
//    (Firebase console > Project settings > General > Your apps > Web app > Config).
//    These values are not secret; the database is protected by firestore.rules.
//
// 2. Owners (the admins: always managers, can never be removed or locked out, and may sign in
//    with any email) are in the database, not here: Firestore document config/owners with a field
//    "emails" (array of lowercase emails). Edit it in the Firebase console; the app can't change it.
//
// 3. Everyone else lives in the database (Firestore "members" collection), not in this file.
//    Managers add or remove people in the app: Team tab > Add a teammate, and the Role column
//    (Employee / Manager). Saturday groups and birthdays are also set in the Team tab.
//
// 4. allowedEmailDomain: only emails at this domain can create an account.
window.TRACKER_CONFIG = {
  firebase: {
    apiKey: "AIzaSyDiVv1X1au1Ma1BXU3JgfapCyRWxbkyG4k",
    authDomain: "team-monitor-2785b.firebaseapp.com",
    projectId: "team-monitor-2785b",
    storageBucket: "team-monitor-2785b.firebasestorage.app",
    messagingSenderId: "640514833879",
    appId: "1:640514833879:web:37ccd63276d815680a9f92"
  },
  allowedEmailDomain: "1cell.ai"
};