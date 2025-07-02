document.addEventListener('DOMContentLoaded', function() {
    // Efeito de carregamento suave
    document.body.style.opacity = '0';
    setTimeout(function() {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);

    // Efeitos nos cards da página inicial
    const linkCards = document.querySelectorAll('.link-card');
    if (linkCards.length > 0) {
        linkCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
                this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.2)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            });
        });
    }

    // Validação do formulário de contato
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            if(name && email && message) {
                alert(`Obrigada, ${name}! Sua mensagem foi enviada com sucesso. Entrarei em contato em breve.`);
                this.reset();
            } else {
                alert('Por favor, preencha todos os campos do formulário.');
            }
        });
    }
});