const startExperience = document.querySelector('#startExperience');
const videoElement = document.querySelector('#videoElement');
const videoOverlay = document.querySelector('#videoOverlay');
const captureButton = document.querySelector('#captureButton');
const stopButton = document.querySelector('#stopButton');
const analyzeButton = document.querySelector('#analyzeButton');
const statusText = document.querySelector('#analysisStatus');
const overallScore = document.querySelector('#overallScore');
const scoreLabel = document.querySelector('#scoreLabel');
const symmetryBar = document.querySelector('#symmetryBar');
const proportionBar = document.querySelector('#proportionBar');
const harmonyBar = document.querySelector('#harmonyBar');
const symmetryValue = document.querySelector('#symmetryValue');
const proportionValue = document.querySelector('#proportionValue');
const harmonyValue = document.querySelector('#harmonyValue');
const captureCanvas = document.querySelector('#captureCanvas');
const captureOverlay = document.querySelector('#captureOverlay');

let modelsLoaded = false;
let cameraReady = false;
let videoStream = null;
let capturedDataUrl = null;

const waitForFaceApi = () => {
  return new Promise((resolve) => {
    if (typeof faceapi !== 'undefined') {
      resolve();
    } else {
      const checkInterval = setInterval(() => {
        if (typeof faceapi !== 'undefined') {
          clearInterval(checkInterval);
          resolve();
        }
      }, 100);
      // Timeout de 10 segundos
      setTimeout(() => {
        clearInterval(checkInterval);
        resolve();
      }, 10000);
    }
  });
};

const setStatus = (message, type = 'normal') => {
  statusText.textContent = message;
  statusText.className = type === 'error' ? 'status-error' : type === 'success' ? 'status-success' : 'status-normal';
};

const updateButtonState = () => {
  captureButton.disabled = !modelsLoaded || !cameraReady;
  analyzeButton.disabled = !capturedDataUrl || !modelsLoaded;
  stopButton.disabled = !cameraReady;
};

const setResult = (element, value) => {
  element.style.width = `${value}%`;
};

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const loadFaceModels = async () => {
  try {
    await waitForFaceApi();
    
    if (typeof faceapi === 'undefined') {
      throw new Error('FaceAPI não carregou. Recarregue a página.');
    }

    const modelBase = 'https://cdn.jsdelivr.net/npm/face-api.js@0.20.2/weights';
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(modelBase),
      faceapi.nets.faceLandmark68TinyNet.loadFromUri(modelBase)
    ]);
    modelsLoaded = true;
    updateButtonState();
    setStatus(cameraReady ? 'Modelos carregados. Capture a foto.' : 'Modelos carregados. Clique em iniciar para abrir a câmara.', 'success');
  } catch (error) {
    console.error('Erro ao carregar os modelos:', error);
    setStatus(`Erro: ${error.message || 'Falha ao carregar modelos. Verifique a conexão.'}`, 'error');
  }
};

const startCamera = async () => {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('getUserMedia não disponível neste navegador');
    }
    
    const constraints = { 
      video: { 
        facingMode: 'user',
        width: { ideal: 640 },
        height: { ideal: 480 }
      },
      audio: false
    };
    
    videoStream = await navigator.mediaDevices.getUserMedia(constraints);
    videoElement.srcObject = videoStream;
    
    // Aguardar que o vídeo esteja pronto
    await new Promise((resolve) => {
      videoElement.onloadedmetadata = () => {
        videoElement.play();
        resolve();
      };
    });
    
    cameraReady = true;
    resizeOverlay(videoElement, videoOverlay);
    updateButtonState();
    setStatus(modelsLoaded ? 'Câmara ativa. Capture o seu rosto.' : 'Câmara ativa. Modelos a carregar...', 'success');
  } catch (error) {
    console.error('Erro ao ativar a câmera:', error);
    const errorMsg = error.name === 'NotAllowedError' 
      ? 'Permissão de câmara negada. Verifique as definições do navegador.'
      : error.name === 'NotFoundError'
      ? 'Câmara não encontrada. Verifique se tem uma câmara ligada.'
      : `Erro: ${error.message}`;
    setStatus(errorMsg, 'error');
  }
};

const stopCamera = () => {
  if (videoStream) {
    videoStream.getTracks().forEach((track) => track.stop());
    videoStream = null;
    videoElement.srcObject = null;
    setStatus('Câmara parada. Clique em iniciar novamente.', 'normal');
  }
};

const resizeOverlay = (media, canvas) => {
  canvas.width = media.videoWidth || media.clientWidth;
  canvas.height = media.videoHeight || media.clientHeight;
  canvas.style.width = `${media.clientWidth}px`;
  canvas.style.height = `${media.clientHeight}px`;
};

const capturePhoto = () => {
  if (!cameraReady) {
    setStatus('Ative a webcam antes de capturar.', 'error');
    return;
  }
  if (!modelsLoaded) {
    setStatus('Modelos ainda a carregar. Aguarde alguns segundos.', 'warning');
    return;
  }

  const context = captureCanvas.getContext('2d');
  captureCanvas.width = videoElement.videoWidth;
  captureCanvas.height = videoElement.videoHeight;
  context.drawImage(videoElement, 0, 0, captureCanvas.width, captureCanvas.height);
  capturedDataUrl = captureCanvas.toDataURL('image/jpeg', 0.85);
  captureOverlay.width = captureCanvas.width;
  captureOverlay.height = captureCanvas.height;
  captureOverlay.style.width = `${captureCanvas.clientWidth}px`;
  captureOverlay.style.height = `${captureCanvas.clientHeight}px`;
  updateButtonState();
  setStatus('Foto capturada. Clique em analisar para obter resultados.', 'success');
};

