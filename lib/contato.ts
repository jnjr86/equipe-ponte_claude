// Informações de contato (editáveis no painel em "Configurações › Informações de contato").
// Importado também por componentes do navegador, por isso lê o JSON por import, sem fs.
import data from "@/content/configuracoes/contato.json";

/** Codifica o endereço do mesmo jeito que o Google Maps usa nos links (espaços viram "+"). */
const encodeMaps = (s: string) => encodeURIComponent(s).replace(/%20/g, "+").replace(/%2C/g, ",");

export const contact = {
  email: data.email,
  street: data.endereco,
  cep: data.cep,
  near: data.como_chegar,
  footerAddress: data.endereco_rodape,
  phones: data.telefones.map((t) => ({
    label: t.numero,
    whatsapp: `https://wa.me/55${t.numero.replace(/\D/g, "")}`,
  })),
  facebook: data.facebook,
  instagram: data.instagram,
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeMaps(data.endereco_mapa)}`,
  mapsEmbed: `https://www.google.com/maps?q=${encodeMaps(data.endereco_mapa)}&output=embed`,
};
