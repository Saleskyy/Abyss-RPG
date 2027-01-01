/* Truques oficiais fornecidos por Salesky — 29/12/2026. A observação administrativa não é descrição do jogador. */
const ABYSS_TRICK_CATALOG = Object.freeze([
  {
    "id": "trick-mao-espectral",
    "name": "Mão Espectral",
    "section": "tricks",
    "description": "Você manifesta uma mão constituída de energia mágica, capaz de alcançar, transportar e manipular pequenos objetos à distância.\n\nA mão pode executar movimentos simples, como abrir recipientes, recolher objetos e acionar mecanismos, mas não possui força suficiente para realizar atividades fisicamente exigentes, como lutar ou agarrar alguém.\n\nA mão pode puxar objetos de até **Peso 2**.",
    "descriptionHtml": "<p>Você manifesta uma mão constituída de energia mágica, capaz de alcançar, transportar e manipular pequenos objetos à distância.</p><p>A mão pode executar movimentos simples, como abrir recipientes, recolher objetos e acionar mecanismos, mas não possui força suficiente para realizar atividades fisicamente exigentes, como lutar ou agarrar alguém.</p><p>A mão pode puxar objetos de até <strong>Peso 2</strong>.</p>"
  },
  {
    "id": "trick-ilusao-menor",
    "name": "Ilusão Menor",
    "section": "tricks",
    "description": "Você manifesta uma pequena ilusão visual ou sonora em um local próximo.\n\nA manifestação pode representar objetos, formas, ruídos ou vozes, mas não possui matéria física e desaparece quando seu efeito é encerrado.",
    "descriptionHtml": "<p>Você manifesta uma pequena ilusão visual ou sonora em um local próximo.</p><p>A manifestação pode representar objetos, formas, ruídos ou vozes, mas não possui matéria física e desaparece quando seu efeito é encerrado.</p>"
  },
  {
    "id": "trick-remendar",
    "name": "Remendar",
    "section": "tricks",
    "description": "Você restaura pequenas avarias em objetos, desde que os componentes necessários para o reparo estejam presentes.\n\nEste Truque não recupera propriedades mágicas perdidas nem permite restaurar equipamentos completamente destruídos.",
    "descriptionHtml": "<p>Você restaura pequenas avarias em objetos, desde que os componentes necessários para o reparo estejam presentes.</p><p>Este Truque não recupera propriedades mágicas perdidas nem permite restaurar equipamentos completamente destruídos.</p>"
  },
  {
    "id": "trick-sussurro-distante",
    "name": "Sussurro Distante",
    "section": "tricks",
    "description": "Você transmite uma breve mensagem diretamente aos ouvidos de um Ser distante que possa enxergar.\n\nA mensagem reproduz sua própria voz e pode ser ouvida apenas pelo destinatário, sem que você precise falar em voz alta.",
    "descriptionHtml": "<p>Você transmite uma breve mensagem diretamente aos ouvidos de um Ser distante que possa enxergar.</p><p>A mensagem reproduz sua própria voz e pode ser ouvida apenas pelo destinatário, sem que você precise falar em voz alta.</p>"
  },
  {
    "id": "trick-luz-arcana",
    "name": "Luz Arcana",
    "section": "tricks",
    "description": "Você manifesta uma pequena fonte de luz mágica, podendo fazê-la flutuar ou vinculá-la a um objeto.\n\nEssa manifestação permite iluminar ambientes escuros e pode assumir diferentes cores à sua escolha.",
    "descriptionHtml": "<p>Você manifesta uma pequena fonte de luz mágica, podendo fazê-la flutuar ou vinculá-la a um objeto.</p><p>Essa manifestação permite iluminar ambientes escuros e pode assumir diferentes cores à sua escolha.</p>"
  },
  {
    "id": "trick-modelar-agua",
    "name": "Modelar Água",
    "section": "tricks",
    "description": "Você manipula pequenas quantidades de água, alterando sua forma e movimentação.\n\nA água pode flutuar, formar figuras, deslocar-se ou assumir configurações simples, sem que suas propriedades fundamentais sejam modificadas.",
    "descriptionHtml": "<p>Você manipula pequenas quantidades de água, alterando sua forma e movimentação.</p><p>A água pode flutuar, formar figuras, deslocar-se ou assumir configurações simples, sem que suas propriedades fundamentais sejam modificadas.</p>"
  },
  {
    "id": "trick-moldar-terra",
    "name": "Moldar Terra",
    "section": "tricks",
    "description": "Você manipula pequenas quantidades de terra, areia e outros materiais naturais soltos, podendo deslocá-los, agrupá-los ou moldá-los em formas simples.\n\nEste Truque não permite controlar grandes estruturas ou materiais sólidos de elevada resistência.",
    "descriptionHtml": "<p>Você manipula pequenas quantidades de terra, areia e outros materiais naturais soltos, podendo deslocá-los, agrupá-los ou moldá-los em formas simples.</p><p>Este Truque não permite controlar grandes estruturas ou materiais sólidos de elevada resistência.</p>"
  },
  {
    "id": "trick-brisa-suave",
    "name": "Brisa Suave",
    "section": "tricks",
    "description": "Você produz pequenas correntes de ar, capazes de movimentar objetos leves, dispersar fumaça, agitar tecidos ou provocar outros movimentos sutis.\n\nA força produzida não é suficiente para arremessar criaturas ou causar Dano.",
    "descriptionHtml": "<p>Você produz pequenas correntes de ar, capazes de movimentar objetos leves, dispersar fumaça, agitar tecidos ou provocar outros movimentos sutis.</p><p>A força produzida não é suficiente para arremessar criaturas ou causar Dano.</p>"
  },
  {
    "id": "trick-encantar-brasa",
    "name": "Encantar Brasa",
    "section": "tricks",
    "description": "Você manifesta uma pequena chama mágica ou manipula uma chama comum de tamanho reduzido.\n\nVocê pode acender, apagar ou modificar a aparência dessas chamas, mas não pode utilizar este Truque para causar Dano diretamente.",
    "descriptionHtml": "<p>Você manifesta uma pequena chama mágica ou manipula uma chama comum de tamanho reduzido.</p><p>Você pode acender, apagar ou modificar a aparência dessas chamas, mas não pode utilizar este Truque para causar Dano diretamente.</p>"
  },
  {
    "id": "trick-voz-trovejante",
    "name": "Voz Trovejante",
    "section": "tricks",
    "description": "Você altera magicamente o volume, o timbre e a reverberação de sua própria voz.\n\nPode produzir sussurros audíveis à distância, vozes particularmente graves, ecos artificiais e outras alterações sonoras, sem modificar o conteúdo das palavras pronunciadas.",
    "descriptionHtml": "<p>Você altera magicamente o volume, o timbre e a reverberação de sua própria voz.</p><p>Pode produzir sussurros audíveis à distância, vozes particularmente graves, ecos artificiais e outras alterações sonoras, sem modificar o conteúdo das palavras pronunciadas.</p>"
  },
  {
    "id": "trick-marca-arcana",
    "name": "Marca Arcana",
    "section": "tricks",
    "description": "Você inscreve magicamente símbolos, desenhos ou mensagens sobre superfícies e objetos.\n\nEssas inscrições podem assumir diferentes cores e intensidades luminosas, permanecendo visíveis enquanto durar sua manifestação.",
    "descriptionHtml": "<p>Você inscreve magicamente símbolos, desenhos ou mensagens sobre superfícies e objetos.</p><p>Essas inscrições podem assumir diferentes cores e intensidades luminosas, permanecendo visíveis enquanto durar sua manifestação.</p>"
  },
  {
    "id": "trick-olhos-de-aguia",
    "name": "Olhos de Águia",
    "section": "tricks",
    "description": "Você aprimora momentaneamente sua percepção visual, recebendo **+1d4** no Valor Final de um Teste Especial de **Sentidos** realizado especificamente para identificar detalhes distantes, ao custo de **1 PA**.",
    "descriptionHtml": "<p>Você aprimora momentaneamente sua percepção visual, recebendo <strong>+1d4</strong> no Valor Final de um Teste Especial de <strong>Sentidos</strong> realizado especificamente para identificar detalhes distantes, ao custo de <strong>1 PA</strong>.</p>",
    "adminNote": "Redação anterior à implementação dos Sentidos. Não automatizar bônus até o fornecimento da nova mecânica."
  },
  {
    "id": "trick-truque-de-bolso",
    "name": "Truque de Bolso",
    "section": "tricks",
    "description": "Você faz um pequeno objeto em sua posse desaparecer ou reaparecer de maneira aparentemente inexplicável.\n\nO objeto permanece fisicamente em sua posse durante a manifestação. Este Truque não permite teleportar objetos.",
    "descriptionHtml": "<p>Você faz um pequeno objeto em sua posse desaparecer ou reaparecer de maneira aparentemente inexplicável.</p><p>O objeto permanece fisicamente em sua posse durante a manifestação. Este Truque não permite teleportar objetos.</p>"
  },
  {
    "id": "trick-passos-silenciosos",
    "name": "Passos Silenciosos",
    "section": "tricks",
    "description": "Você abafa magicamente os sons produzidos pelos seus próprios passos enquanto caminha ou corre.\n\nEste Truque não elimina os sons provocados por outras ações, equipamentos ou fontes sonoras.",
    "descriptionHtml": "<p>Você abafa magicamente os sons produzidos pelos seus próprios passos enquanto caminha ou corre.</p><p>Este Truque não elimina os sons provocados por outras ações, equipamentos ou fontes sonoras.</p>"
  },
  {
    "id": "trick-respiracao-aquatica",
    "name": "Respiração Aquática",
    "section": "tricks",
    "description": "Você se torna capaz de respirar debaixo d'água enquanto o efeito deste Truque permanecer ativo.\n\nEste Truque não concede benefícios adicionais de natação ou movimentação aquática.",
    "descriptionHtml": "<p>Você se torna capaz de respirar debaixo d'água enquanto o efeito deste Truque permanecer ativo.</p><p>Este Truque não concede benefícios adicionais de natação ou movimentação aquática.</p>"
  },
  {
    "id": "trick-aderencia",
    "name": "Aderência",
    "section": "tricks",
    "description": "Você manifesta uma força mágica em suas mãos e pés, permitindo apoiar-se em superfícies normalmente difíceis de escalar.\n\nEssa propriedade facilita sua movimentação por paredes, estruturas e outras superfícies, mas não concede Deslocamento adicional.",
    "descriptionHtml": "<p>Você manifesta uma força mágica em suas mãos e pés, permitindo apoiar-se em superfícies normalmente difíceis de escalar.</p><p>Essa propriedade facilita sua movimentação por paredes, estruturas e outras superfícies, mas não concede Deslocamento adicional.</p>"
  },
  {
    "id": "trick-visao-noturna",
    "name": "Visão Noturna",
    "section": "tricks",
    "description": "Você adapta magicamente seus olhos à escuridão, tornando-se capaz de enxergar normalmente mesmo na ausência de luz.\n\nVocê se torna imune a Condições e outros efeitos que dependam exclusivamente da incapacidade de enxergar no escuro.\n\nEste Truque não permite enxergar seres invisíveis nem superar outros impedimentos visuais.",
    "descriptionHtml": "<p>Você adapta magicamente seus olhos à escuridão, tornando-se capaz de enxergar normalmente mesmo na ausência de luz.</p><p>Você se torna imune a Condições e outros efeitos que dependam exclusivamente da incapacidade de enxergar no escuro.</p><p>Este Truque não permite enxergar seres invisíveis nem superar outros impedimentos visuais.</p>"
  },
  {
    "id": "trick-pouso-suave",
    "name": "Pouso Suave",
    "section": "tricks",
    "description": "Você reduz magicamente a velocidade de sua própria queda, permitindo descer suavemente sem sofrer Dano provocado pelo impacto contra uma superfície.\n\nEste Truque não interrompe sua movimentação horizontal.",
    "descriptionHtml": "<p>Você reduz magicamente a velocidade de sua própria queda, permitindo descer suavemente sem sofrer Dano provocado pelo impacto contra uma superfície.</p><p>Este Truque não interrompe sua movimentação horizontal.</p>"
  },
  {
    "id": "trick-cartografia-arcana",
    "name": "Cartografia Arcana",
    "section": "tricks",
    "description": "Você produz uma representação mágica dos locais pelos quais passou, registrando caminhos, estruturas e obstáculos que tenha observado.\n\nEssa representação não revela áreas desconhecidas nem alterações que você não tenha presenciado.",
    "descriptionHtml": "<p>Você produz uma representação mágica dos locais pelos quais passou, registrando caminhos, estruturas e obstáculos que tenha observado.</p><p>Essa representação não revela áreas desconhecidas nem alterações que você não tenha presenciado.</p>"
  },
  {
    "id": "trick-mensagem-lacrada",
    "name": "Mensagem Lacrada",
    "section": "tricks",
    "description": "Você deposita uma breve mensagem mágica em um objeto.\n\nQuando outra criatura tocar o objeto, a mensagem será reproduzida utilizando sua própria voz.\n\nA mensagem desaparece após ser transmitida.",
    "descriptionHtml": "<p>Você deposita uma breve mensagem mágica em um objeto.</p><p>Quando outra criatura tocar o objeto, a mensagem será reproduzida utilizando sua própria voz.</p><p>A mensagem desaparece após ser transmitida.</p>"
  },
  {
    "id": "trick-vestes-mutaveis",
    "name": "Vestes Mutáveis",
    "section": "tricks",
    "description": "Você altera magicamente a aparência, a coloração e os detalhes superficiais de suas roupas e acessórios.\n\nEste Truque não altera suas propriedades físicas nem permite transformar objetos em equipamentos de outra natureza.",
    "descriptionHtml": "<p>Você altera magicamente a aparência, a coloração e os detalhes superficiais de suas roupas e acessórios.</p><p>Este Truque não altera suas propriedades físicas nem permite transformar objetos em equipamentos de outra natureza.</p>"
  },
  {
    "id": "trick-rastro-luminescente",
    "name": "Rastro Luminescente",
    "section": "tricks",
    "description": "Você evidencia magicamente rastros físicos recentes, fazendo pegadas, marcas de arrasto e outras impressões semelhantes emitirem luminosidade.\n\nEste Truque não revela rastros que tenham sido completamente apagados.",
    "descriptionHtml": "<p>Você evidencia magicamente rastros físicos recentes, fazendo pegadas, marcas de arrasto e outras impressões semelhantes emitirem luminosidade.</p><p>Este Truque não revela rastros que tenham sido completamente apagados.</p>"
  },
  {
    "id": "trick-preservacao",
    "name": "Preservação",
    "section": "tricks",
    "description": "Você impede temporariamente a deterioração natural de uma pequena quantidade de matéria orgânica.\n\nEste Truque não restaura materiais que já tenham se deteriorado nem impede processos de decomposição provocados por efeitos sobrenaturais.",
    "descriptionHtml": "<p>Você impede temporariamente a deterioração natural de uma pequena quantidade de matéria orgânica.</p><p>Este Truque não restaura materiais que já tenham se deteriorado nem impede processos de decomposição provocados por efeitos sobrenaturais.</p>"
  },
  {
    "id": "trick-no-arcano",
    "name": "Nó Arcano",
    "section": "tricks",
    "description": "Você manipula magicamente cordas, fios e outros materiais flexíveis, podendo amarrá-los ou desamarrá-los em configurações simples.\n\nEste Truque não permite imobilizar criaturas que ofereçam resistência nem romper os materiais manipulados.",
    "descriptionHtml": "<p>Você manipula magicamente cordas, fios e outros materiais flexíveis, podendo amarrá-los ou desamarrá-los em configurações simples.</p><p>Este Truque não permite imobilizar criaturas que ofereçam resistência nem romper os materiais manipulados.</p>"
  },
  {
    "id": "trick-eco-da-materia",
    "name": "Eco da Matéria",
    "section": "tricks",
    "description": "Ao tocar uma superfície sólida, você percebe magicamente as vibrações presentes em sua estrutura.\n\nEssa percepção permite identificar cavidades, espaços ocos e outras irregularidades estruturais, mas não revela diretamente o conteúdo desses espaços.",
    "descriptionHtml": "<p>Ao tocar uma superfície sólida, você percebe magicamente as vibrações presentes em sua estrutura.</p><p>Essa percepção permite identificar cavidades, espaços ocos e outras irregularidades estruturais, mas não revela diretamente o conteúdo desses espaços.</p>"
  },
  {
    "id": "trick-afinidade-animal",
    "name": "Afinidade Animal",
    "section": "tricks",
    "description": "Você manifesta uma sensibilidade sobrenatural capaz de reconhecer sinais gerais do estado emocional de um animal, como medo, irritação, tranquilidade ou curiosidade.\n\nEste Truque não permite ler seus pensamentos, transmitir comandos ou conquistar automaticamente sua confiança.",
    "descriptionHtml": "<p>Você manifesta uma sensibilidade sobrenatural capaz de reconhecer sinais gerais do estado emocional de um animal, como medo, irritação, tranquilidade ou curiosidade.</p><p>Este Truque não permite ler seus pensamentos, transmitir comandos ou conquistar automaticamente sua confiança.</p>"
  },
  {
    "id": "trick-conforto-termico",
    "name": "Conforto Térmico",
    "section": "tricks",
    "description": "Você altera suavemente a temperatura percebida pelo próprio corpo, tornando ambientes moderadamente quentes ou frios mais confortáveis.\n\nEste Truque não concede Resistência a Dano nem protege contra temperaturas extremas capazes de provocar ferimentos.",
    "descriptionHtml": "<p>Você altera suavemente a temperatura percebida pelo próprio corpo, tornando ambientes moderadamente quentes ou frios mais confortáveis.</p><p>Este Truque não concede Resistência a Dano nem protege contra temperaturas extremas capazes de provocar ferimentos.</p>"
  },
  {
    "id": "trick-tinta-animada",
    "name": "Tinta Animada",
    "section": "tricks",
    "description": "Você anima magicamente pequenas ilustrações, símbolos e inscrições existentes sobre uma superfície, permitindo que realizem movimentos e animações simples.\n\nAs figuras permanecem bidimensionais e não podem abandonar a superfície em que estão representadas.",
    "descriptionHtml": "<p>Você anima magicamente pequenas ilustrações, símbolos e inscrições existentes sobre uma superfície, permitindo que realizem movimentos e animações simples.</p><p>As figuras permanecem bidimensionais e não podem abandonar a superfície em que estão representadas.</p>"
  },
  {
    "id": "trick-memoria-visual",
    "name": "Memória Visual",
    "section": "tricks",
    "description": "Você reproduz mentalmente, com grande nitidez, a aparência de uma imagem, objeto ou ambiente que tenha observado anteriormente.\n\nIsso permite recordar detalhes visuais que poderiam passar despercebidos através da memória convencional, mas não revela informações que estivessem ocultas durante a observação original.",
    "descriptionHtml": "<p>Você reproduz mentalmente, com grande nitidez, a aparência de uma imagem, objeto ou ambiente que tenha observado anteriormente.</p><p>Isso permite recordar detalhes visuais que poderiam passar despercebidos através da memória convencional, mas não revela informações que estivessem ocultas durante a observação original.</p>"
  }
]);

