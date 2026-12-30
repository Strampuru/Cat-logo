/**
 * Páginas de destaque (ligadas ao banner da página principal e ao menu lateral).
 * Para mudar o que aparece em cada página, altere os textos ou a lista `modelos`
 * (ids dos modelos em src/lib/catalogo.ts, pela ordem em que devem aparecer).
 */
export type Destaque = {
  id: string;
  /** Nome curto (menu lateral). */
  nome: string;
  titulo: string;
  tituloItalico: string;
  etiqueta: string;
  introducao: string;
  /** Modelos a mostrar nesta página. Vazio = mostra a mensagem «em preparação». */
  modelos: string[];
  /** Texto quando ainda não há modelos/trabalhos. */
  vazio: string;
  /** Fotos de trabalhos (galeria). Quando existe, a página mostra a galeria em vez dos modelos. */
  /** `video` (opcional): vídeo curto em mp4; `imagem` serve de capa. */
  fotos?: { imagem: string; legenda: string; tipo: string; video?: string }[];
  /** Secções opcionais: quando existem, a página mostra os modelos agrupados com um título por secção. */
  grupos?: { titulo: string; descricao?: string; modelos: string[] }[];
};

export const destaques: Destaque[] = [
  {
    id: "natal",
    nome: "Especial de Natal",
    titulo: "Especial de",
    tituloItalico: "Natal",
    etiqueta: "Presentes personalizados",
    introducao:
      "A nossa coleção de Natal, com ilustrações exclusivas: t-shirts, sweats, sweats para casal, canecas, bases de copos, aventais, bolas de Natal em madeira e o jogo da torre de madeira, para adultos e para crianças. Todas as peças podem levar o seu nome ou logótipo.",
    modelos: ["natal-lisboa", "natal-lima", "natal-melodias", "natal-couple", "natal-vaduz", "natal-motu-nui", "natal-abuja", "natal-otava", "natal-bolas", "natal-velas", "torre-de-madeira"],
    grupos: [
      {
        titulo: "Para vestir",
        descricao: "T-shirts, hoodies e sweats com ilustrações de Natal — também para casais.",
        modelos: ["natal-lisboa", "natal-lima", "natal-melodias", "natal-couple"],
      },
      {
        titulo: "Para a mesa e a cozinha",
        descricao: "Canecas, bases de copos e aventais para a ceia e para oferecer.",
        modelos: ["natal-vaduz", "natal-motu-nui", "natal-abuja", "natal-otava"],
      },
      {
        titulo: "Para decorar",
        descricao: "Bolas de Natal e castiçais em madeira, gravados e recortados a laser.",
        modelos: ["natal-bolas", "natal-velas"],
      },
      {
        titulo: "Para jogar",
        descricao: "Jogo de torre em madeira com desafios: versão de jogo de bebidas para adultos e versão para crianças.",
        modelos: ["torre-de-madeira"],
      },
    ],
    vazio: "Estamos a preparar a seleção de Natal. Volte em breve.",
  },
  {
    id: "novidades",
    nome: "Novidades",
    titulo: "As nossas",
    tituloItalico: "novidades",
    etiqueta: "Acabados de chegar",
    introducao: "Os modelos mais recentes do catálogo Strampuru, prontos a personalizar.",
    modelos: ["atlantida", "torre-de-madeira"],
    vazio: "Ainda não há novidades. Volte em breve.",
  },
  {
    id: "promocoes",
    nome: "Promoções",
    titulo: "",
    tituloItalico: "Promoções",
    etiqueta: "Condições especiais",
    introducao: "Peças selecionadas com condições especiais por tempo limitado.",
    modelos: [],
    vazio: "De momento não há promoções ativas. Fale connosco para conhecer as condições para grandes quantidades.",
  },
  {
    id: "trabalhos",
    nome: "Trabalhos que já fizemos",
    titulo: "Trabalhos que",
    tituloItalico: "já fizemos",
    etiqueta: "Portefólio",
    introducao:
      "Alguns dos projetos que personalizámos para empresas, clubes, escolas e eventos. Inspire-se para o seu.",
    modelos: [],
    vazio: "Estamos a reunir fotografias dos nossos trabalhos. Volte em breve.",
    fotos: [
      { imagem: "./trabalhos/caneca-casal-musica.webp", video: "./trabalhos/caneca-casal-musica.mp4", legenda: "Caneca de casal: a vossa fotografia e a vossa música", tipo: "Canecas" },
      { imagem: "./trabalhos/sweats-natal-casal.webp", legenda: "Sweats de Natal para casal", tipo: "Sweats" },
      { imagem: "./trabalhos/bola-natal-familia.webp", legenda: "Bola de Natal em madeira com o retrato da família", tipo: "Madeira" },
      { imagem: "./trabalhos/mala-kit-sobrevivencia.webp", legenda: "Mala térmica «Kit de sobrevivência para turnos sem fim»", tipo: "Malas" },
      { imagem: "./trabalhos/tshirts-avos-babados.webp", legenda: "T-shirts «Avó babada», «Avô babado» e «Tia babada»", tipo: "T-shirts" },
      { imagem: "./trabalhos/caneca-ilustracao-banda.webp", video: "./trabalhos/caneca-ilustracao-banda.mp4", legenda: "Caneca com ilustração a toda a volta", tipo: "Canecas" },
      { imagem: "./trabalhos/bolas-natal-nomes.webp", legenda: "Bolas de Natal em madeira com nomes e desenhos", tipo: "Madeira" },
      { imagem: "./trabalhos/sweats-criancas-emocoes.webp", legenda: "Sweats de criança «It's okay to feel all the feels»", tipo: "Sweats" },
      { imagem: "./trabalhos/torre-madeira-desafios.webp", legenda: "Torre de madeira com desafios para crianças", tipo: "Madeira" },
      { imagem: "./trabalhos/hoodie-cool-christmas.webp", legenda: "Hoodie de criança «Cool Christmas»", tipo: "Sweats" },
      { imagem: "./trabalhos/canecas-natal-nomes.webp", legenda: "Canecas de Natal com nomes", tipo: "Canecas" },
      { imagem: "./trabalhos/sweat-natal.webp", legenda: "Sweat com capuz de Natal", tipo: "Sweats" },
      { imagem: "./trabalhos/mala-vk-clinic.webp", legenda: "Mala acolchoada com logótipo — VK Clinic", tipo: "Malas" },
      { imagem: "./trabalhos/body-bebe-madrinha.webp", legenda: "Body de bebé com convite à madrinha", tipo: "Bebé" },
      { imagem: "./trabalhos/tshirt-xarope.webp", legenda: "T-shirt com estampagem divertida", tipo: "T-shirts" },
      { imagem: "./trabalhos/canecas-merry-christmas.webp", legenda: "Canecas «Merry Christmas»", tipo: "Canecas" },
      { imagem: "./trabalhos/tshirts-team-bride.webp", legenda: "T-shirts «Team Bride» para despedida de solteira", tipo: "T-shirts" },
      { imagem: "./trabalhos/sweats-familia-ilustracao.webp", legenda: "Sweats de família com ilustração personalizada", tipo: "Sweats" },
      { imagem: "./trabalhos/tshirt-hot-girlfriend.webp", legenda: "T-shirt com frase nas costas", tipo: "T-shirts" },
      { imagem: "./trabalhos/tshirts-grupo-concerto.webp", legenda: "T-shirts de grupo para concerto", tipo: "T-shirts" },
      { imagem: "./trabalhos/sweat-bear-crianca.webp", legenda: "Sweat de criança com ilustração", tipo: "Sweats" },
      { imagem: "./trabalhos/sweat-colecao-couple.webp", legenda: "Coleção Couple", tipo: "Sweats" },
    ],
  },
];

export function getDestaque(id: string) {
  return destaques.find((d) => d.id === id);
}

/** true se o modelo estiver na página «Novidades» (mostra o selo «Novidade» no cartão). */
export function eNovidade(id: string) {
  return getDestaque("novidades")?.modelos.includes(id) ?? false;
}
