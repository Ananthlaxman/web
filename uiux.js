const heart = document.getElementById('heartIcon');
const demoCard = document.querySelector('.card-demo');

let doubleTapTimer = null;

demoCard.addEventListener('click', (e) => {
    if (doubleTapTimer === null) {
        doubleTapTimer = setTimeout(() => {
            doubleTapTimer = null;
        }, 300);
    } else {
        clearTimeout(doubleTapTimer);
        doubleTapTimer = null;
        // Double tap detected
        heart.style.transform = 'scale(1.3)';
        heart.style.color = '#ff3366';
        setTimeout(() => {
            heart.style.transform = 'scale(1)';
            heart.style.color = '#ec489a';
        }, 300);
    }
});

demoCard.addEventListener('mouseenter', () => {
    demoCard.style.transform = 'scale(1.02)';
    demoCard.style.boxShadow = '0 25px 40px -12px rgba(236,72,153,0.4)';
});
demoCard.addEventListener('mouseleave', () => {
    demoCard.style.transform = 'scale(1)';
});