let lovePercent = 0;

function addLove(amount) {
  lovePercent += amount;
  if (lovePercent > 100) lovePercent = 100;

  document.getElementById('loveFill').style.width = lovePercent + '%';
  updateTeddy(lovePercent);
}

function updateTeddy(percent) {
  const teddy = document.getElementById('teddy');
  const box = document.getElementById('box');
  const text = document.getElementById('teddyText');

  teddy.className = 'teddy'; // Reset classes

  if (percent <= 30) {
    teddy.classList.add('shy');
    box.classList.remove('hidden');
    text.innerText = "Beary is hiding in the box… 📦🥺";
  } 
  else if (percent <= 60) {
    teddy.classList.add('peek1');
    box.classList.remove('hidden');
    text.innerText = "Beary is peeking out! 👀🧸";
  } 
  else if (percent < 100) {
    teddy.classList.add('peek2');
    box.classList.add('hidden'); // Box disappears
    text.innerText = "The box is gone! Beary wants a hug! ❤️";
  } 
  else {
    teddy.classList.add('love');
    box.classList.add('hidden');
    text.innerText = "BIG HUG! Beary loves you so much! 🤗💖";
  }
}