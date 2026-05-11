const arContainer = document.querySelector('#ar-container');
const startButton = document.querySelector('#start-ar');
const exitButton = document.querySelector('#exit-ar');
const applyTargetButton = document.querySelector('#apply-target');
const targetUrlInput = document.querySelector('#target-url');
const contentChoice = document.querySelector('#content-choice');
const overlayScale = document.querySelector('#overlay-scale');
const overlayHeight = document.querySelector('#overlay-height');
const statusMessage = document.querySelector('#status-message');
const hudStatus = document.querySelector('#hud-status');
const imageTarget = document.querySelector('#image-target');
const trackedContent = document.querySelector('#tracked-content');
const overlays = Array.from(document.querySelectorAll('.overlay-set'));

const params = new URLSearchParams(window.location.search);
const targetFromQuery = params.get('target');

if (targetFromQuery) {
  targetUrlInput.value = targetFromQuery;
  setTargetUrl(targetFromQuery);
}

function setStatus(message, state = 'waiting') {
  statusMessage.textContent = message;
  statusMessage.className = `status ${state}`;
  hudStatus.textContent = message;
}

function setTargetUrl(url) {
  const trimmedUrl = url.trim();

  if (!trimmedUrl) {
    setStatus('Add a valid NFT descriptor URL', 'lost');
    return;
  }

  imageTarget.setAttribute('url', trimmedUrl);
  setStatus('Target library loaded. Start AR and scan the image.', 'waiting');
}

function showOverlay(name) {
  overlays.forEach((overlay) => {
    overlay.setAttribute('visible', overlay.id === `${name}-overlay`);
  });
}

function updateTransform() {
  const scale = overlayScale.value;
  const height = overlayHeight.value;
  trackedContent.setAttribute('scale', `${scale} ${scale} ${scale}`);
  trackedContent.setAttribute('position', `75 ${height} -65`);
}

function startAr() {
  setTargetUrl(targetUrlInput.value);
  arContainer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setStatus('Looking for image target…', 'waiting');
}

function stopAr() {
  arContainer.classList.add('hidden');
  document.body.style.overflow = '';
  setStatus('AR paused. Start again when ready.', 'waiting');
}

startButton.addEventListener('click', startAr);
exitButton.addEventListener('click', stopAr);
applyTargetButton.addEventListener('click', () => setTargetUrl(targetUrlInput.value));
contentChoice.addEventListener('change', (event) => showOverlay(event.target.value));
overlayScale.addEventListener('input', updateTransform);
overlayHeight.addEventListener('input', updateTransform);

imageTarget.addEventListener('targetFound', () => {
  setStatus('Image target tracked', 'tracking');
});

imageTarget.addEventListener('targetLost', () => {
  setStatus('Tracking lost. Keep the whole image in view.', 'lost');
});

showOverlay(contentChoice.value);
updateTransform();
