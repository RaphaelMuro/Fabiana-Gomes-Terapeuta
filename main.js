{
  const mensagem = "Olá, Fabiana! Gostaria de agendar um atendimento.";
  const linkWhatsapp = `https://wa.me/5537999429919?text=${encodeURIComponent(mensagem)}`;

  for (const link of document.querySelectorAll("a.whatsapp")) {
    link.href = linkWhatsapp;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}
