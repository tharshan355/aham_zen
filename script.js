let scene, camera, renderer, dust;
let isThinking = false;

// --- 1. THE DUST UI (Three.js) ---
function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    const geo = new THREE.BufferGeometry();
    const pos = [];
    for (let i = 0; i < 9000; i++) {
        pos.push(Math.random() * 2000 - 1000, Math.random() * 2000 - 1000, Math.random() * 2000 - 1000);
    }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.6, transparent: true, opacity: 0.2 });
    dust = new THREE.Points(geo, mat);
    scene.add(dust);
    camera.position.z = 500;
}

function animate() {
    requestAnimationFrame(animate);
    dust.rotation.y += 0.0003;
    if (isThinking) {
        dust.rotation.z += 0.005;
        dust.material.opacity = 0.4 + Math.sin(Date.now() * 0.005) * 0.2;
    }
    renderer.render(scene, camera);
}

// --- 2. THE EMOTIONAL FEMALE VOICE ---
function speak(text) {
    window.speechSynthesis.cancel(); // Stop any current speaking
    const msg = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    
    // Select the best female voice available on the browser
    msg.voice = voices.find(v => v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Google US English')) || voices[0];
    
    msg.pitch = 1.1; // Slightly feminine/soft
    msg.rate = 0.85; // Slower = more emotional
    window.speechSynthesis.speak(msg);
}

// --- 3. INPUT HANDLING ---
document.getElementById('userInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const val = e.target.value;
        if (!val) return;

        isThinking = true;
        e.target.value = "";
        document.getElementById('status').innerText = "SYNCHRONIZING";

        // This is where she "thinks" - replace with Gemini/Groq API call later
        setTimeout(() => {
            const reply = `I'm listening, Sri. Your words feel like stars in this midnight code.`;
            speak(reply);
            isThinking = false;
            document.getElementById('status').innerText = "NEURAL LINK STABLE";
        }, 1200);
    }
});

init();
animate();
window.onresize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
};