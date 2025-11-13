// main.js - interatividade básica

// Atualiza ano no rodapé
document.addEventListener('DOMContentLoaded', function(){
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();

  // Configura botão WhatsApp com número padrão (edite o número abaixo)
  const phoneNumber = '5511999999999'; // insira DDI+DDD+numero (ex: 5511999999999)
  const waText = encodeURIComponent('Olá, gostaria de agendar uma consulta.');
  const waLink = `https://wa.me/${phoneNumber}?text=${waText}`;

  const waBtns = [document.getElementById('wa-link'), document.getElementById('whatsappButton')];
  waBtns.forEach(btn => {
    if(btn) btn.setAttribute('href', waLink);
  });

  // Agendar scroll
  const btnAgendar = document.getElementById('btn-agendar');
  if(btnAgendar){
    btnAgendar.addEventListener('click', function(){ document.getElementById('contato').scrollIntoView({behavior:'smooth'}); });
  }

  // formulário
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      handleSubmit(e);
    });
  }
});

function handleSubmit(e){
  const status = document.getElementById('formStatus');
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  if(!name || !phone || !email){
    status.textContent = 'Preencha nome, telefone e e-mail.';
    status.style.color = 'crimson';
    return;
  }

  // Exemplo: aqui você integra com backend, webhook ou Google Forms
  // fetch('https://seu-webhook-aqui', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name,phone,email,service:document.getElementById('service').value, message:document.getElementById('message').value}) })

  status.style.color = 'green';
  status.textContent = 'Mensagem enviada! Em breve entraremos em contato. (Simulação)';
  e.target.reset();
}
