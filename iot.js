function randomRange(min, max) {
    return (Math.random() * (max - min) + min).toFixed(1);
}

function updateSensors() {
    document.getElementById('tempVal').innerText = randomRange(18, 32);
    document.getElementById('humidVal').innerText = randomRange(30, 85);
    document.getElementById('noiseVal').innerText = randomRange(35, 78);
    document.getElementById('energyVal').innerText = randomRange(200, 580);
}

document.getElementById('simulateIoT').addEventListener('click', () => {
    updateSensors();
    const refreshIcon = document.getElementById('refreshIcon');
    refreshIcon.style.transform = 'rotate(360deg)';
    refreshIcon.style.transition = 'transform 0.5s';
    setTimeout(() => { refreshIcon.style.transform = 'rotate(0deg)'; }, 500);
    
    // Simulate automation rule trigger
    const energy = parseFloat(document.getElementById('energyVal').innerText);
    if(energy > 500) {
        alert("⚡ Energy spike detected! Smart grid optimization activated.");
    }
});

// Auto update every 8 seconds
setInterval(updateSensors, 8000);