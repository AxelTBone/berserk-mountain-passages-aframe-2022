document.getElementsByTagName('body').onload = scroll.restart;
document.getElementsByTagName('body').onload

function RevealContent() {
    anime({
        targets: '#introduction-background',
        translateY: -1080,
        opacity: -1,
        duration: 1000,
        easing: 'linear'
    });
}

function FirstActive() {
    anime({
        targets: '#first',
        scale: [{value: 1}, {value: 1.4}, {value: 1, delay: 400}],
        rotateY: {value: '+=180', delay: 200},
        rotate: {value: '+=360', delay: 200},
        duration: 1800
    });
}

function SecondActive() {
    anime({
        targets: '#second',
        scale: [{value: 1}, {value: 1.4}, {value: 1, delay: 400}],
        rotateY: {value: '+=180', delay: 200},
        rotate: {value: '+=360', delay: 200},
        duration: 1800
    });
}

function ThirdActive() {
    anime({
        targets: '#third',
        scale: [{value: 1}, {value: 1.4}, {value: 1, delay: 400}],
        rotateY: {value: '+=180', delay: 200},
        rotate: {value: '+=360', delay: 200},
        duration: 1800
    });
}

function BackgroundWaveActive() {
    anime({
        targets: '#wave2, #wave3',
        easing: 'linear',
        scale: [{value: 1.1, delay: 100}, {value: 1, delay: 100}],
        translateY: [{value: 0, delay: 100}, {value: -25, delay: 100}, {value: 0, delay: 100}],
        duration: 5000,
        loop: true
    });
}

function SlideUpHover() {
    anime({
        targets: '#wave1',
        easing: 'linear',
        scale: 1.2,
        translateY: -100,
        duration: 500,
    });
}