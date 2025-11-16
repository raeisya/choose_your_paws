const cardContainer = document.getElementById('card-container');
const dislike = document.getElementById('dislike');
const like = document.getElementById('like');
const summaryDiv = document.getElementById('summary');
const likeCountSpan = document.getElementById('like-count');
const likedCatsDiv = document.getElementById('liked-cats');

let catImages = [];
let currentIndex = 0;
let likedCats = [];
let dislikedCats = [];

async function fetchCats() {
  try {
    const response = await fetch('https://cataas.com/api/cats?limit=10');
    const data = await response.json();
    catImages = data.map((cat) => `https://cataas.com/cat/${cat.id}`);
    showCurrentCat();
  } catch (error) {
    console.log('Error fetching cats', error);
  }
}

function showCurrentCat() {
  cardContainer.innerHTML = '';
  if (currentIndex >= catImages.length) {
    showSummary();
    return;
  }
  const img = document.createElement('img');
  img.src = catImages[currentIndex];
  const card = document.createElement('div');
  card.classList.add('card');
  card.appendChild(img);
  cardContainer.appendChild(card);
}

function swipeLike() {
  likedCats.push(catImages[currentIndex]);
  updateLikeCount();
  nextCat();
}

function swipeDislike() {
  dislikedCats.push(catImages[currentIndex]);
  nextCat();
}

function updateLikeCount() {
  likeCountSpan.textContent = likedCats.length;
}

function nextCat() {
  currentIndex++;
  showCurrentCat();
}

function showSummary() {
  document.querySelector('.container').classList.add('hidden');
  summaryDiv.classList.remove('hidden');
  updateLikeCount();
  likedCatsDiv.innerHTML = '';
  likedCats.forEach((url) => {
    const img = document.createElement('img');
    img.src = url;
    likedCatsDiv.appendChild(img);
  });
}

like.addEventListener('click', swipeLike);
dislike.addEventListener('click', swipeDislike);

fetchCats();
