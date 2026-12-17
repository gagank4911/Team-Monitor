// Team Desk settings.
//
// 1. firebase: paste the values from your Firebase project
//    (Firebase console > Project settings > General > Your apps > Web app > Config).
//    These values are not secret; the database is protected by firestore.rules.
//
// 2. Owners (the admins: always managers, can never be removed or locked out, and may sign in
//    with any email) are in the database, not here. Edit them in the Firebase console; the app can't.
//    To set them up (Firebase console > Firestore Database > Data):
//      a. + Start collection > Collection ID: config > Next.
//      b. Document ID: owners (type it, don't use Auto-ID).
//      c. Field name: emails, type: array. Add each owner's email as a string item, all lowercase.
//      d. Save.
//    Do this BEFORE publishing firestore.rules, or the owners lose access until it exists.
//    An owner with a company email is a manager on the team. An owner with any other email
//    is the admin account: full access, but not shown as part of the team.
//    The admin account is gagank4911@gmail.com.
//    The admin account also needs a team record, added in the console because the Team tab only
//    accepts company emails: members > + Add document > Document ID: <the admin email>,
//    fields id = "admin", name = "Admin", role = "manager" (all strings).
//    To sign in as the admin: open Team Desk, enter that email and password, press Sign in
//    (not Create account). Forgot the password? Enter the email and press Forgot password.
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