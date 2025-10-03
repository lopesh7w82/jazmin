// TU CÓDIGO COMPLETO CON drawNormalPage() CORREGIDO

let img = [];
let imgLoaded = [];
let song;
let myVideo;
let videoPlaying = false;
let coverImg;

let currentPage = -1;
const totalPages = 7;

let photoFiles = [
  "love1.jpg",
  "love2.jpg",
  "love3.jpg",
  "love4.jpg",
  "love5.jpg",
  "", // página 5 -> video
  ""  // página 6 -> última página editable completa
];

let sparkles = [];
let time = 0;

let userTextareas = [];

let fade = 0;
let imgFade = 0;
let targetPage = -1;

let typingText = [
  "quiero que sepas que en verdad me importas demasiado, esos ojitos tuyos me tienen loco, obsesionado, enamorado hasta de TU mas minimo detalle 💘",
  "Des que TU estas a mi LADO Todo para mi es felicidad no se pero TU me haces sentir cosas que nucna antes habia sentido like ser muy carinoso, a ti estoy dispuesto a darte Todo Jazmin quiero que tengas ESO en cuenca.",
  "Ya lo sabes pero a mi me gustan muchos tus ojitos hermosos, easa carita tuya me encata mucho es mur tierna 😻 ay ay does si TU TE vieras desde mis entendieras como TE Veo ❤️‍🩹",
  "No puedo con tanta ternura 😻 Cada vez que miro esos ojitos enormes y esos cachetitos que parecen abrazarte solos, siento que mi corazón se derrite. Eres pequeñita, pero llenas todo de amor y alegría 💖 No hay un solo momento en que no quiera quedarme mirándote y mimándote.",
  "TU ere' mi niña chitita preciosha, mi bebe chiquita tu eres mi todo, mi mundo, mi universo, mi vida, mi amor, simplemente tu lo eres todo para mi eso lo tengo claro desde que te conozco y me enamore profundamente de ti mi  niña 💕❤️‍🩹",
  "", // página 5 -> video
  `Ya lo sabes pero desde que tú llegaste a mi vida sabes que para mí todo ha sido bien, tú te has dado cuenta de eso: cuando estoy mal tú siempre estás para mí. A veces como ya te he dicho pienso que te molesto, pero tú siempre me dices que no, que te hable, que no es mi culpa, y la verdad cuando tú estás mal, aunque a veces no me lo digas, yo siempre intento estar para ti. 

Tú me dices que no pasa nada pero en realidad sí, y solo quiero que sepas que me tienes a mí, que en verdad me importas demasiado como para que cuando tú estás mal yo no me preocupe por ti. Porque cuando yo estoy mal tú te preocupas por mí 💖. 

Te agradezco mucho mi amor por estar a mi lado, no sabes lo feliz que me hace saber que tú eres mi pareja. Te amo demasiado 💕 No olvides que me tienes a mí ❤️`
];

let typingCharIndex = 0;
let typingSpeed = 2;
let typingPage = -1;

