// Animación extra flotante
const btn = document.querySelector('.whatsapp-btn');

let up = true;
setInterval(()=>{
    btn.style.transform = up ? 'translateY(-6px)' : 'translateY(0)';
    up = !up;
}, 900);
