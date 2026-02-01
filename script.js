const analyzeBtn = document.getElementById('analyzeBtn');
const urlInput = document.getElementById('urlInput');
const resultsSection = document.getElementById('resultsSection');
const loadingState = document.getElementById('loadingState');
const scoreCircle = document.getElementById('scoreCircle');
const scoreDisplay = document.getElementById('scoreDisplay');
const carbonDisplay = document.getElementById('carbonDisplay');
const effDisplay = document.getElementById('effDisplay');
const riskDisplay = document.getElementById('riskDisplay');
const tipDisplay = document.getElementById('tipDisplay');
const gradeTitle = document.getElementById('gradeTitle');
const gradeDesc = document.getElementById('gradeDesc');
const modeToggle = document.getElementById('modeToggle');

let expertMode = false;

// Mode Toggle
if (modeToggle) {
    modeToggle.addEventListener('click', () => {
        expertMode = !expertMode;
        modeToggle.textContent = expertMode ? 'Expert Analysis' : 'Simple Analysis';
        modeToggle.classList.toggle('expert', expertMode);
        if (resultsSection.classList.contains('active')) {
            // Re-render if currently showing results
            const currentUrl = urlInput.value.trim();
            const scan = performScan(currentUrl);
            triggerUI(scan);
        }
    });
}

// 3D Tilt Logic
const card = document.getElementById('mainScoreCard');
if (card) {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
    });
}

// Intelligence Engine
analyzeBtn.addEventListener('click', () => {
    const url = urlInput.value.trim();
    if (!url) return;

    loadingState.style.display = 'block';
    resultsSection.classList.remove('active');
    analyzeBtn.disabled = true;

    // Simulated Complex Analysis
    setTimeout(() => {
        const scan = performScan(url);
        triggerUI(scan);

        loadingState.style.display = 'none';
        resultsSection.classList.add('active');
        analyzeBtn.disabled = false;

        window.scrollTo({ top: resultsSection.offsetTop - 100, behavior: 'smooth' });
    }, 1800);
});

function performScan(url) {
    const toxic = ['video', 'shop', 'cloud', 'social', 'amazon', 'netflix', 'youtube', 'facebook', 'instagram'];
    const pure = ['edu', 'gov', 'org', 'clean', 'eco', 'wiki', 'nature', 'sustainable'];

    let base = 70;
    if (toxic.some(t => url.toLowerCase().includes(t))) base = 30;
    else if (pure.some(p => url.toLowerCase().includes(p))) base = 92;

    const score = Math.min(99, Math.max(8, base + Math.floor(Math.random() * 15) - 7));

    return {
        score,
        carbon: (0.1 + (1.8 * (100 - score) / 100)).toFixed(2),
        eff: score > 85 ? 'Optimized' : (score > 60 ? 'Standard' : 'Heavy Lattice'),
        risk: score > 80 ? 'Minimal' : (score > 50 ? 'Moderate' : 'High Alert'),
        tip: getTip(score)
    };
}

function getTip(score) {
    const tips = [
        'Enable Next-Gen image compression to save 40% energy.',
        'Shift server load to renewable regions to cut footprint.',
        'Close orphan trackers to reduce digital friction.',
        'Minimalist CSS refactoring could boost EcoScore by 15 pts.',
        'Green-verified CDN detected. Maintain current structure.'
    ];
    return tips[Math.floor(Math.random() * tips.length)];
}

function triggerUI(data) {
    // Animate Score
    let count = 0;
    const circumference = 2 * Math.PI * 100;
    scoreCircle.style.strokeDasharray = circumference;

    const interval = setInterval(() => {
        if (count >= data.score) {
            clearInterval(interval);
            return;
        }
        count++;
        scoreDisplay.textContent = count;
        const offset = circumference - (count / 100) * circumference;
        scoreCircle.style.strokeDashoffset = offset;

        const shade = count > 80 ? '#10b981' : (count > 50 ? '#f59e0b' : '#ef4444');
        scoreCircle.style.stroke = shade;
    }, 15);

    carbonDisplay.textContent = data.carbon + 'g';
    effDisplay.textContent = data.eff;
    riskDisplay.textContent = data.risk;

    if (expertMode) {
        carbonDisplay.innerHTML = `${data.carbon}g <small style="display:block; font-size: 0.7rem; color: var(--accent-glow);">μ-Emissions: ${(data.carbon * 1000).toFixed(0)}μg</small>`;
        effDisplay.innerHTML = `${data.eff} <small style="display:block; font-size: 0.7rem; color: var(--accent-glow);">Lattice Weight: ${Math.floor(Math.random() * 500)}kb</small>`;
        riskDisplay.innerHTML = `${data.risk} <small style="display:block; font-size: 0.7rem; color: var(--accent-glow);">Vector Analysis: Active</small>`;
    }

    tipDisplay.textContent = data.tip;

    if (data.score > 80) {
        gradeTitle.textContent = "Eco-Shield Elite";
        gradeDesc.textContent = "Carbon-neutral baseline achieved. This is the gold standard of digital sustainability.";
    } else if (data.score > 50) {
        gradeTitle.textContent = "Sub-Optimal State";
        gradeDesc.textContent = "Moderate energy leak detected. Resource pruning recommended for climate compliance.";
    } else {
        gradeTitle.textContent = "Crisis Protocol";
        gradeDesc.textContent = "Heavy environmental degradation. Massive data throughput causing significant thermal exhaust.";
    }
}