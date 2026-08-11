export default function capturar() {
    const secoes = document.querySelectorAll('.conteudo-secao');

    const opcoes = {
        root: null,
        rootMargin: '-30% 0px -30% 0px', 
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const texto = entry.target.querySelector('.texto-secao');
            if (entry.isIntersecting) {
                texto.classList.add('ativo');
            } else {
                texto.classList.remove('ativo');
            }
        });
    }, opcoes);
    secoes.forEach(secao => {
        observer.observe(secao);
    });
}