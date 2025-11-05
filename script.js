const first = () => {
  const value = document.getElementById("first").textContent;

  if(value == "Obapiya meka") {
    document.getElementById("first").innerHTML = "Meka thama aluth eka"
  } else {
    document.getElementById("first").innerHTML = "Obapiya meka"
  }
}

let count = 0;

const second = () => {
  const el = document.getElementById("second");
  if (!el) return; // nothing to do if element not present

  count++;

  const colors = ['red', 'green', 'blue', 'yellow', 'black'];

  // assign a color (cycle through the list)
  el.style.backgroundColor = colors[count % colors.length];
  console.log(count % colors.length)
};

// image cycling for the element with id="third"
let imageIndex = 0;
const thirdImages = [
  './images/image1.jpeg',
  './images/image2.jpeg',
  './images/image3.jpeg',
  './images/image4.jpeg'
];

const third = () => {
  const el = document.getElementById('third');
  if (!el) return;

  imageIndex = (imageIndex + 1) % thirdImages.length;
  el.src = thirdImages[imageIndex];
  el.alt = `Image ${imageIndex + 1}`;
};