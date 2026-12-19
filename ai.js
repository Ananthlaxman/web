const demoBtn = document.getElementById('simulateBtn');
const resultDiv = document.getElementById('resultMessage');
const demoStatus = document.getElementById('demoStatus');

const inferences = [
    "✅ Detected: Person (92.3%) | Car (87.1%) | Traffic Light (99.4%)",
    "🖼️ Image segmentation: Background removed, object boundaries mapped.",
    "👁️ Facial recognition: Match found (confidence 98.2%)",
    "📹 Motion tracking: 3 objects moving in frame (speed calculated)",
    "🧠 Neural net processed in 24ms — edge optimized."
];

let inferenceIndex = 0;

demoBtn.addEventListener('click', () => {
    demoStatus.innerText = 'Processing Inference...';
    demoBtn.disabled = true;
    
    setTimeout(() => {
        const result = inferences[inferenceIndex % inferences.length];
        resultDiv.innerHTML = `<i class="fas fa-microchip"></i> ${result}`;
        demoStatus.innerText = 'AI Vision Ready';
        demoBtn.disabled = false;
        inferenceIndex++;
        
        // Add animation
        resultDiv.style.animation = 'none';
        resultDiv.offsetHeight;
        resultDiv.style.animation = 'fadeSlide 0.5s ease';
    }, 800);
});

// Add keyframe dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeSlide {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);