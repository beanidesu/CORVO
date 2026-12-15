/* ------------------------------------------------------------------
   corvo · dados do site
   Tudo o que muda (projetos, textos, contactos) está neste ficheiro.

   IMAGENS: coloca os ficheiros em  assets/projetos/<id-do-projeto>/
     capa.jpg   -> imagem de capa (cartões e topo da página do projeto)
     01.jpg, 02.jpg, ... -> galeria, pela ordem dos "slots" de cada projeto
   Enquanto um ficheiro não existir, o site mostra um espaço reservado.
   Para usar .png ou .webp, muda "extensaoImagens" aqui em baixo.

   SLOTS: "tamanho:proporção"
     full  = largura toda   half = metade   third = um terço
     16/9, 4/5, 1/1, 3/4 ... = proporção do espaço
   ------------------------------------------------------------------ */
window.CORVO = {
  site: {
    nome: "corvo",
    descricao: "design, multimédia e game design. histórias contadas pelo ambiente.",
    autor: "Beatriz Almeida",
    cidade: "Lisboa",
    email: "ba.beatrizalmeida@outlook.com",
    /* redes: enquanto o url for "#", a rede fica escondida do site. troca pelo link real para aparecer. */
    redes: [
      { nome: "instagram", url: "https://www.instagram.com/corvostudiospt/" },
      { nome: "linkedin", url: "https://www.linkedin.com/in/beatriz-almeida-b3a7a2350" },
      { nome: "behance", url: "https://www.behance.net/beatrizalmeida37" }
    ],
    extensaoImagens: "jpg",
    versao: "6",
    ano: 2026
  },

  clientes: ["Rosa & Teixeira", "Nacional", "Adidas", "AEG", "Utopia Colômbia"],

  areas: [
    { id: "game-design", nome: "game design", texto: "mundos, regras e personagens. conceitos de videojogo e jogos de cartas." },
    { id: "multimedia", nome: "multimédia e animação", texto: "vídeo, cinema e movimento. campanhas, curtas e introduções." },
    { id: "design-grafico", nome: "design gráfico", texto: "campanhas e papel. press kits, cartazes e material de evento." },
    { id: "branding", nome: "branding", texto: "marcas e sistemas de identidade, da estratégia ao manual de normas." },
    { id: "design-editorial", nome: "design editorial", texto: "revistas e zines. a página como espaço onde a história se conta." },
    { id: "digital", nome: "web e digital", texto: "ecrãs e redes sociais. landing pages e peças digitais para eventos." },
    { id: "fotografia", nome: "fotografia", texto: "o olhar documental." }
  ],

  projetos: [
    /* ---------- game design ---------- */
    {
      id: "a-faisca", area: "game-design", titulo: "A Faísca", tipo: "web app narrativa",
      origem: "académico · IADE", ano: "2026", evento: "MAAT, Lisboa",
      papel: "pesquisa, personagens, merch e testes de usabilidade",
      resumo: "web app que transforma a visita ao MAAT num jogo de investigação: há um ladrão no museu e é preciso olhar para as obras para o apanhar.",
      texto: [
        "todos olham para o edifício e poucos olham para as obras. foi o que a pesquisa mostrou, entre um questionário com 51 respostas, sete entrevistas no MAAT e treze críticas públicas ao museu: 90% querem uma visita mais imersiva, mas ninguém quer tecnologia imposta. por isso a experiência é opcional, abre pelo QR do bilhete e funciona no browser, sem instalar nada.",
        "aponta, descobre, acusa. a câmara em AR encontra uma pista escondida na obra, cada pista traz um desafio, e a escolha do culpado só abre depois das seis. no fim, um QR dá desconto no stand da loja e o bilhete inclui uma blind box com uma figura surpresa.",
        "a guia, A Faísca, e os três suspeitos são a mesma personagem em pixel art, um por cada palavra do nome do museu: o Turista é a arte, o Zelador a arquitetura e o Monitor a tecnologia. o museu passa a ser personagem da própria história.",
        "o sistema visual vem da arcade dos anos 90 e das máquinas de vending: pixel art, preto, néon, menta e magenta. o retro está na forma; o contraste e os tamanhos de toque são atuais. o protótipo interativo no Figma tem 172 ecrãs e 1207 interações, entre web app, stand e loja. no teste sem moderador no Maze, 45 de 46 tentativas de tarefa terminaram com sucesso; o mapa e a galeria são o que falta afinar."
      ],
      partes: ["pesquisa e entrevistas no MAAT", "esboço das máquinas de vending e moodboard", "personagens em pixel art e merch", "testes de usabilidade, avaliação heurística e teste no Maze"],
      tags: ["web app", "game design", "pixel art", "UX"], capa: "1/1",
      continua: true, destaque: 3,
      slots: ["full:1800/720", "full:1800/719", "full:1800/720", "full:1800/720", "full:1800/720", "full:1800/719", "full:1800/720", "full:1800/720", "full:1800/719", "full:1800/720", "full:1800/720", "full:1800/720", "full:1800/719", "full:1800/720"]
    },
    {
      id: "gods-elements", area: "game-design", titulo: "Gods & Elements", tipo: "jogo de cartas",
      resumo: "jogo de cartas com mais elementos.",
      texto: [
        "16 deuses da mitologia celta, cada um com a sua runa e os seus elementos: água, fogo, ar, terra, luz e sombra.",
        "em cada ronda, dois jogadores põem uma carta em confronto e comparam os elementos para ver quem ganha a runa do adversário. há três modos de jogo: classic, infinity e fate."
      ],
      tags: ["jogo de cartas", "game design"], capa: "1/1",
      slots: ["half:10/7", "half:10/7", "half:10/7", "half:10/7", "third:5/7", "third:5/7", "third:5/7", "full:2.7/1", "third:5/7", "third:5/7", "third:5/7"]
    },
    {
      id: "rigatoni-rumble", area: "game-design", titulo: "Rigatoni Rumble", tipo: "jogo de cartas cómico",
      resumo: "jogo de cartas cómico sobre o meme do Marcus the Worm.",
      texto: [
        "cada jogador escolhe um Leader Marcus com 20 HP, baralha o seu deck e começa com 4 cartas. ganha quem deixar o Leader do adversário sem HP, ou sem cartas para jogar.",
        "há quatro tipos de cartas. Leader é o Marcus. Form anexa-se ao Leader para aumentar o dano ou a velocidade. Terrain altera os atributos das cartas jogadas. Power Cards são Wiggle, Magic ou Chomp, com dano de 1 a 6 e uma velocidade.",
        "em cada turno pode anexar-se uma Form, jogar-se um Terrain e jogar-se uma Power Card. na batalha, Wiggle vence Magic, Magic vence Chomp e Chomp vence Wiggle. se forem do mesmo tipo, ganha a mais rápida. quem perde sofre o dano da ronda mais os bónus do adversário, e a carta jogada é descartada."
      ],
      tags: ["jogo de cartas", "humor", "meme"], capa: "1/1",
      slots: ["full:7/5", "third:5/7", "third:5/7", "third:5/7", "third:5/7", "third:5/7", "third:5/7", "full:2.4/1", "full:2.4/1"]
    },
    {
      id: "unspoken", area: "game-design", titulo: "Unspoken", tipo: "conceito de videojogo",
      resumo: "conceito de videojogo, com um teste de pequena animação e modelação 3D básica para essa animação.",
      texto: [
        "jogo de terror psicológico sobre auto-descoberta, com o título provisório «Fragmentos do Ser». o jogador acorda numa casa estranha, sem memória, e reconstrói a sua identidade através de fragmentos de imagens.",
        "uma entidade vagueia pelos corredores e um cão aparece para o guiar. no fim, o monstro revela-se uma versão reprimida do próprio jogador."
      ],
      tags: ["conceito", "animação", "3D"], capa: "2/1", destaque: 4,
      partes: ["conceito do videojogo", "teste de animação", "modelação 3D básica"],
      slots: ["half:7/5", "half:7/5", "third:7/5", "third:7/5", "third:7/5", "half:2/1", "half:2/1", "third:2/1", "third:2/1", "third:2/1"]
    },

    /* ---------- multimédia e animação ---------- */
    {
      id: "rosa-teixeira-video", area: "multimedia", titulo: "Rosa & Teixeira", tipo: "vídeo promocional",
      origem: "cliente", cliente: "Rosa & Teixeira", papel: "edição de vídeo",
      resumo: "edição de vídeo da campanha, adaptada para publicidade curta.",
      videos: [
        { url: "https://vimeo.com/1253838572", titulo: "versão horizontal", ratio: "16/9" },
        { url: "https://vimeo.com/1253838595", titulo: "versão vertical", ratio: "5/7" }
      ],
      tags: ["vídeo", "publicidade"], capa: "16/9", destaque: 5,
      slots: ["half:16/9", "half:16/9", "third:16/9", "third:16/9", "third:16/9"]
    },
    {
      id: "aeg-woolmark", area: "multimedia", titulo: "AEG", tipo: "campanha Woolmark",
      origem: "cliente", cliente: "AEG", papel: "edição de vídeo",
      resumo: "edição de vídeos da campanha Woolmark.",
      texto: [
        "três filmes de 20 segundos para stories, em tom de comédia: uma sessão de terapia onde a lã estragada se resolve com uma máquina AEG certificada Woolmark. o primeiro tem também versão horizontal."
      ],
      videos: [
        { url: "https://vimeo.com/1253838020", titulo: "filme 1, versão horizontal", ratio: "16/9" },
        { url: "https://vimeo.com/1253838066", titulo: "filme 1, versão vertical", ratio: "9/16" },
        { url: "https://vimeo.com/1253838093", titulo: "filme 2, versão vertical", ratio: "9/16" },
        { url: "https://vimeo.com/1253838113", titulo: "filme 3, versão vertical", ratio: "9/16" }
      ],
      tags: ["vídeo", "campanha"], capa: "16/9", destaque: 1,
      slots: ["half:16/9", "half:16/9", "third:16/9", "third:16/9", "third:16/9"]
    },
    {
      id: "ex-libris", area: "multimedia", titulo: "Ex Libris", tipo: "curta-metragem",
      resumo: "curta-metragem de cinema.",
      tags: ["cinema", "curta-metragem"], capa: "16/9",
      slots: ["full:16/9", "half:16/9", "half:16/9", "third:16/9", "third:16/9", "third:16/9", "half:16/9", "half:16/9"]
    },
    {
      id: "silent-hill-f", area: "multimedia", titulo: "Silent Hill f", tipo: "introdução de série",
      origem: "académico fictício",
      resumo: "e se Silent Hill f fosse uma série? trabalho académico fictício de design de multimédia: a introdução.",
      texto: [
        "genérico de abertura em animação 3D, feito no Blender. a câmara atravessa um santuário japonês, da floresta e do templo aos corredores, até ao torii no topo da montanha.",
        "os créditos do elenco entram a vermelho sobre as imagens e o genérico fecha no título."
      ],
      tags: ["motion", "fictício", "multimédia"], capa: "16/9",
      slots: ["full:16/9", "half:16/9", "half:16/9", "third:16/9", "third:16/9", "third:16/9", "half:16/9", "half:16/9"]
    },

    /* ---------- design gráfico ---------- */
    {
      id: "pml", area: "design-grafico", titulo: "Encontros com Autores", tipo: "cartaz e divulgação de temporada",
      capaUrl: "assets/projetos/pml/capa-cartaz.jpg",
      origem: "cliente", cliente: "Plano Municipal de Leitura de Matosinhos", papel: "design gráfico",
      ano: "2026–2027", evento: "Biblioteca Municipal Florbela Espanca",
      resumo: "cartaz da temporada e peças de divulgação de cada sessão, com uma mancha de cor por autor.",
      texto: [
        "ciclo «Encontros com Autores» da Biblioteca Municipal Florbela Espanca, no âmbito do Plano Municipal de Leitura de Matosinhos, com sessões de setembro a junho na temporada 2026-2027.",
        "o sistema gráfico dá a cada autor uma mancha de cor orgânica e um retrato recortado. o cartaz da temporada reúne os oito autores e o mesmo princípio serve as peças de cada sessão.",
        "cada sessão tem post e story para as redes sociais. a sessão com Marta Pais Oliveira, a 22 de setembro, foi aplicada a vários formatos, do cartaz aos banners. a sessão com António Mota, a 17 de novembro, foi ainda aplicada ao evento de Facebook, ao Site da Cultura, ao catálogo da biblioteca e ao ecrã do quiosque."
      ],
      partes: ["cartaz da temporada", "posts e stories para as redes sociais", "aplicações a evento, catálogo, site e quiosque"],
      tags: ["cartaz", "redes sociais", "identidade"], capa: "1/1",
      slots: [
        "half:1300/1839", "half:1300/1839",
        "third:4/5", "third:4/5", "third:4/5",
        "third:4/5", "third:4/5", "third:4/5",
        "half:4/5", "half:4/5",
        "third:9/16", "third:9/16", "third:9/16",
        "full:1800/942"
      ]
    },
    {
      id: "nacional-massa-mae", area: "design-grafico", titulo: "Nacional Massa Mãe", tipo: "kit e monofolhas",
      origem: "cliente", cliente: "Nacional", papel: "design gráfico",
      resumo: "kit «Pão Massa Mãe, feito por ti» para a nova linha de farinhas Nacional.",
      texto: [
        "kit «Pão Massa Mãe, feito por ti» para a nova linha de farinhas Nacional, com caixa, autocolante da tampa e monofolhas com a receita de pão de sementes, para fazer em casa."
      ],
      partes: ["caixa e autocolante da tampa", "monofolhas com a receita"],
      tags: ["press kit", "monofolha", "campanha"], capa: "7/5",
      slots: ["half:4/3", "half:4/3", "half:5/7", "half:5/7"]
    },
    {
      id: "nacional-pascoa", area: "design-grafico", titulo: "Nacional Páscoa", tipo: "campanha de Páscoa",
      capaUrl: "assets/projetos/nacional-pascoa/capa-anuncio.jpg",
      origem: "cliente", cliente: "Nacional", papel: "design gráfico",
      resumo: "anúncio e caixa de oferta para a campanha de Páscoa das farinhas Nacional.",
      texto: [
        "anúncio com o coelho e o ovo de Páscoa a abraçar um pacote de farinha Nacional Usos Culinários, com a mensagem «a Páscoa já passou… mas com as farinhas Nacional, o carinho chega sempre a tempo».",
        "caixa de oferta com farinha Nacional, folar e ovos de Páscoa, acompanhada de um postal com o anúncio."
      ],
      partes: ["anúncio", "caixa de oferta"],
      tags: ["campanha", "press kit", "Páscoa"], capa: "4/3", destaque: 6,
      slots: ["half:926/1317", "half:3/4"]
    },
    {
      id: "nacional-marinheiras", area: "design-grafico", titulo: "Nacional Marinheiras", tipo: "monofolha de verão",
      origem: "cliente", cliente: "Nacional", papel: "design gráfico",
      resumo: "monofolha «Marinheiras à vista.» para o verão, com a gama de Marinheiras Nacional.",
      texto: [
        "monofolha «Marinheiras à vista.», com a gama de Marinheiras Nacional e a novidade Chia Sem Sal 200g."
      ],
      partes: ["monofolha «Marinheiras à vista.»", "gama e novidade Chia Sem Sal"],
      tags: ["monofolha", "campanha"], capa: "1/1",
      slots: ["half:7/10", "half:7/10"]
    },
    {
      id: "adidas-press-kit", area: "design-grafico", titulo: "Adidas", tipo: "monofolha de press kit",
      origem: "cliente", cliente: "Adidas", papel: "design gráfico",
      resumo: "monofolha de press kit para o lançamento da nova coleção.",
      texto: [
        "press kit em A5 com o mote «this is not a briefing, é um presente». a mensagem é a originalidade de quem veste: unapologetically original."
      ],
      tags: ["press kit", "monofolha"], capa: "5/7", destaque: 2,
      slots: ["half:5/7", "half:5/7"]
    },
    {
      id: "aeg-kitchen-design-contest", area: "design-grafico", titulo: "AEG", tipo: "Kitchen Design Contest",
      origem: "cliente", cliente: "AEG", papel: "design gráfico",
      resumo: "material gráfico para o evento Kitchen Design Contest.",
      texto: [
        "material para a III edição do concurso, em 2026: convite, envelopes, cartões de apresentação e peças para o vencedor."
      ],
      tags: ["evento", "material gráfico"], capa: "1/1",
      slots: ["half:4/3", "half:4/3", "third:5/7", "third:5/7", "third:5/7", "third:5/7", "third:5/7", "third:5/7"]
    },
    {
      id: "mulheres-de-abril", area: "design-grafico", titulo: "Mulheres de Abril", tipo: "concurso de escultura",
      origem: "concurso",
      resumo: "candidatura ao concurso de escultura, com poster e panfleto desdobrável.",
      texto: [
        "concurso de escultura da ARTISET, Associação de Artistas Plásticos de Setúbal, na Casa da Cultura de Setúbal, com exposição de 1 a 30 de abril de 2025 e entrega de prémios a 25 de abril.",
        "o poster convida à inscrição. a brochura apresenta Celeste Caeiro, Maria Teresa Horta, Maria Lamas e Maria de Lourdes Pintasilgo."
      ],
      partes: ["poster", "panfleto desdobrável"],
      tags: ["poster", "panfleto"], capa: "1/1",
      slots: ["full:16/9", "full:2/1"]
    },
    {
      id: "cartaz-a-musa", area: "design-grafico", titulo: "MUSA", tipo: "cartaz académico",
      origem: "académico",
      resumo: "cartaz académico para a MUSA, com os esboços e o estudo das personagens.",
      texto: [
        "do caderno ao desenho final: apontamentos e esboços em papel, o estudo das personagens a preto e branco e o cartaz, em vermelho."
      ],
      partes: ["cartaz", "esboços", "personagens"],
      tags: ["cartaz", "académico", "ilustração"], capa: "5/7",
      slots: ["half:5/7", "half:5/7", "full:16/9", "third:9/16", "third:9/16", "third:9/16", "half:1/1", "half:1/1"]
    },
    {
      id: "voucher-rosa-teixeira", area: "design-grafico", titulo: "Rosa & Teixeira", tipo: "voucher de oferta",
      origem: "cliente", cliente: "Rosa & Teixeira", papel: "design gráfico",
      resumo: "design de um voucher de oferta.",
      texto: [
        "gift voucher de 200€ para a Rosa & Teixeira, com a frase «da excelência no golfe à excelência no estilo». várias versões do voucher e uma caixa de oferta."
      ],
      tags: ["voucher", "impressão"], capa: "4/3",
      slots: ["full:16/9", "half:3/4", "half:3/4", "half:9/4", "half:9/4", "half:9/4", "half:9/4", "half:9/4", "half:9/4"]
    },

    /* ---------- branding ---------- */
    {
      id: "arena-360", area: "branding", titulo: "Arena 360", tipo: "identidade visual de evento",
      origem: "académico · IADE", ano: "2026",
      resumo: "identidade visual para um evento universitário sobre jornalismo, desporto e sociedade.",
      texto: [
        "a Arena 360 reúne estudantes, especialistas e público para discutir o desporto como fenómeno social, cultural e mediático. o nome junta o espaço onde o desporto acontece, a arena, à visão completa do 360: um olhar crítico e multidisciplinar sobre o desporto para além do jogo.",
        "o projeto vai da estratégia de marca ao manual de normas: propósito, missão, valores e persona, logótipo, cores a preto, amarelo e branco, tipografia com Acumin e Satoshi, iconografia, padrões e aplicações em material de evento e merchandise.",
        "a estratégia de marca foi desenvolvida em grupo, com Marco Zou e Rafael Santos."
      ],
      partes: ["estratégia de marca", "logótipo", "manual de normas", "aplicações e merchandise", "vídeos de divulgação"],
      videos: [
        { url: "https://vimeo.com/1253838375", titulo: "save the date", ratio: "9/16" },
        { url: "https://vimeo.com/1253838392", titulo: "loja", ratio: "9/16" }
      ],
      tags: ["branding", "identidade visual", "evento"], capa: "16/9",
      slots: ["half:16/9", "half:16/9", "half:16/9", "half:16/9", "full:16/9", "half:16/9", "half:16/9", "half:16/9", "half:16/9", "half:16/9", "half:16/9", "half:16/9", "half:16/9", "full:16/9", "full:16/9"]
    },

    /* ---------- design editorial ---------- */
    {
      id: "sync-revista", area: "design-editorial", titulo: "SYNC", tipo: "revista",
      origem: "académico · IADE", ano: "2026", papel: "design editorial",
      resumo: "revista de desporto e cultura para a Geração Z, entre o físico e o digital.",
      texto: [
        "a SYNC é uma revista para jovens adultos da Geração Z, dividida em duas secções: Fit Well, sobre corpo, movimento e wellness, e Off Meta, sobre gaming, eSports e cultura tecnológica. o título é a metáfora da ligação entre os dois mundos.",
        "o projeto gráfico representa essa dualidade: tipografia contemporânea de forte presença editorial, grelha modular flexível, títulos de grande escala, fotografia expressiva e um ritmo que alterna páginas densas de texto com momentos de pausa.",
        "revista de 48 páginas, paginada com Early Sans, Satoshi e Ethnocentric."
      ],
      partes: ["conceito editorial", "projeto gráfico", "paginação", "mockups"],
      tags: ["revista", "editorial", "paginação"], capa: "7/10",
      slots: ["half:16/9", "half:16/9", "half:16/9", "half:16/9", "full:16/9", "third:16/9", "third:16/9", "third:16/9", "half:1.372/1", "half:1.372/1", "half:1.372/1", "half:1.372/1", "half:1.372/1", "half:1.372/1", "half:1.372/1", "half:1.372/1", "half:1.372/1", "half:1.372/1"]
    },
    {
      id: "zine-comica", area: "design-editorial", titulo: "Tenho medo de morrer, mas viver assusta-me", tipo: "zine",
      resumo: "zine cómica sobre situações bizarras da vida.",
      texto: [
        "zine autoral de 140 x 120 mm sobre existir, a monotonia e a efemeridade, em pequenos painéis ilustrados.",
        "ilustração digital, impressão a laser monocromática, encadernação japonesa e contracapa de aço."
      ],
      tags: ["zine", "humor", "editorial"], capa: "7/6",
      slots: ["half:7/6", "half:7/6", "third:7/6", "third:7/6", "third:7/6", "third:7/6", "third:7/6", "third:7/6", "half:7/6", "half:7/6"]
    },

    /* ---------- web e digital ---------- */
    {
      id: "stardew-valley", area: "digital", titulo: "Stardew Valley", tipo: "landing page fictícia",
      origem: "fictício",
      resumo: "landing page única, fictícia, para o jogo Stardew Valley.",
      texto: [
        "projeto de UX para um jogo indie de simulação agrícola: do problema à pesquisa de utilizador, com persona e percurso. a página explica o jogo, as funcionalidades e onde comprar."
      ],
      tags: ["web", "landing page", "fictício"], capa: "16/10",
      slots: ["full:16/9", "full:2.7/1", "half:3/2", "half:3/2", "full:4.15/1", "full:2.49/1"]
    },
    {
      id: "utopia-braga", area: "digital", titulo: "Utopia Braga", tipo: "material de evento",
      capaUrl: "assets/projetos/utopia-braga/capa-braga.jpg",
      origem: "cliente", ano: "2026",
      evento: "Utopia Festival Literário, Braga",
      resumo: "posts, stories e painéis de palco para as sessões do festival, de 13 a 22 de novembro.",
      texto: [
        "materiais de comunicação do Utopia Festival Literário, em Braga, de 13 a 22 de novembro: uma peça por sessão, com data, local, convidados e moderação.",
        "cada sessão tem post e story para as redes sociais e painel para o fundo de palco, com a grelha de retratos dos convidados sobre o fundo cinza e os padrões de pontos azuis do festival. a sessão de 22 de novembro tem ainda uma versão vertical para televisão, e há uma série de peças urgentes."
      ],
      partes: ["posts", "stories", "fundos de palco", "versão para televisão"],
      tags: ["evento", "redes sociais", "palco"], capa: "8/5",
      slots: [
        "full:16/9",
        "third:4/5", "third:4/5", "third:4/5",
        "third:9/16", "third:9/16", "third:9/16",
        "full:16/9",
        "half:4/5", "half:4/5"
      ]
    },
    {
      id: "utopia-colombia", area: "digital", titulo: "Utopia Colômbia", tipo: "material de evento",
      origem: "cliente", ano: "2026",
      evento: "Fiesta del Libro y la Cultura de Medellín",
      resumo: "materiais para o evento: e-cards, stories para as redes sociais e fundos de palco.",
      texto: [
        "materiais para a participação da Utopia Colômbia na Fiesta del Libro y la Cultura de Medellín: painéis, e-cards de convidados, programas de sábado e domingo, e stories."
      ],
      partes: ["e-cards", "stories para as redes sociais", "fundos de palco"],
      tags: ["evento", "redes sociais", "palco"], capa: "4/5",
      slots: ["full:16/9", "third:9/16", "third:9/16", "third:9/16", "half:4/5", "half:4/5", "third:4/5", "third:4/5", "third:4/5", "full:16/9"]
    },

    /* ---------- fotografia ---------- */
    {
      id: "portugal-rural", area: "fotografia", titulo: "Viemos da Terra", tipo: "série fotodocumental",
      resumo: "uma série fotodocumental de um Portugal esquecido.",
      texto: [
        "o conceito desta série fotográfica é capturar de forma documental uma parte do nosso país que muitos de nós não têm noção que ainda existe. um país que ainda vive da terra, da agricultura, da mão de obra dos seus habitantes.",
        "viajei até uma pequena terra em Leiria no concelho de Pombal chamada Abiul, mais concretamente Fontainhas, onde as pessoas ainda comem o que cultivam, onde os animais não são apenas domésticos, onde se há algo que tem de ser arranjado se chama um vizinho para arranjar, onde se falta alguma coisa há sempre alguém disponível para ajudar, onde os vizinhos são família, onde ainda se valorizam canalizadores, eletricistas, carpinteiros, onde a comida tem outro sabor e o ar uma leveza diferente mas onde a vida é dura e o esforço palpável.",
        "decidi documentar isto, mostrar que tudo isto existe, que não é algo do passado. é algo que merece ser lembrado e percebido. algo que deve ser valorizado."
      ],
      tags: ["fotografia", "documental"], capa: "3/2",
      slots: ["half:4/3", "half:4/3", "third:3/4", "third:3/4", "third:3/4", "half:4/3", "half:4/3"]
    },
    {
      id: "exposure-study", area: "fotografia", titulo: "Exposure Study", tipo: "estudo de exposição",
      origem: "estudo",
      resumo: "o mesmo motivo fotografado com várias exposições, da luz a mais à quase escuridão.",
      texto: [
        "estudo de exposição em três pranchas: um carro, árvores e um objeto sobre uma mesa, cada um fotografado em exposições diferentes, da sobre-exposição ao subexposto."
      ],
      tags: ["fotografia", "estudo", "exposição"], capa: "1/1",
      capaUrl: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/2c43cb250770003.6a27182bd87ef.jpg",
      imagens: ["https://mir-s3-cdn-cf.behance.net/project_modules/1400/466c8b250770003.6a27182bd803c.jpg", "https://mir-s3-cdn-cf.behance.net/project_modules/1400/2c43cb250770003.6a27182bd87ef.jpg", "https://mir-s3-cdn-cf.behance.net/project_modules/1400/d4ed53250770003.6a27182bd842d.jpg"],
      slots: ["full:1.414/1", "full:1.414/1", "full:1.414/1"]
    },
    {
      id: "depth-of-field", area: "fotografia", titulo: "Depth of Field", tipo: "estudo de profundidade de campo",
      origem: "estudo",
      resumo: "o mesmo ramo fotografado com diferentes pontos de focagem e profundidades de campo.",
      texto: [
        "quatro fotografias do mesmo ramo, em que o ponto de focagem e a profundidade de campo mudam o que fica nítido e o que se desfaz em desfoque."
      ],
      tags: ["fotografia", "estudo", "profundidade de campo"], capa: "1/1",
      capaUrl: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/d340aa250769699.6a27170863b2c.jpg",
      imagens: ["https://mir-s3-cdn-cf.behance.net/project_modules/1400/d340aa250769699.6a27170863b2c.jpg"],
      slots: ["full:1.414/1"]
    }
  ]
};
