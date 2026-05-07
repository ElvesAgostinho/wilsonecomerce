export const formatKz = (n: number) =>
  `${new Intl.NumberFormat("pt-PT", { maximumFractionDigits: 0 }).format(n)} Kz`;

export const WHATSAPP_NUMBER = "244950612310";
export const whatsappLink = (msg = "Olá! Gostaria de mais informações sobre os serviços da 3ADM.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
