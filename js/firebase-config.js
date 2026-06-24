// ============================================================
//  CONFIGURATION FIREBASE
//  Remplace ces valeurs par celles de ton projet Firebase !
//  https://console.firebase.google.com
// ============================================================
const firebaseConfig = {
  apiKey: "REMPLACE_PAR_TA_CLE_API",
  authDomain: "REMPLACE_PAR_TON_DOMAINE.firebaseapp.com",
  databaseURL: "https://REMPLACE_PAR_TON_ID-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "REMPLACE_PAR_TON_PROJECT_ID",
  storageBucket: "REMPLACE_PAR_TON_BUCKET.appspot.com",
  messagingSenderId: "REMPLACE_PAR_TON_SENDER_ID",
  appId: "REMPLACE_PAR_TON_APP_ID"
};

// Initialisation Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