const drawLandmarks = (landmarks, canvas) => {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#5effd8';
  ctx.lineWidth = 2;

  const drawShape = (points) => {
    if (!points || points.length === 0) return;
    ctx.beginPath();
    points.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.closePath();
    ctx.stroke();
  };

  drawShape(landmarks.getJawOutline());
  drawShape(landmarks.getLeftEye());
  drawShape(landmarks.getRightEye());
  drawShape(landmarks.getMouth());
  drawShape(landmarks.getNose());
};

const calculateMetrics = (detection) => {
  const box = detection.detection.box;
  const landmarks = detection.landmarks;
  const points = landmarks.positions;
  const midpointX = box.x + box.width / 2;
  const faceWidth = box.width;
  const symmetryPairs = [
    [points[36], points[45]],
    [points[39], points[42]],
    [points[31], points[35]],
    [points[48], points[54]]
  ];

  const symmetry = Math.round(clamp(
    symmetryPairs.reduce((sum, [left, right]) => {
      const leftDist = Math.abs(left.x - midpointX);
      const rightDist = Math.abs(right.x - midpointX);
      return sum + (100 - (Math.abs(leftDist - rightDist) / (faceWidth / 2)) * 100);
    }, 0) / symmetryPairs.length,
  0, 100));

  const noseLength = landmarks.getNose()[0] ? Math.hypot(points[27].x - points[33].x, points[27].y - points[33].y) : 1;
  const mouthWidth = Math.hypot(points[48].x - points[54].x, points[48].y - points[54].y);
  const aspectRatio = box.height / box.width;
  const ratioScore = clamp(100 - Math.abs(aspectRatio - 1.618) * 35, 0, 100);
  const mouthNoseScore = clamp(100 - Math.abs((mouthWidth / noseLength) - 1.6) * 30, 0, 100);
  const proportion = Math.round((ratioScore + mouthNoseScore) / 2);

  const harmony = Math.round(clamp((symmetry * 0.45) + (proportion * 0.45) + (100 - Math.abs(mouthWidth - box.width / 2) / (box.width / 2) * 100) * 0.1, 0, 100));
  const overall = Math.round((symmetry + proportion + harmony) / 3);

  return { symmetry, proportion, harmony, overall };
};

const renderResults = (results) => {
  overallScore.textContent = results.overall;
  scoreLabel.textContent = `Score geral: ${results.overall}%`;
  symmetryValue.textContent = `${results.symmetry}%`;
  proportionValue.textContent = `${results.proportion}%`;
  harmonyValue.textContent = `${results.harmony}%`;
  setResult(symmetryBar, results.symmetry);
  setResult(proportionBar, results.proportion);
  setResult(harmonyBar, results.harmony);
};

const sendResults = async (analysis) => {
  try {
    const response = await fetch('/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(analysis)
    });
    const result = await response.json();
    if (!result.success) throw new Error(result.error || 'Falha ao salvar histórico');
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

const analyzeCapture = async () => {
  if (!capturedDataUrl) {
    setStatus('Capture uma foto antes de analisar.', 'error');
    return;
  }
  if (!modelsLoaded) {
    setStatus('Modelos ainda a carregar. Aguarde alguns segundos.', 'error');
    return;
  }

  setStatus('Analisando rosto...', 'normal');

  try {
    const image = new Image();
    image.src = capturedDataUrl;
    
    // Usar promise para aguardar carregamento da imagem
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      // Timeout de segurança
      setTimeout(() => reject(new Error('Timeout ao carregar imagem')), 5000);
    });
    
    const options = new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.5 });
    const detection = await faceapi.detectSingleFace(image, options).withFaceLandmarks(true);

    if (!detection) {
      setStatus('Nenhum rosto detectado. Tente outra captura.', 'error');
      return;
    }

    drawLandmarks(detection.landmarks, captureOverlay);
    const metrics = calculateMetrics(detection);
    renderResults(metrics);

    const saved = await sendResults({ results: metrics, imageData: capturedDataUrl });
    if (saved) {
      setStatus('Análise concluída e registada no histórico.', 'success');
    } else {
      setStatus('Análise concluída, mas falha ao guardar o histórico.', 'error');
    }
  } catch (error) {
    console.error('Erro ao analisar captura:', error);
    setStatus(`Erro na análise: ${error.message}`, 'error');
  }
};

if (videoElement) {
  const initializeApp = async () => {
    await waitForFaceApi();
    
    startExperience.addEventListener('click', async () => {
      await startCamera();
      loadFaceModels();
    });

    captureButton.addEventListener('click', capturePhoto);
    stopButton.addEventListener('click', stopCamera);
    analyzeButton.addEventListener('click', analyzeCapture);

    window.addEventListener('resize', () => {
      if (videoElement.videoWidth) resizeOverlay(videoElement, videoOverlay);
      if (captureCanvas.width) {
        captureOverlay.style.width = `${captureCanvas.clientWidth}px`;
        captureOverlay.style.height = `${captureCanvas.clientHeight}px`;
      }
    });

    captureButton.disabled = true;
    analyzeButton.disabled = true;
    stopButton.disabled = true;
    setStatus('Clique em Iniciar Análise para ligar a webcam.', 'normal');
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
  } else {
    initializeApp();
  }
}
