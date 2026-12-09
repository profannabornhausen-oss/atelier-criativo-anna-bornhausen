/* =========================================================
   Atelier Criativo Anna Bornhausen
   Dados do site: WhatsApp e peças do catálogo.
   Para incluir uma peça nova, copie um bloco { ... } e ajuste.
   ========================================================= */
window.ATELIER = {
  config: {
    /* DDI + DDD + número, só dígitos */
    whatsapp: "5547997497486",
    mensagem: "Olá, Anna! Vi o seu site e quero saber mais sobre as peças.",
    abertura: "2027-01-05T09:00:00-03:00"
  },

  categorias: {
    croche: "Crochê",
    bordado: "Bordado",
    madeira: "Pintura em madeira"
  },

  /* destaque: true faz a peça aparecer também na página inicial
     pos: ajuste do enquadramento da foto (horizontal vertical) */
  produtos: [
    { id: "bandeja", cat: "croche", status: "pronta-entrega", destaque: true,
      nome: "Bandeja Mandala em Crochê",
      desc: "Bandeja redonda tecida em crochê bege, com fundo de mandala vazada em madeira e alcinhas de couro. Linda para servir e para decorar.",
      img: "img/bandeja-mandala-croche.jpg",
      alt: "Bandeja redonda de crochê bege com fundo de mandala vazada e alças de couro, ao lado de novelos de fio" },
    { id: "girafa", cat: "croche", status: "pronta-entrega", destaque: true,
      nome: "Girafa Amigurumi Lilás",
      desc: "Girafinha em amigurumi com lacinho e golinha lilás. Um presente fofo para quarto de bebê e para quem ama bichinhos de crochê.",
      img: "img/girafa-amigurumi.jpg",
      alt: "Girafa amigurumi amarela com laço e gola lilás sobre tapetinho de crochê" },
    { id: "urso", cat: "croche", status: "pronta-entrega", destaque: true,
      nome: "Ursinho Natalino Amigurumi",
      desc: "Ursinho em amigurumi com suéter natalino e gorro de Papai Noel. Para decorar a casa ou presentear no fim de ano.",
      img: "img/ursinho-natalino.jpg",
      alt: "Urso amigurumi marrom com suéter branco, verde e vermelho e gorro de Papai Noel" },
    { id: "gnomos", cat: "croche", status: "sob-encomenda",
      nome: "Casal de Gnomos de Natal",
      desc: "Casal de gnomos em crochê, de gorro vermelho, com coração e botõezinhos de madeira. Um charme na decoração de Natal.",
      img: "img/gnomos-de-natal.jpg", pos: "60% 50%",
      alt: "Dois gnomos de Natal em crochê vermelho e verde sobre mesa de madeira, um segurando um coração verde" },
    { id: "quebra-nozes", cat: "croche", status: "sob-encomenda",
      nome: "Mini Quebra-Nozes Amigurumi",
      desc: "Quebra-nozes em amigurumi nos tons coral e verde-sálvia, com bigodinho branco. O clássico de Natal em versão fofinha.",
      img: "img/quebra-nozes-amigurumi.jpg",
      alt: "Quebra-nozes em amigurumi coral e verde com bigode branco, em frente a parede de tijolinhos" },
    { id: "quadro-lavanda", cat: "bordado", status: "sob-encomenda", destaque: true,
      nome: "Quadro Buquê de Lavanda",
      desc: "Buquê de lavanda bordado à mão, com lacinho, em moldura prateada trabalhada. Combina com qualquer cantinho da casa.",
      img: "img/quadro-bordado-lavanda.jpg",
      alt: "Quadro com buquê de lavanda bordado à mão em moldura prateada, ao lado de meadas coloridas" },
    { id: "guirlanda", cat: "madeira", status: "peca-unica", destaque: true,
      nome: "Guirlanda de Porta Feliz Natal",
      desc: "Papai Noel e rena pintados à mão em madeira, com coraçõezinhos de tecido xadrez pendurados. Para receber o Natal logo na porta.",
      img: "img/guirlanda-feliz-natal.jpg", pos: "50% 38%",
      alt: "Guirlanda de madeira pintada à mão com Papai Noel, rena e a frase Feliz Natal, pendurada em porta de madeira" },
    { id: "arvore", cat: "madeira", status: "peca-unica", destaque: true,
      nome: "Mini Árvore de Natal em Madeira",
      desc: "Arvorezinha de madeira pintada de verde, com estrela no topo, laço xadrez e bonequinho de gengibre. Decoração rústica e cheia de afeto.",
      img: "img/arvore-de-natal-madeira.jpg", pos: "50% 40%",
      alt: "Árvore de Natal de madeira pintada de verde com estrela marrom, laço xadrez e bonequinho de gengibre" },
    { id: "enfeite-mesa", cat: "madeira", status: "pronta-entrega",
      nome: "Enfeite de Mesa com Colar de Natal",
      desc: "Colar de contas de madeira coloridas com coração pintado com boneco de neve e plaquinha Feliz Natal. Cada colar vira um enfeite cheio de aconchego.",
      img: "img/enfeite-colar-de-natal.jpg", pos: "50% 45%",
      alt: "Enfeites de mesa com colares de contas de madeira coloridas, coração verde com boneco de neve e plaquinhas escrito Feliz Natal" },
    /* Esta peça usa a mesma foto do enfeite de mesa. Quando tiver uma foto própria,
       troque o img e apague a linha "oculto: true". */
    { id: "colar-porta", cat: "madeira", status: "peca-unica", oculto: true,
      nome: "Colar de Porta Coração de Natal",
      desc: "Colar de porta com contas de madeira coloridas, coração pintado com boneco de neve e plaquinha Feliz Natal.",
      img: "img/enfeite-colar-de-natal.jpg",
      alt: "Colar de porta com contas de madeira, coração verde com boneco de neve e plaquinhas escrito Feliz Natal" }
  ]
};
