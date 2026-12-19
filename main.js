// Experiência panorâmica (RV) da página teste.html.
// As verificações abaixo evitam erro no console quando as bibliotecas
// pannellum/gsap não são carregadas na página.
if (typeof pannellum !== 'undefined' && document.getElementById('panorama')) {
    pannellum.viewer('panorama', {
        type: 'equirectangular',
        // Observação: esta imagem panorâmica não existe no repositório;
        // mantida como estava no projeto original.
        panorama: './projeto grupo/times square.jpeg',
        autoLoad: true
    });
}

if (typeof gsap !== 'undefined') {
    gsap.fromTo('.titulo', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1 });
}
