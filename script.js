// Número que recebe as mensagens: só dígitos, com 55 (Brasil) e o DDD.
// Formato: "55" + DDD + número. Enquanto estiver vazio, o WhatsApp abre
// com o texto pronto, mas pede para a pessoa escolher um contato.
const WHATSAPP = "";

document.querySelectorAll("a[data-msg]").forEach((link) => {
  link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(link.dataset.msg)}`;
});
