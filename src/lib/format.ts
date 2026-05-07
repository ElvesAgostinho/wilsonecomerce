export const formatKz = (n: number) =>
  `${new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 0 }).format(n)} Kz`;

export const WHATSAPP_NUMBER = "244923000000";
export const whatsappLink = (msg = "Olá! Gostaria de mais informações sobre os vossos produtos.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
