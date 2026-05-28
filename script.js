document.addEventListener("DOMContentLoaded", () => {
    // 1. Loader de entrada (Mantido)
    const loader = document.querySelector(".loader");
    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.style.transition = "opacity 0.8s ease";
            loader.style.opacity = "0";
            setTimeout(() => loader.style.display = "none", 800);
        }, 1200);
    });

    // 2. Confirmação via WhatsApp (Substituindo Formspree)
    const form = document.getElementById("rsvpForm");

    form.onsubmit = (e) => {
        e.preventDefault();
        
        const nome = document.getElementById("nomeLud").value;
        // Pega os checkboxes dos dias marcados
        const diasMarcados = Array.from(document.querySelectorAll(".dia:checked")).map(el => el.value);
        
        // --- COLOQUE SEU NÚMERO AQUI (Apenas números, com 55 e DDD) ---
        const meuNumero = "5584999998888"; 

        if (diasMarcados.length === 0) {
            alert("Por favor, selecione ao menos um dia!");
            return;
        }

        // Monta a mensagem organizada
        const textoPuro = `Oi Lud e Lolo! Confirmando minha presença no seu fim de semana esportivo:
*Nome:* ${nome}
*Participação:* ${diasMarcados.join(" e ")}`;

        // Codifica para URL e abre o WhatsApp
        const mensagemFinal = encodeURIComponent(textoPuro);
window.open(`https://wa.me/5584998972929?text=${mensagemFinal}`, "_blank");
    };

    // 3. Efeito de scroll suave nas seções (Mantido)
    const cards = document.querySelectorAll('.day-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "all 0.6s ease-out";
        observer.observe(card);
    });
});
