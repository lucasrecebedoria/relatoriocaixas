const firebaseConfig = {
    apiKey: "AIzaSy************",
    authDomain: "relatoriocaixas.firebaseapp.com",
    projectId: "relatoriocaixas",
    storageBucket: "relatoriocaixas.appspot.com",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdefghijk"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// Lista de usuários autorizados
const ADMIN_EMAILS = ["master@example.com"];