function preload() {
  coverImg = loadImage("snoopy.jpg");
  for (let i = 0; i < totalPages; i++) {
    imgLoaded[i] = false;
    if (photoFiles[i] && photoFiles[i] !== "") {
      img[i] = loadImage(photoFiles[i],
        () => imgLoaded[i] = true,
        () => imgLoaded[i] = false
      );
    } else {
      img[i] = null;
    }
  }
  song = loadSound("letme.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  imageMode(CENTER);
  rectMode(CORNER);
  textFont("Georgia");

  myVideo = createVideo("miVideo.mp4");
  myVideo.hide();

  for (let i = 0; i < totalPages; i++) {
    let ta = createElement("textarea");
    ta.style("resize", "none");
    ta.style("font-family", "Georgia");
    ta.style("font-size", width * 0.018 + "px");
    ta.style("font-weight", "bold");
    ta.style("color", "black");
    ta.style("border", "none");
    ta.style("background", "transparent");
    ta.style("outline", "none");
    ta.style("text-align", "center");
    ta.style("overflow", "hidden");
    ta.style("display", "none");

    ta.elt.oninput = function () {
      this.style.height = "auto";
      this.style.height = this.scrollHeight + "px";
    };

    ta.elt.onmousedown = e => e.stopPropagation();
    ta.elt.onmouseup = e => e.stopPropagation();
    ta.elt.onkeydown = e => e.stopPropagation();

    userTextareas[i] = ta;

    let saved = localStorage.getItem("page_text_" + i);
    if (saved) ta.value(saved);

    ta.elt.addEventListener("input", function () {
      localStorage.setItem("page_text_" + i, this.value);
    });
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  for (let i = 0; i < userTextareas.length; i++) {
    if (userTextareas[i]) userTextareas[i].style("font-size", width * 0.018 + "px");
  }
}

function draw() {
  time += 0.01;

  if (targetPage !== -1) {
    currentPage = targetPage;
    targetPage = -1;
    fade = 0;
    imgFade = 0;
    typingCharIndex = 0;
    typingPage = -1;
  }

  if (fade < 255) fade += 5;

  const pageWidth = width * 0.8;
  const pageHeight = height * 0.75;
  const bookLeft = (width - pageWidth) / 2;
  const bookTop = (height - pageHeight) / 2;

  if (currentPage === -1) {
    drawInitialCover(bookLeft, bookTop, pageWidth, pageHeight);
    hideAllTextareas();
    return;
  }

  if (currentPage === 6) drawPurpleBlackBackground(bookLeft, bookTop, pageWidth, pageHeight);
  else drawPinkBackground(bookLeft, bookTop, pageWidth, pageHeight);

  if (currentPage === 5) drawVideoPage(bookLeft, bookTop, pageWidth, pageHeight);
  else if (currentPage === 6) drawFullPageTextarea(bookLeft, bookTop, pageWidth, pageHeight, currentPage);
  else drawNormalPage(bookLeft, bookTop, pageWidth, pageHeight, currentPage);

  drawNavigationButtons();
  updateSparkles();
}

function drawPinkBackground(x, y, w, h) {
  fill(255, 192, 203);
  stroke(200);
  rect(x, y, w, h, 6);
}

function drawPurpleBlackBackground(x, y, w, h) {
  for (let i = 0; i < h; i++) {
    let t = map(i, 0, h, 0, 1);
    let c = lerpColor(color(128, 0, 128), color(0, 0, 0), t);
    stroke(c);
    line(x, y + i, x + w, y + i);
  }
}

function drawInitialCover(x, y, w, h) {
  drawPinkBackground(x, y, w, h);
  if (coverImg) {
    let maxW = w * 0.9;
    let maxH = h * 0.72;
    let aspect = coverImg.width / coverImg.height;
    let newW = maxW;
    let newH = newW / aspect;
    if (newH > maxH) { newH = maxH; newW = newH * aspect; }
    image(coverImg, x + w / 2, y + h / 2 - h * 0.03, newW, newH);
  }
  fill(255, 105, 180);
  textSize(width * 0.022);
  textAlign(CENTER, CENTER);
  text("🌷 💘", x + w / 2, y + h - h * 0.09);
}

function drawNormalPage(x, y, w, h, pageIndex) {
  let imgH = 0;

  if (imgLoaded[pageIndex] && img[pageIndex]) {
    if (imgFade < 255) imgFade += 2;
    tint(255, imgFade);
    let imgMaxW = w * 0.92;
    let imgMaxH = h * 0.5;
    let aspect = img[pageIndex].width / img[pageIndex].height;
    let newW = imgMaxW;
    let newH = newW / aspect;
    if (newH > imgMaxH) { newH = imgMaxH; newW = newH * aspect; }
    image(img[pageIndex], x + w / 2, y + h * 0.15 + newH / 2, newW, newH);
    imgH = newH;
    noTint();
  }

  if (typingPage !== pageIndex) {
    typingPage = pageIndex;
    typingCharIndex = 0;
  }

  let textToShow = typingText[pageIndex].substring(0, Math.floor(typingCharIndex));
  fill(0, fade);
  textSize(width * 0.018);
  textAlign(LEFT, TOP);

  let textBoxWidth = w * 0.85;
  let textBoxX = x + (w - textBoxWidth) / 2;
  let textY = y + h * 0.15 + imgH + 25;

  text(textToShow, textBoxX, textY, textBoxWidth);

  if (typingCharIndex < typingText[pageIndex].length) {
    typingCharIndex += typingSpeed * deltaTime / 16;
  }

  hideAllTextareas();
}

function drawFullPageTextarea(x, y, w, h, pageIndex){
  hideAllTextareas();
  if(userTextareas[pageIndex]){
    let ta = userTextareas[pageIndex];
    ta.position(x + w*0.015, y + h*0.015);
    ta.size(w - w*0.03, h - h*0.03);
    ta.style("display","block");
    ta.style("color","white");
    ta.style("font-weight","bold");
    ta.style("font-size", width * 0.018 + "px");
  }
}

function drawVideoPage(x, y, w, h) {
  fill(255, 192, 203);
  rect(x, y, w, h, 6);

  let maxW = w - w*0.05;
  let maxH = h - h*0.1;
  let aspect = (myVideo && myVideo.width > 0 ? myVideo.width : 16) / (myVideo && myVideo.height > 0 ? myVideo.height : 9);
  let videoW = maxW;
  let videoH = videoW / aspect;
  if (videoH > maxH) { videoH = maxH; videoW = videoH * aspect; }

  image(myVideo, x + w / 2, y + h / 2, videoW, videoH);

  if (!videoPlaying) {
    let btnX = x + w / 2 + sin(time * 2) * (w*0.01);
    let btnY = y + h - h*0.075 + cos(time * 2) * (h*0.01);
    fill(255, 105, 180);
    rectMode(CENTER);
    rect(btnX, btnY, w*0.2, h*0.06, 12);
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(width * 0.018);
    text("Reproducir Video", btnX, btnY);
    rectMode(CORNER);
  }
}

function drawNavigationButtons() {
  const centerX = width / 2;
  const btnW = width * 0.15, btnH = height * 0.06;
  rectMode(CENTER);

  fill(30, 30, 30, 220);
  rect(centerX - width*0.125, height - height*0.08, btnW, btnH, 10);
  fill(255, 230, 80);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(width * 0.018);
  text("⬅ Atrás", centerX - width*0.125, height - height*0.08);

  fill(30, 30, 30, 220);
  rect(centerX + width*0.125, height - height*0.08, btnW, btnH, 10);
  fill(255, 230, 80);
  text("Adelante ➡", centerX + width*0.125, height - height*0.08);

  rectMode(CORNER);
}

function mousePressed() { handleInteraction(mouseX, mouseY); }
function touchStarted() { if(touches.length>0) handleInteraction(touches[0].x, touches[0].y); return false; }

function handleInteraction(x, y) {
  const centerX = width / 2;
  const btnW = width * 0.15, btnH = height * 0.06;

  if (currentPage === -1) {
    currentPage = 0;
    if(song && typeof song.isPlaying==="function" && !song.isPlaying()) song.loop();
    return;
  }

  if (dist(x,y,centerX - width*0.125, height - height*0.08) < Math.max(btnW,btnH)/2) {
    targetPage = max(0, currentPage - 1);
    fade = 0; imgFade = 0; typingCharIndex = 0;
    if (currentPage === 5 && videoPlaying) { myVideo.pause(); videoPlaying = false; if(song && !song.isPlaying()) song.loop(); }
    return;
  }

  if (dist(x,y,centerX + width*0.125, height - height*0.08) < Math.max(btnW,btnH)/2) {
    targetPage = min(totalPages - 1, currentPage + 1);
    fade = 0; imgFade = 0; typingCharIndex = 0;
    if (currentPage === 5 && videoPlaying) { myVideo.pause(); videoPlaying = false; if(song && !song.isPlaying()) song.loop(); }
    return;
  }

  if (currentPage === 5 && !videoPlaying) { myVideo.loop(); videoPlaying = true; if(song && song.isPlaying()) song.pause(); }
}

function hideAllTextareas() {
  for (let i = 0; i < userTextareas.length; i++) {
    if (userTextareas[i]) userTextareas[i].style("display", "none");
  }
}

function updateSparkles() {
  if(frameCount % 12 === 0) sparkles.push({ x: random(width*0.3,width*0.7), y: random(height*0.3,height*0.7), size: random(2,5), a: 255});
  for(let i=sparkles.length-1;i>=0;i--){
    let s = sparkles[i];
    noStroke();
    fill(255,250,200,s.a);
    ellipse(s.x,s.y,s.size);
    s.a -=6;
    if(s.a<=0)sparkles.splice(i,1);
  }
}