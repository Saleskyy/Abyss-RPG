/* Recursos de versões anteriores: preservam seleções removidas do catálogo oficial. */
const LEGACY_SKILL_FEATURES = [
  {
    "id": "competency--acrobacia--dominio-acrobatico",
    "type": "competency",
    "skillName": "Acrobacia",
    "name": "Domínio Acrobático",
    "description": "Você possui treinamento avançado em técnicas de movimentação e controle corporal, sabendo utilizar seu próprio corpo e os elementos ao seu redor para realizar movimentos acrobáticos de maneira eficiente.",
    "uses": [
      {
        "name": "Percurso Acrobático",
        "text": "Você pode atravessar obstáculos, mobiliários e outros elementos apropriados do cenário como parte do seu deslocamento, sem precisar interrompê-lo para realizar a manobra."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--acrobacia--dominio-acrobatico--parkour--corrida-livre",
    "type": "specialization",
    "skillName": "Acrobacia",
    "competencyName": "Domínio Acrobático",
    "name": "Parkour",
    "ability": "Corrida Livre",
    "description": "Você domina técnicas de transposição de obstáculos e movimentação pelo ambiente. Durante seu deslocamento, pode utilizar paredes, obstáculos e estruturas para alcançar posições que normalmente exigiriam uma rota mais longa ou outra forma de movimentação.",
    "legacy": true
  },
  {
    "id": "specialization--acrobacia--dominio-acrobatico--ginastica--movimento-preciso",
    "type": "specialization",
    "skillName": "Acrobacia",
    "competencyName": "Domínio Acrobático",
    "name": "Ginástica",
    "ability": "Movimento Preciso",
    "description": "Você domina movimentos que exigem grande coordenação, equilíbrio e precisão corporal. Quando realizar um teste de Acrobacia envolvendo saltos, giros, aterrissagens, equilíbrio ou outros movimentos acrobáticos complexos, reduza a Zona de Dificuldade em um nível. Além disso, uma vez por turno, você pode combinar dois desses movimentos em um único teste de Acrobacia, desde que façam parte da mesma ação.",
    "legacy": true
  },
  {
    "id": "specialization--acrobacia--dominio-acrobatico--contorcionismo--corpo-flexivel",
    "type": "specialization",
    "skillName": "Acrobacia",
    "competencyName": "Domínio Acrobático",
    "name": "Contorcionismo",
    "ability": "Corpo Flexível",
    "description": "Você possui domínio excepcional sobre a flexibilidade e os limites de movimentação do próprio corpo. Pode atravessar espaços extremamente estreitos e tentar escapar de contenções que normalmente impossibilitariam uma tentativa. Além disso, reduza em um nível a Zona de Dificuldade de testes de Acrobacia que dependam principalmente da sua flexibilidade corporal.",
    "legacy": true
  },
  {
    "id": "competency--adestramento--manejo-animal",
    "type": "competency",
    "skillName": "Adestramento",
    "name": "Manejo Animal",
    "description": "Você possui conhecimento técnico sobre comportamento, cuidado e treinamento animal, sendo capaz de reconhecer padrões comportamentais e desenvolver novos comandos através de condicionamento e prática.",
    "uses": [
      {
        "name": "Treinar",
        "text": "Durante Interlúdios ou outros períodos apropriados, você pode ensinar novos comandos, tarefas e comportamentos a um animal. O tempo e as condições necessárias dependem da complexidade do treinamento, da natureza do animal e daquilo que está sendo ensinado."
      },
      {
        "name": "Avaliar Animal",
        "text": "Você analisa o comportamento e a condição aparente de um animal para reconhecer sinais mais sutis de estresse, agressividade, condicionamento, maus-tratos, doença ou necessidades específicas. Esse Uso permite compreender aspectos relacionados ao comportamento e manejo do animal, mas não substitui conhecimentos médicos necessários para diagnosticar ou tratar ferimentos e doenças."
      }
    ],
    "specializationCount": 4,
    "legacy": true
  },
  {
    "id": "specialization--adestramento--manejo-animal--caninos--treinamento-canino",
    "type": "specialization",
    "skillName": "Adestramento",
    "competencyName": "Manejo Animal",
    "name": "Caninos",
    "ability": "Treinamento Canino",
    "description": "Você possui conhecimento aprofundado sobre o comportamento e treinamento de caninos. Reduza em um nível a Zona de Dificuldade de testes de Adestramento envolvendo seu manejo ou treinamento. Além disso, você pode treiná-los para desempenhar tarefas complexas, como rastreamento, guarda, busca, resgate ou identificação de odores.",
    "legacy": true
  },
  {
    "id": "specialization--adestramento--manejo-animal--equinos--cavaleiro",
    "type": "specialization",
    "skillName": "Adestramento",
    "competencyName": "Manejo Animal",
    "name": "Equinos",
    "ability": "Cavaleiro",
    "description": "Você possui experiência aprofundada no manejo e condução de equinos. Reduza em um nível a Zona de Dificuldade de testes de Adestramento realizados para conduzir ou controlar um equino enquanto estiver montado. Além disso, animais adequadamente treinados por você podem ser conduzidos em situações de perigo, perseguição ou grande agitação sem se assustarem automaticamente diante de movimentos bruscos, ruídos ou ameaças.",
    "legacy": true
  },
  {
    "id": "specialization--adestramento--manejo-animal--aves--falcoaria",
    "type": "specialization",
    "skillName": "Adestramento",
    "competencyName": "Manejo Animal",
    "name": "Aves",
    "ability": "Falcoaria",
    "description": "Você domina técnicas de criação, treinamento e manejo de aves. Pode treiná-las para desempenhar tarefas como reconhecimento, busca, caça, entrega ou transporte de pequenos objetos. Aves treinadas por você também podem reconhecer e responder a comandos previamente ensinados a grandes distâncias, desde que sejam capazes de percebê-los.",
    "legacy": true
  },
  {
    "id": "specialization--adestramento--manejo-animal--fauna-selvagem--manejo-selvagem",
    "type": "specialization",
    "skillName": "Adestramento",
    "competencyName": "Manejo Animal",
    "name": "Fauna Selvagem",
    "ability": "Manejo Selvagem",
    "description": "Você compreende o comportamento de animais não domesticados e sabe como se aproximar deles sem depender das mesmas técnicas utilizadas com animais acostumados à presença humana. Você pode tentar manejar e treinar animais selvagens que normalmente não aceitariam treinamento ou comandos humanos, desde que sua natureza permita algum grau de condicionamento.",
    "legacy": true
  },
  {
    "id": "competency--alquimia--preparacao-alquimica",
    "type": "competency",
    "skillName": "Alquimia",
    "name": "Preparação Alquímica",
    "description": "Você domina processos de refinamento, estabilização e transformação de componentes, sendo capaz de manipulá-los para aplicações alquímicas mais complexas.",
    "uses": [
      {
        "name": "Refinar",
        "text": "Você purifica, trata ou estabiliza um componente bruto ou impuro para torná-lo apropriado para fórmulas mais complexas ou que exijam materiais refinados."
      },
      {
        "name": "Adaptar Componente",
        "text": "Ao preparar uma fórmula, você pode tentar substituir um de seus componentes por outro que possua propriedades semelhantes. Para realizar a substituição, deve atingir a Margem Necessária determinada pela compatibilidade entre os componentes e pela complexidade da fórmula."
      }
    ],
    "specializationCount": 4,
    "legacy": true
  },
  {
    "id": "specialization--alquimia--preparacao-alquimica--toxicologia--produzir-toxina",
    "type": "specialization",
    "skillName": "Alquimia",
    "competencyName": "Preparação Alquímica",
    "name": "Toxicologia",
    "ability": "Produzir Toxina",
    "description": "Você domina a preparação e manipulação de substâncias nocivas. Pode desenvolver e produzir venenos, sedativos e outros compostos destinados a prejudicar ou alterar as funções de um organismo. Além disso, pode tentar identificar toxinas desconhecidas e compreender suas propriedades gerais sem precisar conhecer previamente sua fórmula.",
    "legacy": true
  },
  {
    "id": "specialization--alquimia--preparacao-alquimica--farmacologia--produzir-medicamento",
    "type": "specialization",
    "skillName": "Alquimia",
    "competencyName": "Preparação Alquímica",
    "name": "Farmacologia",
    "ability": "Produzir Medicamento",
    "description": "Você domina a preparação de substâncias destinadas a interagir beneficamente com um organismo. Pode desenvolver e produzir medicamentos, estimulantes e outros compostos utilizados para auxiliar na recuperação, tratamento ou aprimoramento temporário de suas funções.",
    "legacy": true
  },
  {
    "id": "specialization--alquimia--preparacao-alquimica--explosivos--composto-reativo",
    "type": "specialization",
    "skillName": "Alquimia",
    "competencyName": "Preparação Alquímica",
    "name": "Explosivos",
    "ability": "Composto Reativo",
    "description": "Você domina a preparação e estabilização de compostos altamente reativos, podendo produzir substâncias capazes de gerar combustão, explosões ou outras reações violentas de maneira controlada. A potência e estabilidade do composto dependem da fórmula utilizada e dos componentes disponíveis.",
    "legacy": true
  },
  {
    "id": "specialization--alquimia--preparacao-alquimica--extracao--extrair-propriedade",
    "type": "specialization",
    "skillName": "Alquimia",
    "competencyName": "Preparação Alquímica",
    "name": "Extração",
    "ability": "Extrair Propriedade",
    "description": "Ao [Coletar Componentes] de uma criatura, planta ou material especial, você pode tentar preservar uma propriedade incomum presente em sua fonte. A propriedade deve ser passível de preservação através de processos alquímicos e pode ser posteriormente utilizada como componente de uma fórmula compatível.",
    "legacy": true
  },
  {
    "id": "competency--arcanismo--arcanologia",
    "type": "competency",
    "skillName": "Arcanismo",
    "name": "Arcanologia",
    "description": "Você estudou formalmente a estrutura da magia, suas Entidades, Afinidades e os fenômenos sobrenaturais associados à feitiçaria.",
    "uses": [
      {
        "name": "Teoria Arcana",
        "text": "Você possui conhecimento teórico sobre feitiçaria, Afinidades e fenômenos arcanos, podendo utilizar Sabedoria para obter respostas sobre questões técnicas relacionadas a esses assuntos como parte do conhecimento adquirido por seus estudos."
      },
      {
        "name": "Analisar Fluxo",
        "text": "Você analisa o fluxo de uma manifestação mágica para identificar interferências, alterações ou anormalidades presentes em sua estrutura."
      }
    ],
    "specializationCount": 6,
    "legacy": true
  },
  {
    "id": "specialization--arcanismo--arcanologia--umbra--conhecimento-de-umbra",
    "type": "specialization",
    "skillName": "Arcanismo",
    "competencyName": "Arcanologia",
    "name": "Umbra",
    "ability": "Conhecimento de Umbra",
    "description": "Ao analisar manifestações diretamente relacionadas a Umbra, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
    "legacy": true
  },
  {
    "id": "specialization--arcanismo--arcanologia--lumen--conhecimento-de-lumen",
    "type": "specialization",
    "skillName": "Arcanismo",
    "competencyName": "Arcanologia",
    "name": "Lumen",
    "ability": "Conhecimento de Lumen",
    "description": "Ao analisar manifestações diretamente relacionadas a Lumen, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
    "legacy": true
  },
  {
    "id": "specialization--arcanismo--arcanologia--caos--conhecimento-de-caos",
    "type": "specialization",
    "skillName": "Arcanismo",
    "competencyName": "Arcanologia",
    "name": "Khaos",
    "ability": "Conhecimento de Khaos",
    "description": "Ao analisar manifestações diretamente relacionadas ao Khaos, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
    "legacy": true
  },
  {
    "id": "specialization--arcanismo--arcanologia--eter--conhecimento-de-eter",
    "type": "specialization",
    "skillName": "Arcanismo",
    "competencyName": "Arcanologia",
    "name": "Éter",
    "ability": "Conhecimento de Éter",
    "description": "Ao analisar manifestações diretamente relacionadas ao Éter, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
    "legacy": true
  },
  {
    "id": "specialization--arcanismo--arcanologia--ley--conhecimento-de-ley",
    "type": "specialization",
    "skillName": "Arcanismo",
    "competencyName": "Arcanologia",
    "name": "Nexus",
    "ability": "Conhecimento de Nexus",
    "description": "Ao analisar manifestações diretamente relacionadas a Nexus, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
    "legacy": true
  },
  {
    "id": "specialization--arcanismo--arcanologia--artefatos--decifrar-artefato",
    "type": "specialization",
    "skillName": "Arcanismo",
    "competencyName": "Arcanologia",
    "name": "Artefatos",
    "ability": "Decifrar Artefato",
    "description": "Ao analisar um Artefato, você pode descobrir propriedades ocultas, condições de ativação, riscos ou possíveis formas de desativá-lo que não seriam reveladas através de uma análise comum.",
    "legacy": true
  },
  {
    "id": "competency--artes--formacao-artistica",
    "type": "competency",
    "skillName": "Artes",
    "name": "Formação Artística",
    "description": "Você possui formação técnica na criação, análise e execução artística, compreendendo métodos, princípios e critérios utilizados profissionalmente em diferentes formas de arte.",
    "uses": [
      {
        "name": "Produzir Obra",
        "text": "Com o tempo, ferramentas e materiais apropriados, você pode produzir obras com qualidade técnica profissional, capazes de possuir valor artístico ou comercial. A qualidade final e o tempo necessário dependem da complexidade da obra e do resultado obtido."
      },
      {
        "name": "Avaliar Obra",
        "text": "Você realiza uma análise técnica de uma obra para determinar aspectos como sua qualidade, técnica empregada, período, influências, possível autoria e sinais de alteração ou falsificação. Quando aplicável, também pode estimar seu valor artístico ou comercial."
      }
    ],
    "specializationCount": 5,
    "legacy": true
  },
  {
    "id": "specialization--artes--formacao-artistica--musica--dominio-musical",
    "type": "specialization",
    "skillName": "Artes",
    "competencyName": "Formação Artística",
    "name": "Música",
    "ability": "Domínio Musical",
    "description": "Você possui conhecimento aprofundado sobre teoria, composição e execução musical, sendo capaz de utilizar adequadamente instrumentos com os quais tenha familiaridade, além da própria voz. Você pode compor, adaptar ou improvisar músicas através de Artes, mesmo durante uma apresentação. Além disso, após ouvir atentamente uma melodia por tempo suficiente, consegue memorizá-la e reproduzi-la posteriormente sem precisar realizar um novo teste apenas para recordá-la.",
    "legacy": true
  },
  {
    "id": "specialization--artes--formacao-artistica--teatro--personificacao",
    "type": "specialization",
    "skillName": "Artes",
    "competencyName": "Formação Artística",
    "name": "Teatro",
    "ability": "Personificação",
    "description": "Você domina técnicas de interpretação e construção de personagens, sendo capaz de desenvolver e sustentar uma identidade fictícia através da voz, postura, comportamento e maneirismos. Enquanto estiver interpretando essa identidade, pode utilizar Artes no lugar de Enganação para sustentar sua personificação, inclusive durante interações prolongadas.",
    "legacy": true
  },
  {
    "id": "specialization--artes--formacao-artistica--artes-visuais--reproducao",
    "type": "specialization",
    "skillName": "Artes",
    "competencyName": "Formação Artística",
    "name": "Artes Visuais",
    "ability": "Reprodução",
    "description": "Você domina técnicas de representação e reprodução visual. Após estudar adequadamente uma imagem, símbolo, assinatura ou obra visual, pode tentar reproduzi-la com grande precisão. Além disso, pode utilizar Artes no lugar de Crime quando uma falsificação depender principalmente de habilidade artística, como na reprodução de pinturas, selos, assinaturas ou símbolos.",
    "legacy": true
  },
  {
    "id": "specialization--artes--formacao-artistica--literatura--retorica-escrita",
    "type": "specialization",
    "skillName": "Artes",
    "competencyName": "Formação Artística",
    "name": "Literatura",
    "ability": "Retórica Escrita",
    "description": "Você domina técnicas de escrita capazes de transmitir ideias e provocar reações específicas através do texto. Quando uma tentativa de persuadir, enganar ou impressionar alguém ocorrer exclusivamente através de um texto escrito por você, pode utilizar Artes no lugar da Perícia normalmente utilizada.",
    "legacy": true
  },
  {
    "id": "specialization--artes--formacao-artistica--danca--expressao-corporal",
    "type": "specialization",
    "skillName": "Artes",
    "competencyName": "Formação Artística",
    "name": "Dança",
    "ability": "Expressão Corporal",
    "description": "Você domina técnicas de expressão e comunicação através de movimentos corporais coreografados. Pode utilizar Artes no lugar de Acrobacia quando o objetivo principal de um movimento for sua execução estética ou performática. Além disso, pode realizar [Apresentar] através de uma performance exclusivamente corporal, sem depender de fala ou acompanhamento musical.",
    "legacy": true
  },
  {
    "id": "competency--atletismo--condicionamento-atletico",
    "type": "competency",
    "skillName": "Atletismo",
    "name": "Condicionamento Atlético",
    "description": "Você possui treinamento físico para utilizar seu corpo de maneira eficiente durante esforços intensos.",
    "uses": [
      {
        "name": "Manter Ritmo",
        "text": "Durante atividades físicas prolongadas, você pode utilizar Atletismo no lugar de Fortitude quando a principal dificuldade estiver relacionada ao condicionamento físico, e não à resistência contra uma ameaça direta ao organismo."
      }
    ],
    "specializationCount": 5,
    "legacy": true
  },
  {
    "id": "specialization--atletismo--condicionamento-atletico--corrida--arrancada",
    "type": "specialization",
    "skillName": "Atletismo",
    "competencyName": "Condicionamento Atlético",
    "name": "Corrida",
    "ability": "Arrancada",
    "description": "Uma vez por turno, ao utilizar [Correr], aumente em +2Q a distância final percorrida.",
    "legacy": true
  },
  {
    "id": "specialization--atletismo--condicionamento-atletico--escalada--escalada-tecnica",
    "type": "specialization",
    "skillName": "Atletismo",
    "competencyName": "Condicionamento Atlético",
    "name": "Escalada",
    "ability": "Escalada Técnica",
    "description": "Ao escalar superfícies que permitam o uso adequado de técnicas e apoios, reduza em um nível a Zona de Dificuldade do teste.",
    "legacy": true
  },
  {
    "id": "specialization--atletismo--condicionamento-atletico--natacao--natacao-tecnica",
    "type": "specialization",
    "skillName": "Atletismo",
    "competencyName": "Condicionamento Atlético",
    "name": "Natação",
    "ability": "Natação Técnica",
    "description": "Você pode utilizar seu Deslocamento normal para se mover nadando, sem precisar realizar um teste de Atletismo. Condições adversas ou tentativas de nadar além desse limite ainda podem exigir um teste de [Nadar e Mergulhar].",
    "legacy": true
  },
  {
    "id": "specialization--atletismo--condicionamento-atletico--salto--impulsao",
    "type": "specialization",
    "skillName": "Atletismo",
    "competencyName": "Condicionamento Atlético",
    "name": "Salto",
    "ability": "Impulsão",
    "description": "Ao utilizar [Saltar], aumente em +2Q a distância obtida, em saltos verticais, aumente +2Q antes de aplicar a redução.",
    "legacy": true
  },
  {
    "id": "specialization--atletismo--condicionamento-atletico--levantamento--forca-aplicada",
    "type": "specialization",
    "skillName": "Atletismo",
    "competencyName": "Condicionamento Atlético",
    "name": "Levantamento",
    "ability": "Força Aplicada",
    "description": "Ao tentar levantar, empurrar ou arrastar uma carga extrema, reduza em um nível a Zona de Dificuldade do teste.",
    "legacy": true
  },
  {
    "id": "competency--ciencias--ciencias-exatas",
    "type": "competency",
    "skillName": "Ciências",
    "name": "Ciências Exatas",
    "description": "Você possui formação em áreas que utilizam cálculo, medição e modelos para compreender matéria, energia e fenômenos mensuráveis.",
    "uses": [
      {
        "name": "Análise Quantitativa",
        "text": "Você realiza cálculos e estimativas a partir das informações disponíveis, determinando valores como distância, velocidade, proporção, quantidade, pressão, intensidade, duração ou outras grandezas mensuráveis."
      },
      {
        "name": "Projetar Resultado",
        "text": "Quando possuir informações suficientes sobre um fenômeno mensurável, você pode estimar o que acontecerá caso uma de suas condições seja alterada."
      },
      {
        "name": "Determinar Precisão",
        "text": "Você analisa medições, dados ou resultados para identificar margens de erro, inconsistências ou valores incompatíveis com o comportamento esperado."
      },
      {
        "name": "Dimensionar",
        "text": "Você determina aproximadamente quais quantidades, medidas ou proporções seriam necessárias para alcançar um resultado específico."
      }
    ],
    "specializationCount": 7,
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-exatas--matematica--modelagem",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Exatas",
    "name": "Matemática",
    "ability": "Modelagem",
    "description": "Você transforma conjuntos de dados em modelos capazes de revelar padrões, relações e tendências que não seriam evidentes apenas pela observação. Com informações suficientes, pode estimar resultados futuros, encontrar valores ausentes ou identificar anomalias.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-exatas--matematica--otimizacao",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Exatas",
    "name": "Matemática",
    "ability": "Otimização",
    "description": "Quando existirem diferentes maneiras mensuráveis de alcançar um mesmo objetivo, você pode determinar qual delas exige menos tempo, recursos, distância ou esforço, desde que possua dados suficientes para realizar a comparação.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-exatas--fisica--analisar-fenomeno-fisico",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Exatas",
    "name": "Física",
    "ability": "Analisar Fenômeno Físico",
    "description": "Você compreende profundamente fenômenos envolvendo movimento, forças, energia, calor, pressão, eletricidade, ondas e outras propriedades físicas, podendo determinar como uma alteração específica afetaria seu comportamento.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-exatas--fisica--aplicacao-fisica",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Exatas",
    "name": "Física",
    "ability": "Aplicação Física",
    "description": "Após analisar corretamente um fenômeno físico, você pode identificar uma forma prática de explorá-lo, como determinar onde aplicar força, qual suporte sustenta uma estrutura, qual trajetória um objeto seguirá ou qual posição oferece maior estabilidade. Quando outro teste seguir diretamente essa análise, o Mestre pode reduzir sua Zona de Dificuldade em um nível.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-exatas--quimica--analisar-composicao",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Exatas",
    "name": "Química",
    "ability": "Analisar Composição",
    "description": "Com ferramentas ou condições adequadas, você identifica propriedades, componentes e características químicas de uma substância, incluindo inflamabilidade, corrosividade, toxicidade, reatividade ou outras propriedades.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-exatas--quimica--prever-reacao",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Exatas",
    "name": "Química",
    "ability": "Prever Reação",
    "description": "Quando conhecer os materiais envolvidos, você pode prever aproximadamente como reagirão entre si e determinar métodos plausíveis para provocar, impedir, neutralizar ou conter essa reação.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-exatas--quimica--separar-composto",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Exatas",
    "name": "Química",
    "ability": "Separar Composto",
    "description": "Com equipamentos e materiais apropriados, você pode isolar ou purificar componentes presentes em uma mistura comum. Esse Uso não permite reproduzir fórmulas ou propriedades sobrenaturais pertencentes à Alquimia.",
    "legacy": true
  },
  {
    "id": "competency--ciencias--ciencias-naturais",
    "type": "competency",
    "skillName": "Ciências",
    "name": "Ciências Naturais",
    "description": "Você possui formação voltada ao estudo dos seres vivos, ecossistemas, ambientes naturais e processos que moldam a vida e o terreno.",
    "uses": [
      {
        "name": "Análise Natural",
        "text": "Você analisa organismos, ambientes ou materiais naturais para compreender suas características, relações e possíveis causas, reconhecendo condições e processos naturais relevantes."
      },
      {
        "name": "Classificar",
        "text": "Você compara um organismo, amostra ou formação natural com conhecimentos existentes para determinar sua provável origem, grupo, espécie ou características gerais. Quanto melhor o resultado, mais específica pode ser a classificação."
      },
      {
        "name": "Analisar Ecossistema",
        "text": "Você observa um ambiente e identifica relações entre fauna, flora, clima e recursos naturais, podendo determinar se determinada presença, ausência ou comportamento é incomum naquele ecossistema."
      },
      {
        "name": "Identificar Alteração Natural",
        "text": "Você reconhece quando um organismo, ambiente ou formação apresenta características incompatíveis com seu desenvolvimento natural, permitindo identificar indícios de interferências externas, artificiais ou sobrenaturais quando houver evidências suficientes."
      }
    ],
    "specializationCount": 12,
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--biologia--analisar-organismo",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Biologia",
    "ability": "Analisar Organismo",
    "description": "Você estuda a estrutura e o funcionamento de seres vivos, identificando funções de órgãos, adaptações, necessidades biológicas e possíveis causas de anormalidades em organismos biologicamente compreensíveis.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--biologia--comparar-anatomia",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Biologia",
    "ability": "Comparar Anatomia",
    "description": "Ao analisar um organismo desconhecido, você pode compará-lo com espécies conhecidas para deduzir a provável função de estruturas corporais, órgãos ou adaptações. Esse conhecimento pode ser aplicado junto de Medicina ou Monstrologia quando apropriado.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--biologia--processo-biologico",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Biologia",
    "ability": "Processo Biológico",
    "description": "Você determina como fatores como alimentação, reprodução, desenvolvimento, doenças ou alterações ambientais provavelmente afetariam um organismo ao longo do tempo.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--botanica--analisar-flora",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Botânica",
    "ability": "Analisar Flora",
    "description": "Você reconhece espécies vegetais, estruturas e ciclos de desenvolvimento, podendo determinar se uma planta é comum naquele ambiente, se apresenta alterações e quais partes possuem possíveis aplicações.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--botanica--identificar-propriedade",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Botânica",
    "ability": "Identificar Propriedade",
    "description": "Ao estudar uma planta, você pode descobrir propriedades relevantes como toxicidade, valor medicinal, capacidade nutritiva, inflamabilidade ou outras características naturais. Quando aplicável, esse conhecimento pode ser utilizado junto de Medicina, Sobrevivência ou Alquimia.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--botanica--cultivo",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Botânica",
    "ability": "Cultivo",
    "description": "Com condições e recursos adequados, você pode determinar como cultivar, preservar ou recuperar uma espécie vegetal, incluindo quais condições ambientais são necessárias para seu desenvolvimento.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--zoologia--analisar-fauna",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Zoologia",
    "ability": "Analisar Fauna",
    "description": "Você reconhece espécies animais e compreende sua anatomia, alimentação, reprodução e padrões naturais de comportamento. Pode deduzir características gerais de um animal mesmo sem ter encontrado aquela espécie anteriormente.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--zoologia--prever-comportamento",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Zoologia",
    "ability": "Prever Comportamento",
    "description": "Após observar um animal por tempo suficiente, você identifica sinais de territorialidade, medo, caça, proteção ou fuga e prevê seu comportamento provável diante de um estímulo natural.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--zoologia--identificar-vestigio",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Zoologia",
    "ability": "Identificar Vestígio",
    "description": "Você reconhece animais através de pegadas, pelos, penas, fezes, marcas de alimentação, ninhos ou outros vestígios biológicos. Esse conhecimento pode ser aplicado junto de Sobrevivência para identificar aquilo que deixou um rastro.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--geologia--analisar-formacao",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Geologia",
    "ability": "Analisar Formação",
    "description": "Você identifica rochas, minerais, sedimentos e formações geológicas, determinando processos que provavelmente as produziram e reconhecendo elementos incomuns em sua composição.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--geologia--avaliar-terreno",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Geologia",
    "ability": "Avaliar Terreno",
    "description": "Você identifica instabilidade, erosão, risco de deslizamento, cavidades, falhas ou outros perigos geológicos. Quando houver evidências suficientes, pode prever como determinada alteração afetaria o terreno.",
    "legacy": true
  },
  {
    "id": "specialization--ciencias--ciencias-naturais--geologia--prospectar",
    "type": "specialization",
    "skillName": "Ciências",
    "competencyName": "Ciências Naturais",
    "name": "Geologia",
    "ability": "Prospectar",
    "description": "Você analisa terrenos e formações para determinar onde minerais, recursos subterrâneos, água ou outros materiais naturais possuem maior probabilidade de serem encontrados.",
    "legacy": true
  },
  {
    "id": "competency--crime--seguranca",
    "type": "competency",
    "skillName": "Crime",
    "name": "Segurança",
    "description": "Você conhece mecanismos de proteção, fechaduras e técnicas de invasão física.",
    "uses": [
      {
        "name": "Contornar Segurança",
        "text": "Você analisa um sistema físico de proteção para identificar vulnerabilidades, rotas alternativas ou métodos plausíveis de superá-lo."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--crime--seguranca--fechaduras--arrombamento-avancado",
    "type": "specialization",
    "skillName": "Crime",
    "competencyName": "Segurança",
    "name": "Fechaduras",
    "ability": "Arrombamento Avançado",
    "description": "Você pode tentar superar cofres, fechaduras profissionais e outros mecanismos de travamento que normalmente exigiriam conhecimento especializado. Ao utilizar [Arrombar] contra uma fechadura, reduza sua Zona de Dificuldade em um nível.",
    "legacy": true
  },
  {
    "id": "specialization--crime--seguranca--alarmes--neutralizar-alarme",
    "type": "specialization",
    "skillName": "Crime",
    "competencyName": "Segurança",
    "name": "Alarmes",
    "ability": "Neutralizar Alarme",
    "description": "Você consegue identificar e tentar neutralizar mecanismos físicos de detecção ou alarme sem acioná-los.",
    "legacy": true
  },
  {
    "id": "specialization--crime--seguranca--alarmes--mapear-deteccao",
    "type": "specialization",
    "skillName": "Crime",
    "competencyName": "Segurança",
    "name": "Alarmes",
    "ability": "Mapear Detecção",
    "description": "Você analisa sensores, gatilhos e mecanismos de detecção para determinar sua área de cobertura, pontos cegos e quais ações provavelmente os acionariam.",
    "legacy": true
  },
  {
    "id": "competency--crime--submundo",
    "type": "competency",
    "skillName": "Crime",
    "name": "Submundo",
    "description": "Você conhece práticas, códigos, organizações e métodos comuns do meio criminoso, sabendo como operar e buscar recursos dentro dele.",
    "uses": [
      {
        "name": "Contatos Criminosos",
        "text": "Você pode tentar localizar pessoas, serviços, informações ou mercadorias através do submundo. A disponibilidade e a dificuldade dependem da presença e do acesso ao meio criminoso na região."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--crime--submundo--contrabando--rota-clandestina",
    "type": "specialization",
    "skillName": "Crime",
    "competencyName": "Submundo",
    "name": "Contrabando",
    "ability": "Rota Clandestina",
    "description": "Você consegue planejar formas de transportar ou ocultar materiais evitando fiscalizações, inspeções e controles comuns.",
    "legacy": true
  },
  {
    "id": "specialization--crime--submundo--mercado-ilegal--mercado-negro",
    "type": "specialization",
    "skillName": "Crime",
    "competencyName": "Submundo",
    "name": "Mercado Ilegal",
    "ability": "Mercado Negro",
    "description": "Você consegue estimar o valor, a origem e a disponibilidade de produtos ilegais, além de saber onde procurar possíveis compradores ou vendedores.",
    "legacy": true
  },
  {
    "id": "specialization--crime--submundo--furto--maos-criminosas",
    "type": "specialization",
    "skillName": "Crime",
    "competencyName": "Submundo",
    "name": "Furto",
    "ability": "Mãos Criminosas",
    "description": "Ao utilizar [Furtar] ou [Plantar] diretamente em outro ser, você recebe +1d4. O resultado desse dado é somado ao valor do seu teste.",
    "legacy": true
  },
  {
    "id": "competency--diplomacia--relacoes-sociais",
    "type": "competency",
    "skillName": "Diplomacia",
    "name": "Relações Sociais",
    "description": "Você conhece técnicas formais de comunicação, convivência e comportamento social.",
    "uses": [
      {
        "name": "Navegar Etiqueta",
        "text": "Você conhece protocolos, formas de tratamento e comportamentos esperados em ambientes formais ou culturalmente específicos. Nesses ambientes, pode utilizar Diplomacia para evitar gafes, abordar corretamente figuras importantes ou acessar interações que normalmente seriam barradas por protocolo."
      },
      {
        "name": "Mapear Relações",
        "text": "Após observar ou interagir com um grupo por tempo suficiente, você pode identificar quem possui influência, quem responde a quem e quais relações parecem envolver respeito, rivalidade, dependência ou tensão. Em um Sucesso Bom ou superior, o Mestre também revela qual pessoa presente parece ser o melhor caminho para obter algo específico daquele grupo."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--diplomacia--relacoes-sociais--mediacao--encontrar-acordo",
    "type": "specialization",
    "skillName": "Diplomacia",
    "competencyName": "Relações Sociais",
    "name": "Mediação",
    "ability": "Encontrar Acordo",
    "description": "Ao conversar com duas ou mais partes em conflito, você pode identificar quais exigências são realmente importantes para cada lado e quais podem ser negociadas. Em um Sucesso Normal, o Mestre revela uma condição capaz de tornar um acordo possível; em um Sucesso Bom ou superior, você também identifica uma concessão que uma das partes provavelmente aceitaria sem comprometer seus interesses principais.",
    "legacy": true
  },
  {
    "id": "specialization--diplomacia--relacoes-sociais--oratoria--mover-multidoes",
    "type": "specialization",
    "skillName": "Diplomacia",
    "competencyName": "Relações Sociais",
    "name": "Oratória",
    "ability": "Mover Multidões",
    "description": "Você pode utilizar Diplomacia para influenciar grupos e grandes plateias como um único alvo, desde que consiga se comunicar com a maioria de seus integrantes. O resultado determina a reação geral da multidão, permitindo acalmar, inspirar, convencer ou direcionar sua atenção para uma ideia ou objetivo.",
    "legacy": true
  },
  {
    "id": "specialization--diplomacia--relacoes-sociais--protocolo--influencia-institucional",
    "type": "specialization",
    "skillName": "Diplomacia",
    "competencyName": "Relações Sociais",
    "name": "Protocolo",
    "ability": "Influência Institucional",
    "description": "Você conhece os procedimentos, hierarquias e formalidades utilizados por instituições e ambientes de poder. Ao lidar com uma organização estruturada, pode utilizar Diplomacia para descobrir a forma correta de conseguir uma audiência, encaminhar um pedido, acessar alguém de posição superior ou fazer com que uma solicitação seja levada oficialmente a quem possui autoridade para resolvê-la.",
    "legacy": true
  },
  {
    "id": "competency--diplomacia--humanidades",
    "type": "competency",
    "skillName": "Diplomacia",
    "name": "Humanidades",
    "description": "Você possui conhecimentos sobre sociedades, instituições, história e relações humanas, permitindo compreender por que grupos agem de determinada forma e como estruturas sociais se organizam.",
    "uses": [
      {
        "name": "Contextualizar Sociedade",
        "text": "Você analisa costumes, conflitos, instituições e comportamentos coletivos a partir de seu contexto histórico e cultural. Em um sucesso, pode identificar a origem provável de uma tradição, tensão, divisão social ou comportamento coletivo relevante."
      },
      {
        "name": "Reconhecer Estrutura Social",
        "text": "Você identifica como poder, prestígio, classe, crenças, tradições ou funções institucionais organizam determinado grupo. Isso pode revelar quais posições possuem autoridade real, quais dependem principalmente de status e quais grupos se encontram em conflito."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--diplomacia--humanidades--politica--ler-jogo-de-poder",
    "type": "specialization",
    "skillName": "Diplomacia",
    "competencyName": "Humanidades",
    "name": "Política",
    "ability": "Ler Jogo de Poder",
    "description": "Você identifica interesses, alianças, rivalidades e relações de dependência entre figuras ou grupos políticos. Em um Sucesso Bom ou superior, o Mestre também revela qual mudança, apoio ou perda provavelmente alteraria o equilíbrio de poder naquele cenário.",
    "legacy": true
  },
  {
    "id": "specialization--diplomacia--humanidades--direito--interpretar-norma",
    "type": "specialization",
    "skillName": "Diplomacia",
    "competencyName": "Humanidades",
    "name": "Direito",
    "ability": "Interpretar Norma",
    "description": "Você pode analisar leis, contratos, regulamentos e procedimentos para determinar direitos, obrigações, brechas ou consequências legais relevantes. Quando existir uma forma legítima de alcançar determinado objetivo através das regras existentes, um Sucesso Normal ou superior pode identificá-la.",
    "legacy": true
  },
  {
    "id": "specialization--diplomacia--humanidades--sociologia--analisar-dinamica-social",
    "type": "specialization",
    "skillName": "Diplomacia",
    "competencyName": "Humanidades",
    "name": "Sociologia",
    "ability": "Analisar Dinâmica Social",
    "description": "Ao observar uma comunidade, organização ou multidão, você pode identificar tensões, divisões, valores dominantes e fatores capazes de alterar seu comportamento coletivo. Em um Sucesso Bom ou superior, pode descobrir qual acontecimento, argumento ou pressão teria maior chance de mobilizar aquele grupo.",
    "legacy": true
  },
  {
    "id": "competency--enganacao--manipulacao",
    "type": "competency",
    "skillName": "Enganação",
    "name": "Manipulação",
    "description": "Você conhece técnicas deliberadas de construção de mentiras e controle de narrativas.",
    "uses": [
      {
        "name": "Construir Mentira",
        "text": "Com preparação, você cria uma história falsa estruturada e coerente. Realize um teste de Enganação durante a preparação; seu resultado pode ser utilizado posteriormente contra tentativas de encontrar contradições na história enquanto novas evidências não a comprometerem."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--enganacao--manipulacao--blefe--sustentar-mentira",
    "type": "specialization",
    "skillName": "Enganação",
    "competencyName": "Manipulação",
    "name": "Blefe",
    "ability": "Sustentar Mentira",
    "description": "Na primeira vez que uma mentira preparada através de [Construir Mentira] for diretamente questionada, você pode manter o resultado obtido durante sua preparação em vez de realizar um novo teste, desde que não tenham surgido evidências concretas contra ela.",
    "legacy": true
  },
  {
    "id": "specialization--enganacao--manipulacao--golpes--esquema",
    "type": "specialization",
    "skillName": "Enganação",
    "competencyName": "Manipulação",
    "name": "Golpes",
    "ability": "Esquema",
    "description": "Você pode preparar fraudes que dependam de múltiplas etapas, identidades, documentos ou participantes. Realize um teste de Enganação durante a preparação; seu resultado é utilizado contra tentativas de perceber inconsistências ou descobrir que o esquema é uma fraude enquanto sua estrutura permanecer intacta.",
    "legacy": true
  },
  {
    "id": "specialization--enganacao--manipulacao--jogos--viciar-jogo",
    "type": "specialization",
    "skillName": "Enganação",
    "competencyName": "Manipulação",
    "name": "Jogos",
    "ability": "Viciar Jogo",
    "description": "Quando utilizar [Trapacear] durante um jogo de azar ou competição, o +1d4 recebido pode ser aplicado a todos os seus testes diretamente relacionados àquela partida, em vez de apenas ao próximo. O benefício termina quando você falhar em um desses testes ou sua trapaça for descoberta.",
    "legacy": true
  },
  {
    "id": "competency--enganacao--disfarce",
    "type": "competency",
    "skillName": "Enganação",
    "name": "Disfarce",
    "description": "Você conhece técnicas destinadas a alterar sua aparência e assumir identidades falsas.",
    "uses": [
      {
        "name": "Disfarçar",
        "text": "Com recursos adequados, você modifica sua aparência para dificultar seu reconhecimento. Realize um teste de Enganação; o resultado é utilizado contra tentativas posteriores de reconhecê-lo através de sua aparência."
      }
    ],
    "specializationCount": 2,
    "legacy": true
  },
  {
    "id": "specialization--enganacao--disfarce--impostura--assumir-identidade",
    "type": "specialization",
    "skillName": "Enganação",
    "competencyName": "Disfarce",
    "name": "Impostura",
    "ability": "Assumir Identidade",
    "description": "Com materiais adequados, tempo de preparação e oportunidade de estudar o alvo, você pode assumir a aparência e imitar características de uma pessoa específica. Realize um teste de Enganação durante a preparação; seu resultado é utilizado contra tentativas de perceber inconsistências na impostura através de Sentidos ou Intuição, conforme aquilo que estiver sendo analisado.",
    "legacy": true
  },
  {
    "id": "specialization--enganacao--disfarce--identidade-falsa--criar-persona",
    "type": "specialization",
    "skillName": "Enganação",
    "competencyName": "Disfarce",
    "name": "Identidade Falsa",
    "ability": "Criar Persona",
    "description": "Você pode construir uma identidade fictícia completa, incluindo nome, história, profissão, hábitos e informações pessoais coerentes. Após preparar a persona, realize um teste de Enganação; seu resultado é utilizado contra tentativas de encontrar contradições nela durante interações comuns. A identidade não precisa corresponder a uma pessoa real.",
    "legacy": true
  },
  {
    "id": "competency--furtividade--infiltracao",
    "type": "competency",
    "skillName": "Furtividade",
    "name": "Infiltração",
    "description": "Você possui treinamento específico para atravessar áreas vigiadas, explorar pontos cegos e evitar sistemas de vigilância.",
    "uses": [
      {
        "name": "Infiltrar",
        "text": "Ao observar uma área protegida por tempo suficiente, você pode identificar rotas, pontos cegos, horários ou comportamentos de vigilância que facilitem sua entrada. Em um sucesso, o Mestre revela uma oportunidade de infiltração existente naquele local."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--furtividade--infiltracao--camuflagem--adaptar-camuflagem",
    "type": "specialization",
    "skillName": "Furtividade",
    "competencyName": "Infiltração",
    "name": "Camuflagem",
    "ability": "Adaptar Camuflagem",
    "description": "Com tempo e materiais adequados, você pode preparar sua aparência para um ambiente específico. Enquanto permanecer em um cenário compatível com essa camuflagem, reduza em um nível a Zona de Dificuldade dos testes de Furtividade realizados enquanto estiver utilizando cobertura ou permanecendo parado.",
    "legacy": true
  },
  {
    "id": "specialization--furtividade--infiltracao--espreitamento--perseguicao-discreta",
    "type": "specialization",
    "skillName": "Furtividade",
    "competencyName": "Infiltração",
    "name": "Espreitamento",
    "ability": "Perseguição Discreta",
    "description": "Ao [Espreitar] um alvo, você pode utilizar seu Deslocamento normal em vez de reduzi-lo pela metade, desde que permaneça em condições que permitam movimentação furtiva.",
    "legacy": true
  },
  {
    "id": "specialization--furtividade--infiltracao--movimento-silencioso--passos-fantasmas",
    "type": "specialization",
    "skillName": "Furtividade",
    "competencyName": "Infiltração",
    "name": "Movimento Silencioso",
    "ability": "Passos Fantasmas",
    "description": "Ruídos naturais provocados pelo seu deslocamento, como pisos rangendo, folhas, cascalho ou água rasa, não denunciam sua presença nem aumentam, por si só, a dificuldade dos seus testes de Furtividade. Fontes excepcionalmente barulhentas ainda podem fazê-lo normalmente.",
    "legacy": true
  },
  {
    "id": "competency--intimidacao--coercao",
    "type": "competency",
    "skillName": "Intimidação",
    "name": "Coerção",
    "description": "Você conhece métodos deliberados de pressão psicológica, sabendo explorar medo, insegurança e situações de vulnerabilidade para conseguir aquilo que deseja.",
    "uses": [
      {
        "name": "Explorar Fraqueza",
        "text": "Caso conheça um medo, vínculo, segredo ou outra vulnerabilidade relevante de alguém, você pode explorá-la durante uma tentativa de [Coagir], reduzindo a Zona de Dificuldade da Rolagem em um nível. A vulnerabilidade utilizada deve ser relevante para a ameaça realizada."
      }
    ],
    "specializationCount": 2,
    "legacy": true
  },
  {
    "id": "specialization--intimidacao--coercao--interrogatorio-hostil--quebrar-resistencia",
    "type": "specialization",
    "skillName": "Intimidação",
    "competencyName": "Coerção",
    "name": "Interrogatório Hostil",
    "ability": "Quebrar Resistência",
    "description": "Após obter sucesso em [Coagir] alguém durante um interrogatório, você pode realizar uma pergunta direta. Caso o alvo saiba a resposta e seja capaz de fornecê-la, ele não pode simplesmente permanecer em silêncio ou se recusar a responder, mas ainda pode mentir, omitir informações ou distorcer sua resposta.",
    "legacy": true
  },
  {
    "id": "specialization--intimidacao--coercao--ameaca-velada--subentendido",
    "type": "specialization",
    "skillName": "Intimidação",
    "competencyName": "Coerção",
    "name": "Ameaça Velada",
    "ability": "Subentendido",
    "description": "Você pode [Coagir] através de insinuações, contexto ou consequências implícitas, sem formular uma ameaça explícita. Para alguém que não compreenda a situação ou seu contexto, suas palavras podem parecer completamente inofensivas.",
    "legacy": true
  },
  {
    "id": "competency--intuicao--leitura-comportamental",
    "type": "competency",
    "skillName": "Intuição",
    "name": "Leitura Comportamental",
    "description": "Você possui experiência ou estudo voltado à análise consciente de padrões de comportamento.",
    "uses": [
      {
        "name": "Estabelecer Padrão",
        "text": "Após observar ou interagir com alguém por tempo suficiente, você pode identificar hábitos, reações recorrentes, preferências ou comportamentos característicos daquela pessoa. O tempo necessário depende da quantidade e da qualidade das interações disponíveis."
      },
      {
        "name": "Perceber Mudança",
        "text": "Caso já tenha estabelecido um padrão sobre alguém, você pode reconhecer quando seu comportamento foge significativamente do habitual, mesmo que não saiba imediatamente o motivo dessa mudança."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--intuicao--leitura-comportamental--mentiras--ler-a-mentira",
    "type": "specialization",
    "skillName": "Intuição",
    "competencyName": "Leitura Comportamental",
    "name": "Mentiras",
    "ability": "Ler a Mentira",
    "description": "Quando obtiver sucesso em [Perceber Mentira], você pode analisar como a pessoa construiu sua versão. Escolha uma opção: identificar qual informação ou parte da história ela parece estar tentando esconder, qual parte foi provavelmente inventada ou qual assunto ela está evitando abordar. Isso não revela automaticamente a verdade por trás da mentira. Em um Sucesso Extremo, escolha duas opções.",
    "legacy": true
  },
  {
    "id": "specialization--intuicao--leitura-comportamental--emocoes--identificar-gatilho",
    "type": "specialization",
    "skillName": "Intuição",
    "competencyName": "Leitura Comportamental",
    "name": "Emoções",
    "ability": "Identificar Gatilho",
    "description": "Após identificar uma emoção relevante através de [Interpretar Emoção], você pode tentar descobrir qual assunto, pessoa, objeto ou acontecimento presente parece estar provocando aquela reação.",
    "legacy": true
  },
  {
    "id": "specialization--intuicao--leitura-comportamental--psicologia--tracar-perfil",
    "type": "specialization",
    "skillName": "Intuição",
    "competencyName": "Leitura Comportamental",
    "name": "Psicologia",
    "ability": "Traçar Perfil",
    "description": "Após observar ou interagir com alguém por tempo suficiente, você pode construir um perfil comportamental. Em um sucesso, descubra uma motivação, medo, vínculo ou necessidade relevante daquela pessoa. Em um Sucesso Bom ou superior, descubra dois desses elementos.",
    "legacy": true
  },
  {
    "id": "competency--investigacao--criminalistica",
    "type": "competency",
    "skillName": "Investigação",
    "name": "Criminalística",
    "description": "Você conhece métodos técnicos de investigação criminal, preservação de evidências e reconstrução de acontecimentos.",
    "uses": [
      {
        "name": "Processar Cena",
        "text": "Ao investigar uma cena de crime ou violência, você aplica métodos criminalísticos para reconhecer vestígios relevantes, possíveis pontos de entrada ou saída e sinais de que a cena foi adulterada, limpa ou organizada deliberadamente. Quanto maior sua Margem de Sucesso, mais completa e precisa pode ser a reconstrução."
      },
      {
        "name": "Coletar Evidência",
        "text": "Com os materiais apropriados, você pode coletar, armazenar e preservar vestígios sem contaminá-los ou comprometer informações importantes."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--investigacao--criminalistica--vestigios--comparar-vestigios",
    "type": "specialization",
    "skillName": "Investigação",
    "competencyName": "Criminalística",
    "name": "Vestígios",
    "ability": "Comparar Vestígios",
    "description": "Você pode comparar duas ou mais evidências físicas, como sangue, fibras, impressões, resíduos ou marcas, para determinar se apresentam características compatíveis e se provavelmente possuem a mesma origem ou relação com o mesmo acontecimento.",
    "legacy": true
  },
  {
    "id": "specialization--investigacao--criminalistica--balistica--analise-balistica",
    "type": "specialization",
    "skillName": "Investigação",
    "competencyName": "Criminalística",
    "name": "Balística",
    "ability": "Análise Balística",
    "description": "A partir de projéteis, cápsulas, impactos ou ferimentos compatíveis, você pode reconstruir aspectos de um disparo, como trajetória, direção, distância aproximada e provável posição do atirador. Com evidências suficientes, também pode determinar se diferentes disparos provavelmente foram realizados pela mesma arma.",
    "legacy": true
  },
  {
    "id": "specialization--investigacao--criminalistica--entrevista-investigativa--reconstruir-depoimento",
    "type": "specialization",
    "skillName": "Investigação",
    "competencyName": "Criminalística",
    "name": "Entrevista Investigativa",
    "ability": "Reconstruir Depoimento",
    "description": "Ao conduzir uma entrevista com o objetivo de reconstruir acontecimentos, você pode utilizar Investigação no lugar da Perícia social normalmente exigida. Em vez de persuadir, intimidar ou manipular o alvo, você confronta respostas com horários, evidências e informações conhecidas para identificar contradições, lacunas e inconsistências no relato.",
    "legacy": true
  },
  {
    "id": "competency--linguistica--idiomas",
    "type": "competency",
    "skillName": "Linguística",
    "name": "Idiomas",
    "description": "Você possui formação voltada ao aprendizado e utilização prática de diferentes idiomas.",
    "uses": [
      {
        "name": "Comunicação Rudimentar",
        "text": "Após observar ou interagir suficientemente com um idioma desconhecido, você pode utilizar Linguística para compreender e construir frases simples através dele, utilizando padrões, vocabulário e estruturas que tenha assimilado. Conceitos complexos, técnicos ou abstratos continuam exigindo conhecimento adequado do idioma. A Zona de Dificuldade e a Margem Necessária dependem da complexidade da comunicação e do contato que você teve com o idioma."
      },
      {
        "name": "Assimilar Idioma",
        "text": "Você possui facilidade em internalizar vocabulário, pronúncia e estruturas linguísticas. Ao aprender um novo idioma através de Interlúdios, reduza pela metade a quantidade de cenas necessárias para adquirir sua Especialização, mínimo de uma."
      }
    ],
    "specializationCount": 1,
    "legacy": true
  },
  {
    "id": "specialization--linguistica--idiomas--idioma-especifico--fluencia",
    "type": "specialization",
    "skillName": "Linguística",
    "competencyName": "Idiomas",
    "name": "Idioma Específico",
    "ability": "Fluência",
    "description": "Escolha um idioma ao adquirir esta Especialização. Você consegue falar, compreender, ler e escrever normalmente nesse idioma sem necessidade de testes em situações comuns. Textos extremamente técnicos, arcaicos, codificados ou deliberadamente ambíguos ainda podem exigir testes de Linguística.",
    "legacy": true
  },
  {
    "id": "competency--linguistica--criptografia",
    "type": "competency",
    "skillName": "Linguística",
    "name": "Criptografia",
    "description": "Você conhece métodos utilizados para ocultar, codificar e recuperar informações através de cifras, códigos e padrões.",
    "uses": [
      {
        "name": "Criptoanalisar",
        "text": "Você analisa uma mensagem codificada para identificar padrões, sua estrutura e possíveis métodos utilizados em sua construção. Com informações ou amostras suficientes, pode tentar decifrá-la mesmo sem possuir a chave original. A dificuldade depende da complexidade do método, da quantidade de informação disponível e do conhecimento que você possui sobre sua construção."
      },
      {
        "name": "Codificar",
        "text": "Você cria uma cifra ou código para proteger uma mensagem. Faça um teste de Linguística durante sua criação; o resultado pode ser utilizado posteriormente contra tentativas de decifrar a mensagem sem possuir sua chave ou conhecer o método utilizado."
      }
    ],
    "specializationCount": 2,
    "legacy": true
  },
  {
    "id": "specialization--linguistica--criptografia--cifras--reconstruir-chave",
    "type": "specialization",
    "skillName": "Linguística",
    "competencyName": "Criptografia",
    "name": "Cifras",
    "ability": "Reconstruir Chave",
    "description": "Ao analisar diferentes mensagens produzidas pelo mesmo método de codificação, você pode identificar padrões recorrentes e tentar reconstruir sua chave ou lógica. Em caso de sucesso, você passa a compreender aquele método, podendo decifrar outras mensagens produzidas através da mesma chave ou estrutura enquanto ela permanecer inalterada.",
    "legacy": true
  },
  {
    "id": "specialization--linguistica--criptografia--esteganografia--mensagem-oculta",
    "type": "specialization",
    "skillName": "Linguística",
    "competencyName": "Criptografia",
    "name": "Esteganografia",
    "ability": "Mensagem Oculta",
    "description": "Você pode esconder uma mensagem dentro de um texto, imagem, símbolo, objeto ou outra forma aparentemente comum de informação. Faça um teste de Linguística ao ocultá-la; o resultado pode ser utilizado posteriormente contra tentativas de perceber que existe uma mensagem escondida. Uma vez descoberta, seu conteúdo ainda precisa ser interpretado ou decifrado normalmente.",
    "legacy": true
  },
  {
    "id": "competency--medicina--saude",
    "type": "competency",
    "skillName": "Medicina",
    "name": "Saúde",
    "description": "Você possui formação médica e conhecimento profissional sobre anatomia, fisiologia, doenças e tratamentos.",
    "uses": [
      {
        "name": "Tratamento Clínico",
        "text": "Você pode diagnosticar e tratar doenças, traumas e outras condições que exijam conhecimento médico profissional, determinando procedimentos, cuidados e acompanhamento adequados. A dificuldade depende da complexidade da condição e dos recursos disponíveis."
      },
      {
        "name": "Analisar Exame",
        "text": "Você interpreta exames, registros clínicos e sinais fisiológicos complexos para obter informações que não poderiam ser determinadas apenas pela observação direta do paciente."
      }
    ],
    "specializationCount": 5,
    "legacy": true
  },
  {
    "id": "specialization--medicina--saude--cirurgia--operar",
    "type": "specialization",
    "skillName": "Medicina",
    "competencyName": "Saúde",
    "name": "Cirurgia",
    "ability": "Operar",
    "description": "Com ferramentas, ambiente e tempo apropriados, você pode realizar procedimentos invasivos para tratar ferimentos, remover corpos estranhos, reparar estruturas internas ou realizar outras intervenções cirúrgicas complexas.",
    "legacy": true
  },
  {
    "id": "specialization--medicina--saude--patologia--analise-patologica",
    "type": "specialization",
    "skillName": "Medicina",
    "competencyName": "Saúde",
    "name": "Patologia",
    "ability": "Análise Patológica",
    "description": "Você examina tecidos, órgãos, amostras ou outros sinais biológicos para identificar alterações provocadas por doenças, degenerações e processos anormais no organismo.",
    "legacy": true
  },
  {
    "id": "specialization--medicina--saude--patologia--examinar-cadaver",
    "type": "specialization",
    "skillName": "Medicina",
    "competencyName": "Saúde",
    "name": "Patologia",
    "ability": "Examinar Cadáver",
    "description": "Você pode realizar uma análise médica de um cadáver para determinar sua provável causa e tempo aproximado de morte, além de identificar ferimentos, doenças e outras alterações relevantes para compreender as condições em que ela ocorreu.",
    "legacy": true
  },
  {
    "id": "specialization--medicina--saude--farmacologia--prescrever",
    "type": "specialization",
    "skillName": "Medicina",
    "competencyName": "Saúde",
    "name": "Farmacologia",
    "ability": "Prescrever",
    "description": "Você conhece os efeitos, doses, contraindicações e interações de medicamentos. Após avaliar uma condição, pode determinar quais medicamentos conhecidos são apropriados para tratá-la e reconhecer combinações potencialmente perigosas ou inadequadas.",
    "legacy": true
  },
  {
    "id": "specialization--medicina--saude--toxicologia--tratar-intoxicacao",
    "type": "specialization",
    "skillName": "Medicina",
    "competencyName": "Saúde",
    "name": "Toxicologia",
    "ability": "Tratar Intoxicação",
    "description": "Você pode identificar os efeitos de venenos, drogas e outras substâncias nocivas sobre o organismo e determinar métodos apropriados de tratamento, neutralização ou utilização de antídotos quando existirem.",
    "legacy": true
  },
  {
    "id": "competency--monstrologia--estudos-monstruosos",
    "type": "competency",
    "skillName": "Monstrologia",
    "name": "Estudos Monstruosos",
    "description": "Você possui estudo sistemático sobre criaturas anormais, seus padrões, origens e características, permitindo analisar seres desconhecidos além daquilo que pode ser deduzido apenas pela observação.",
    "uses": [
      {
        "name": "Comparar Espécime",
        "text": "Quando encontrar uma criatura desconhecida, você pode compará-la com registros e grupos previamente estudados para determinar possíveis relações, origens ou características compartilhadas. Quanto mais evidências e informações estiverem disponíveis, mais precisa pode ser sua análise."
      },
      {
        "name": "Registrar Criatura",
        "text": "Após estudar uma criatura, seus rastros ou restos por tempo suficiente, você pode produzir um registro sobre ela. Em encontros futuros com criaturas semelhantes, informações já confirmadas não precisam ser descobertas novamente através de Monstrologia."
      }
    ],
    "specializationCount": 4,
    "legacy": true
  },
  {
    "id": "specialization--monstrologia--estudos-monstruosos--abissais--conhecimento-abissal",
    "type": "specialization",
    "skillName": "Monstrologia",
    "competencyName": "Estudos Monstruosos",
    "name": "Abissais",
    "ability": "Conhecimento Abissal",
    "description": "Ao analisar criaturas originárias ou profundamente relacionadas ao Abismo, reduza em um nível a Zona de Dificuldade dos testes de Monstrologia. Além disso, você pode reconhecer características e padrões próprios de grupos abissais mesmo em criaturas que nunca encontrou antes.",
    "legacy": true
  },
  {
    "id": "specialization--monstrologia--estudos-monstruosos--espirituais--analisar-manifestacao",
    "type": "specialization",
    "skillName": "Monstrologia",
    "competencyName": "Estudos Monstruosos",
    "name": "Espirituais",
    "ability": "Analisar Manifestação",
    "description": "Você pode estudar criaturas incorpóreas, assombrações e entidades espirituais mesmo quando sua anatomia ou comportamento não puderem ser analisados por meios convencionais, identificando manifestações, vínculos ou condições relacionadas à sua existência.",
    "legacy": true
  },
  {
    "id": "specialization--monstrologia--estudos-monstruosos--bestiais--prever-comportamento",
    "type": "specialization",
    "skillName": "Monstrologia",
    "competencyName": "Estudos Monstruosos",
    "name": "Bestiais",
    "ability": "Prever Comportamento",
    "description": "Após observar suficientemente uma criatura guiada principalmente por instinto, você pode determinar sua reação provável diante de estímulos como ameaça, alimento, território, ferimento ou presença de outras criaturas.",
    "legacy": true
  },
  {
    "id": "specialization--monstrologia--estudos-monstruosos--anatomia-monstruosa--identificar-vulnerabilidade",
    "type": "specialization",
    "skillName": "Monstrologia",
    "competencyName": "Estudos Monstruosos",
    "name": "Anatomia Monstruosa",
    "ability": "Identificar Vulnerabilidade",
    "description": "Ao analisar a anatomia, estruturas corporais ou adaptações anormais de uma criatura, você pode identificar vulnerabilidades físicas plausíveis a partir das características observadas. A análise revela a natureza da vulnerabilidade e as condições necessárias para explorá-la, mas não concede benefícios ofensivos por si só.",
    "legacy": true
  },
  {
    "id": "competency--pilotagem--conducao",
    "type": "competency",
    "skillName": "Pilotagem",
    "name": "Condução",
    "description": "Você possui treinamento técnico para compreender o comportamento, limitações e operação de diferentes tipos de veículos.",
    "uses": [
      {
        "name": "Avaliar Veículo",
        "text": "Após conduzir ou examinar um veículo, você pode identificar características e problemas que afetem diretamente sua condução, como resposta dos controles, estabilidade, perda de desempenho ou danos capazes de comprometer sua pilotagem."
      },
      {
        "name": "Condução Técnica",
        "text": "Você pode tentar operar veículos com os quais não possui familiaridade, desde que consiga compreender seus controles e princípios de funcionamento. Veículos cuja operação exija formação específica ainda podem exigir uma Especialização apropriada."
      }
    ],
    "specializationCount": 5,
    "legacy": true
  },
  {
    "id": "specialization--pilotagem--conducao--carros--controle-automotivo",
    "type": "specialization",
    "skillName": "Pilotagem",
    "competencyName": "Condução",
    "name": "Carros",
    "ability": "Controle Automotivo",
    "description": "Você possui domínio técnico sobre a condução de automóveis. Ao realizar uma manobra que envolva perda deliberada de aderência, frenagem brusca, mudança repentina de direção ou controle do veículo em derrapagem, reduza em um nível a Zona de Dificuldade do teste de Pilotagem.",
    "legacy": true
  },
  {
    "id": "specialization--pilotagem--conducao--motocicletas--recuperar-controle",
    "type": "specialization",
    "skillName": "Pilotagem",
    "competencyName": "Condução",
    "name": "Motocicletas",
    "ability": "Recuperar Controle",
    "description": "Ao conduzir uma motocicleta, quando uma falha faria você cair ou perder seu controle, você pode realizar imediatamente um novo teste de Pilotagem para tentar permanecer montado e recuperar o controle. As demais consequências da falha original ainda podem ocorrer.",
    "legacy": true
  },
  {
    "id": "specialization--pilotagem--conducao--aeronaves--voo",
    "type": "specialization",
    "skillName": "Pilotagem",
    "competencyName": "Condução",
    "name": "Aeronaves",
    "ability": "Voo",
    "description": "Você possui treinamento necessário para operar aeronaves, podendo realizar procedimentos de decolagem, pouso, navegação aérea e manobras próprias de voo.",
    "legacy": true
  },
  {
    "id": "specialization--pilotagem--conducao--embarcacoes--navegacao-nautica",
    "type": "specialization",
    "skillName": "Pilotagem",
    "competencyName": "Condução",
    "name": "Embarcações",
    "ability": "Navegação Náutica",
    "description": "Você possui treinamento para operar embarcações e utilizar instrumentos, mapas e referências ambientais para planejar rotas, determinar sua posição e navegar mesmo sem referências terrestres visíveis.",
    "legacy": true
  },
  {
    "id": "specialization--pilotagem--conducao--veiculos-pesados--operacao-pesada",
    "type": "specialization",
    "skillName": "Pilotagem",
    "competencyName": "Condução",
    "name": "Veículos Pesados",
    "ability": "Operação Pesada",
    "description": "Você pode operar caminhões, veículos industriais, máquinas de grande porte e outros veículos que exijam controle especializado. O tamanho, peso ou inércia próprios desses veículos não aumentam por si só a Zona de Dificuldade dos seus testes de Pilotagem.",
    "legacy": true
  },
  {
    "id": "competency--religiao--teologia",
    "type": "competency",
    "skillName": "Religião",
    "name": "Teologia",
    "description": "Você possui estudo formal sobre sistemas religiosos, doutrinas, tradições e práticas espirituais.",
    "uses": [
      {
        "name": "Analisar Doutrina",
        "text": "Você interpreta textos, ensinamentos e estruturas religiosas complexas, identificando princípios, contradições, diferentes interpretações e relações entre doutrinas."
      },
      {
        "name": "Estudar Ritual",
        "text": "Você analisa a estrutura e os procedimentos de uma cerimônia religiosa para determinar sua finalidade, tradição de origem e os elementos, etapas ou condições necessários para sua realização."
      }
    ],
    "specializationCount": 4,
    "legacy": true
  },
  {
    "id": "specialization--religiao--teologia--mitologia--identificar-mito",
    "type": "specialization",
    "skillName": "Religião",
    "competencyName": "Teologia",
    "name": "Mitologia",
    "ability": "Identificar Mito",
    "description": "Você relaciona símbolos, criaturas, acontecimentos, objetos e personagens a narrativas mitológicas conhecidas. Quando encontrar algo diretamente relacionado a um mito conhecido, pode reconhecer suas referências e características associadas.",
    "legacy": true
  },
  {
    "id": "specialization--religiao--teologia--rituais--conduzir-ritual",
    "type": "specialization",
    "skillName": "Religião",
    "competencyName": "Teologia",
    "name": "Rituais",
    "ability": "Conduzir Ritual",
    "description": "Você pode executar corretamente cerimônias religiosas cujos procedimentos conheça. Caso o ritual exija componentes, condições ou etapas específicas, você sabe como incorporá-los corretamente à cerimônia.",
    "legacy": true
  },
  {
    "id": "specialization--religiao--teologia--cultos--analisar-culto",
    "type": "specialization",
    "skillName": "Religião",
    "competencyName": "Teologia",
    "name": "Cultos",
    "ability": "Analisar Culto",
    "description": "Você reconhece estruturas, códigos, práticas, símbolos e sinais utilizados por grupos religiosos fechados, secretos ou clandestinos. Ao estudar um culto, pode identificar padrões de organização, hierarquias e possíveis funções exercidas por seus membros.",
    "legacy": true
  },
  {
    "id": "specialization--religiao--teologia--teologia-comparada--comparar-tradicoes",
    "type": "specialization",
    "skillName": "Religião",
    "competencyName": "Teologia",
    "name": "Teologia Comparada",
    "ability": "Comparar Tradições",
    "description": "Ao analisar duas ou mais religiões, cultos ou tradições, você pode identificar influências, origens, princípios ou práticas compartilhadas entre elas, reconhecendo também onde suas interpretações divergem. Quando uma tradição desconhecida apresentar elementos claramente relacionados a outra que você conheça, essas relações podem ser utilizadas para deduzir informações sobre ela.",
    "legacy": true
  },
  {
    "id": "competency--sobrevivencia--vida-selvagem",
    "type": "competency",
    "skillName": "Sobrevivência",
    "name": "Vida Selvagem",
    "description": "Você possui conhecimento prático sobre sobrevivência utilizando diretamente os recursos e características do ambiente natural.",
    "uses": [
      {
        "name": "Explorar Ambiente",
        "text": "Você analisa um ambiente natural para identificar recursos disponíveis, perigos, condições favoráveis e características relevantes para sua sobrevivência."
      },
      {
        "name": "Improvisar",
        "text": "Você utiliza recursos encontrados no ambiente para produzir ferramentas, utensílios ou soluções simples para necessidades imediatas. A dificuldade depende dos recursos disponíveis e da complexidade daquilo que pretende produzir."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--sobrevivencia--vida-selvagem--rastreamento--ler-rastro",
    "type": "specialization",
    "skillName": "Sobrevivência",
    "competencyName": "Vida Selvagem",
    "name": "Rastreamento",
    "ability": "Ler Rastro",
    "description": "Ao obter um Sucesso Bom ou superior em [Rastrear], você também descobre uma informação adicional sobre aquilo que está seguindo, como quantidade, velocidade, estado físico ou tempo aproximado desde sua passagem.",
    "legacy": true
  },
  {
    "id": "specialization--sobrevivencia--vida-selvagem--ecologia--ler-ecossistema",
    "type": "specialization",
    "skillName": "Sobrevivência",
    "competencyName": "Vida Selvagem",
    "name": "Ecologia",
    "ability": "Ler Ecossistema",
    "description": "Você interpreta as relações entre fauna, flora, recursos e condições ambientais para identificar informações úteis à sobrevivência, como áreas provavelmente seguras, disponibilidade de recursos, presença incomum de predadores ou sinais de alterações recentes no ambiente.",
    "legacy": true
  },
  {
    "id": "specialization--sobrevivencia--vida-selvagem--forrageamento--coleta-eficiente",
    "type": "specialization",
    "skillName": "Sobrevivência",
    "competencyName": "Vida Selvagem",
    "name": "Forrageamento",
    "ability": "Coleta Eficiente",
    "description": "Ao obter sucesso em [Forragear], você consegue aproveitar melhor os recursos encontrados, obtendo uma quantidade ou qualidade maior quando o ambiente possuir recursos suficientes para isso.",
    "legacy": true
  },
  {
    "id": "competency--sobrevivencia--ambientes",
    "type": "competency",
    "skillName": "Sobrevivência",
    "name": "Ambientes",
    "description": "Você possui experiência em reconhecer e enfrentar condições ambientais capazes de dificultar a sobrevivência.",
    "uses": [
      {
        "name": "Adaptar-se",
        "text": "Após permanecer e se preparar adequadamente para um ambiente, você pode estabelecer uma rotina de sobrevivência, reconhecendo os equipamentos, recursos e precauções necessários para permanecer nele. Enquanto as condições se mantiverem estáveis, situações comuns daquele ambiente não exigem novos testes apenas para manter essa rotina."
      }
    ],
    "specializationCount": 4,
    "legacy": true
  },
  {
    "id": "specialization--sobrevivencia--ambientes--ambientes-extremos--preparacao-extrema",
    "type": "specialization",
    "skillName": "Sobrevivência",
    "competencyName": "Ambientes",
    "name": "Ambientes Extremos",
    "ability": "Preparação Extrema",
    "description": "Você sabe se preparar para condições ambientais particularmente severas, como frio ou calor intensos, grandes altitudes e outras situações em que exposição prolongada representa risco direto. Ao possuir equipamentos e recursos apropriados, condições previsíveis desse tipo não aumentam por si só a Zona de Dificuldade dos seus testes de Sobrevivência.",
    "legacy": true
  },
  {
    "id": "specialization--sobrevivencia--ambientes--regioes-urbanas--sobrevivencia-urbana",
    "type": "specialization",
    "skillName": "Sobrevivência",
    "competencyName": "Ambientes",
    "name": "Regiões Urbanas",
    "ability": "Sobrevivência Urbana",
    "description": "Você sabe utilizar estruturas, recursos descartados e características de áreas urbanas para encontrar abrigo, obter recursos e se orientar quando o objetivo for sobreviver utilizando aquilo que a cidade oferece.",
    "legacy": true
  },
  {
    "id": "specialization--sobrevivencia--ambientes--subterraneos--exploracao-subterranea",
    "type": "specialization",
    "skillName": "Sobrevivência",
    "competencyName": "Ambientes",
    "name": "Subterrâneos",
    "ability": "Exploração Subterrânea",
    "description": "Você reconhece riscos próprios de cavernas e ambientes subterrâneos, como instabilidade, passagens perigosas, alterações de ventilação e sinais de possíveis rotas, permitindo avaliar esses locais mesmo sem referências da superfície.",
    "legacy": true
  },
  {
    "id": "specialization--sobrevivencia--ambientes--viridis--desbravador-de-viridis",
    "type": "specialization",
    "skillName": "Sobrevivência",
    "competencyName": "Ambientes",
    "name": "Viridis",
    "ability": "Desbravador de Viridis",
    "description": "Você possui experiência prática com os ecossistemas anormais de Viridis, podendo reconhecer e tomar precauções contra perigos ambientais característicos da região. Reduza em um nível a Zona de Dificuldade dos testes de Sobrevivência diretamente relacionados a esses perigos.",
    "legacy": true
  },
  {
    "id": "competency--tatica--doutrina-militar",
    "type": "competency",
    "skillName": "Tática",
    "name": "Doutrina Militar",
    "description": "Você conhece métodos formais de combate, organização operacional e funcionamento de grupos armados.",
    "uses": [
      {
        "name": "Leitura Tática",
        "text": "Você reconhece formações, padrões de movimentação, procedimentos e métodos táticos utilizados por forças organizadas, podendo identificar como seus integrantes estão distribuídos, quais funções exercem e como estão coordenando suas ações."
      },
      {
        "name": "Avaliar Operação",
        "text": "Ao analisar um plano ou operação, você pode identificar problemas previsíveis em sua execução, como posicionamento inadequado, rotas ruins, falhas logísticas, ausência de contingências ou conflitos entre diferentes etapas. Margens de Sucesso maiores podem revelar problemas mais relevantes ou menos evidentes."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--tatica--doutrina-militar--estrategia--planejar-operacao",
    "type": "specialization",
    "skillName": "Tática",
    "competencyName": "Doutrina Militar",
    "name": "Estratégia",
    "ability": "Planejar Operação",
    "description": "Com tempo e informações suficientes, você pode realizar uma Rolagem de Tática para preparar uma operação futura. Em caso de sucesso, identifique uma ameaça, dificuldade ou necessidade previsível que possa ser preparada antecipadamente. Margens maiores podem revelar fatores adicionais ou menos evidentes.",
    "legacy": true
  },
  {
    "id": "specialization--tatica--doutrina-militar--logistica--prever-necessidade",
    "type": "specialization",
    "skillName": "Tática",
    "competencyName": "Doutrina Militar",
    "name": "Logística",
    "ability": "Prever Necessidade",
    "description": "Durante uma operação, missão ou deslocamento previamente planejado, uma vez por cena, quando surgir a necessidade de um suprimento, ferramenta ou equipamento mundano que poderia razoavelmente ter sido previsto durante a preparação, você pode declarar que incluiu aquele recurso no planejamento. O item deve ser compatível com os recursos disponíveis antes da operação e com aquilo que seria razoável transportar. Esse Uso não permite obter equipamentos raros, restritos ou cuja necessidade não pudesse ter sido antecipada.",
    "legacy": true
  },
  {
    "id": "specialization--tatica--doutrina-militar--armamentos--avaliar-arsenal",
    "type": "specialization",
    "skillName": "Tática",
    "competencyName": "Doutrina Militar",
    "name": "Armamentos",
    "ability": "Avaliar Arsenal",
    "description": "Você consegue identificar a função, características, limitações e aplicações táticas de armas e equipamentos militares que saiba reconhecer. Esse conhecimento não concede treinamento para utilizá-los.",
    "legacy": true
  },
  {
    "id": "competency--tecnologia--computacao",
    "type": "competency",
    "skillName": "Tecnologia",
    "name": "Computação",
    "description": "Você possui conhecimento sobre sistemas digitais, programação, redes e computadores.",
    "uses": [
      {
        "name": "Hackear",
        "text": "Você pode tentar invadir, contornar ou manipular sistemas digitais protegidos. A Zona de Dificuldade e a Margem Necessária dependem da segurança do sistema e dos recursos disponíveis."
      },
      {
        "name": "Analisar Sistema Digital",
        "text": "Você analisa a estrutura e o funcionamento de um sistema computacional para compreender seus componentes, permissões, processos e possíveis pontos problemáticos."
      }
    ],
    "specializationCount": 5,
    "legacy": true
  },
  {
    "id": "specialization--tecnologia--computacao--programacao--manipular-codigo",
    "type": "specialization",
    "skillName": "Tecnologia",
    "competencyName": "Computação",
    "name": "Programação",
    "ability": "Manipular Código",
    "description": "Você pode criar, modificar ou analisar softwares, scripts e algoritmos complexos, desde que possua acesso e recursos adequados.",
    "legacy": true
  },
  {
    "id": "specialization--tecnologia--computacao--ciberseguranca--explorar-vulnerabilidade",
    "type": "specialization",
    "skillName": "Tecnologia",
    "competencyName": "Computação",
    "name": "Cibersegurança",
    "ability": "Explorar Vulnerabilidade",
    "description": "Com acesso ou informações suficientes sobre um sistema, você pode procurar uma vulnerabilidade em sua segurança. Ao encontrá-la, determine qual camada ou proteção ela permite contornar; enquanto a vulnerabilidade permanecer válida, ela pode ser explorada sem precisar ser descoberta novamente.",
    "legacy": true
  },
  {
    "id": "specialization--tecnologia--computacao--ciberseguranca--plantar-backdoor",
    "type": "specialization",
    "skillName": "Tecnologia",
    "competencyName": "Computação",
    "name": "Cibersegurança",
    "ability": "Plantar Backdoor",
    "description": "Após obter acesso a um sistema através de [Hackear], você pode realizar outro teste de Tecnologia para estabelecer uma forma persistente de acessá-lo posteriormente. Alterações relevantes na segurança do sistema podem comprometer ou remover esse acesso.",
    "legacy": true
  },
  {
    "id": "specialization--tecnologia--computacao--redes--rastrear-rede",
    "type": "specialization",
    "skillName": "Tecnologia",
    "competencyName": "Computação",
    "name": "Redes",
    "ability": "Rastrear Rede",
    "description": "Você pode mapear dispositivos, conexões, rotas e fluxos de informação dentro de uma infraestrutura digital, identificando como seus diferentes pontos se comunicam.",
    "legacy": true
  },
  {
    "id": "specialization--tecnologia--computacao--hardware--intervencao-fisica",
    "type": "specialization",
    "skillName": "Tecnologia",
    "competencyName": "Computação",
    "name": "Hardware",
    "ability": "Intervenção Física",
    "description": "Você pode acessar e modificar diretamente os componentes físicos de um sistema computacional para alterar sua configuração, substituir componentes ou realizar intervenções que não seriam possíveis apenas através de software.",
    "legacy": true
  },
  {
    "id": "competency--tecnologia--engenharia",
    "type": "competency",
    "skillName": "Tecnologia",
    "name": "Engenharia",
    "description": "Você possui conhecimentos sobre construção, funcionamento e modificação de máquinas, dispositivos e estruturas artificiais.",
    "uses": [
      {
        "name": "Projetar",
        "text": "Com tempo e informações suficientes, você pode elaborar um projeto para construir ou modificar uma máquina, dispositivo ou estrutura dentro dos conhecimentos que possui. A complexidade do projeto determina os recursos, tempo e Margem Necessária."
      },
      {
        "name": "Modificar Equipamento",
        "text": "Com ferramentas e materiais adequados, você pode alterar deliberadamente o funcionamento de uma máquina ou dispositivo. Modificações mais complexas podem exigir planejamento, componentes específicos ou conhecimento especializado."
      }
    ],
    "specializationCount": 3,
    "legacy": true
  },
  {
    "id": "specialization--tecnologia--engenharia--eletronica--modificar-circuito",
    "type": "specialization",
    "skillName": "Tecnologia",
    "competencyName": "Engenharia",
    "name": "Eletrônica",
    "ability": "Modificar Circuito",
    "description": "Você pode analisar, reparar ou alterar circuitos e sistemas eletrônicos complexos, trabalhando diretamente com seus componentes e conexões.",
    "legacy": true
  },
  {
    "id": "specialization--tecnologia--engenharia--mecanica--modificar-mecanismo",
    "type": "specialization",
    "skillName": "Tecnologia",
    "competencyName": "Engenharia",
    "name": "Mecânica",
    "ability": "Modificar Mecanismo",
    "description": "Você pode analisar, reparar ou modificar motores, engrenagens, transmissões, sistemas hidráulicos e outros mecanismos físicos complexos.",
    "legacy": true
  },
  {
    "id": "specialization--tecnologia--engenharia--estruturas--analisar-estrutura",
    "type": "specialization",
    "skillName": "Tecnologia",
    "competencyName": "Engenharia",
    "name": "Estruturas",
    "ability": "Analisar Estrutura",
    "description": "Você pode analisar construções e estruturas artificiais para identificar sua estabilidade, distribuição de cargas, pontos de suporte e vulnerabilidades estruturais. Quando utilizar diretamente uma informação descoberta dessa forma em um teste relacionado à estrutura, reduza em um nível sua Zona de Dificuldade.",
    "legacy": true
  }
];
