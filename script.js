function burstCelebration() {
    const wrapper = document.getElementById('celebration-wrapper');
    const confettiColors = ['#ff6b81', '#1e90ff', '#2ed573', '#ffa502', '#9b59b6', '#ff4757', '#fff'];
    const tulipTypes = ['🌷', '🌸', '🌹']; 
    
    // 1. GENERATE PAPER CONFETTI (70 Items)
    for (let i = 0; i < 70; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        const randomColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        const randomLeft = Math.random() * 100; 
        const randomSize = Math.random() * 8 + 6; // 6px to 14px
        const randomDuration = Math.random() * 3 + 2; // 2s to 5s
        
        confetti.style.backgroundColor = randomColor;
        confetti.style.left = randomLeft + '%';
        confetti.style.width = randomSize + 'px';
        confetti.style.height = randomSize + 'px';
        confetti.style.animationDuration = randomDuration + 's';
        
        // 30% chance to turn square confetti into circle confetti
        if (Math.random() > 0.7) {
            confetti.style.borderRadius = '50%';
        }
        
        wrapper.appendChild(confetti);
        
        setTimeout(() => { confetti.remove(); }, randomDuration * 1000);
    }

    // 2. GENERATE FALLING TULIPS (30 Items)
    for (let i = 0; i < 30; i++) {
        const tulip = document.createElement('div');
        tulip.classList.add('falling-tulip');
        
        tulip.innerText = tulipTypes[Math.floor(Math.random() * tulipTypes.length)];
        
        const randomLeft = Math.random() * 100; 
        const randomSize = Math.random() * 1.2 + 1.2; // 1.2rem to 2.4rem
        const randomDuration = Math.random() * 3 + 2.5; 
        
        tulip.style.left = randomLeft + '%';
        tulip.style.fontSize = randomSize + 'rem';
        tulip.style.animationDuration = randomDuration + 's';
        
        wrapper.appendChild(tulip);
        
        setTimeout(() => { tulip.remove(); }, randomDuration * 1000);
    }
}