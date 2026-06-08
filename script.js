function mostrarPasso(passo) {
    const passos = document.querySelectorAll('.passo');

    passos.forEach(p => {
        p.style.display = 'none';
    });

    document.getElementById(`passo-${passo}`).style.display = 'block';
}

function reiniciar() {
    mostrarPasso(1);
}