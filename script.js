// 1. Create the map and set initial view (0,0 is near the Gulf of Guinea; zoom 2 = whole world)
const map = L.map('map').setView([0, 0], 2);

// 2. Add a tile layer (the actual map imagery)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Store stories in memory (this will reset on refresh)
let stories = [];

// Keep track of where the user clicked
let selectedLatLng = null;

// 3. When the user clicks on the map, remember that location
map.on('click', (e) => {
  selectedLatLng = e.latlng;
  const coordText = `Selected: ${selectedLatLng.lat.toFixed(5)}, ${selectedLatLng.lng.toFixed(5)}`;
  document.getElementById('selected-coords').textContent = coordText;
});

// 4. Handle the “Save story” button
const storyTextArea = document.getElementById('story-text');
const saveButton = document.getElementById('save-story');

saveButton.addEventListener('click', () => {
  // Make sure a location is chosen
  if (!selectedLatLng) {
    alert('Click on the map to choose a location first.');
    return;
  }

  // Make sure there is text
  const text = storyTextArea.value.trim();
  if (!text) {
    alert('Please write a story before saving.');
    return;
  }

  // Create a new story object
  const newStory = {
    lat: selectedLatLng.lat,
    lng: selectedLatLng.lng,
    text: text
  };

  // Add to array
  stories.push(newStory);

  // Add a marker on the map immediately
  L.marker([newStory.lat, newStory.lng])
    .addTo(map)
    .bindPopup(newStory.text)
    .openPopup();

  // Clear the textarea
  storyTextArea.value = '';
});
