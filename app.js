const firebaseConfig = {
  apiKey: "YOUR_KEY_HERE",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "....",
  appId: "...."
};
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const form = document.getElementById('bookingForm');
const msg = document.getElementById('msg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  db.collection('bookings').add({name, service, date, createdAt: new Date()})
  .then(() => {msg.innerText = '✅ Booking stored in Firebase Cloud successfully.'; form.reset();})
  .catch(err => {console.error(err); msg.innerText = '❌ Error saving booking.';});
});