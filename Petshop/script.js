function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

function closeMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.remove('active');
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('cadastroForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const telefone = document.getElementById('telefone').value;
    const nomePet = document.getElementById('nomePet').value;
    const tipoPet = document.getElementById('tipoPet').value;
    
    console.log('Cadastro realizado:', { nome, email, telefone, nomePet, tipoPet });
    
    document.getElementById('cadastroSuccess').style.display = 'block';
    this.reset();
    
    setTimeout(() => {
        document.getElementById('cadastroSuccess').style.display = 'none';
    }, 3000);
});

document.getElementById('agendamentoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nomeCliente = document.getElementById('nomeCliente').value;
    const servico = document.getElementById('servico').value;
    const data = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;
    
    console.log('Agendamento realizado:', { nomeCliente, servico, data, horario });
    
    document.getElementById('agendamentoSuccess').style.display = 'block';
    this.reset();
    
    setTimeout(() => {
        document.getElementById('agendamentoSuccess').style.display = 'none';
    }, 3000);
});

const today = new Date().toISOString().split('T')[0];
document.getElementById('data').setAttribute('min', today);