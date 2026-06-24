// ============================================================
//  CONFIGURATION FIREBASE
//  Remplace ces valeurs par celles de ton projet Firebase !
//  https://console.firebase.google.com
// ============================================================
const firebaseConfig = {

  apiKey: "AIzaSyBhpvPZT3TgqNTMV4OMQ6kBTCfUQU4ELr8",

  authDomain: "maths-battlr.firebaseapp.com",

  databaseURL: "https://maths-battlr-default-rtdb.europe-west1.firebasedatabase.app",

  projectId: "maths-battlr",

  storageBucket: "maths-battlr.firebasestorage.app",

  messagingSenderId: "137944001638",

  appId: "1:137944001638:web:8eb5df014fafe400cb51a7"

};


// Initialisation Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
