/* Catálogo oficial consolidado fornecido por Salesky. Identificadores estáveis preservam as fichas. */
const OFFICIAL_SKILL_SEED = [
  {
    "id": "core:adestramento",
    "name": "Adestramento",
    "attribute": "POD",
    "description": "Adestramento representa sua capacidade de compreender, acalmar, cuidar e conduzir animais.",
    "uses": [
      {
        "name": "Entender Animal",
        "text": "Você observa a postura, vocalizações e comportamento de um animal para compreender aproximadamente seu estado, emoções, necessidades ou intenções."
      },
      {
        "name": "Acalmar Animal",
        "text": "Você tenta diminuir o medo, hostilidade ou agitação de um animal através da sua postura, aproximação e interação."
      },
      {
        "name": "Conduzir Animal",
        "text": "Você instrui um animal a realizar uma ação que ele já conhece ou foi treinado para fazer. Normalmente, um teste só é necessário quando houver alguma dificuldade, resistência ou circunstância que possa impedir o animal de obedecer."
      },
      {
        "name": "Cuidar de Animal",
        "text": "Você realiza cuidados básicos necessários ao bem-estar de um animal, podendo alimentá-lo, higienizá-lo, manejá-lo adequadamente ou reconhecer necessidades simples através de seu comportamento e condição."
      }
    ],
    "competencies": [
      {
        "name": "Manejo Animal",
        "description": "Você possui conhecimento técnico sobre comportamento, cuidado e treinamento animal, sendo capaz de reconhecer padrões comportamentais e desenvolver novos comandos através de condicionamento e prática.",
        "uses": [
          {
            "name": "Treinar",
            "text": "Durante Interlúdios ou outros períodos apropriados, você pode ensinar novos comandos, tarefas e comportamentos a um animal. O tempo e as condições necessárias dependem da complexidade do treinamento, da natureza do animal e daquilo que está sendo ensinado. O treinamento deve respeitar o Temperamento, as capacidades e, quando aplicável, a Árvore de Parceria da criatura. Esta Competência não substitui a construção de vínculos."
          },
          {
            "name": "Avaliar Animal",
            "text": "Você analisa o comportamento e a condição aparente de um animal para reconhecer sinais mais sutis de estresse, agressividade, condicionamento, maus-tratos, doença ou necessidades específicas. Esse Uso permite compreender aspectos relacionados ao comportamento e manejo do animal, mas não substitui conhecimentos médicos necessários para diagnosticar ou tratar ferimentos e doenças."
          }
        ],
        "specializations": [
          {
            "name": "Caninos",
            "ability": "Treinamento Canino",
            "text": "Você possui conhecimento aprofundado sobre o comportamento e treinamento de caninos. Reduza em um nível a Zona de Dificuldade de testes de Adestramento envolvendo seu manejo ou treinamento. Além disso, você pode treiná-los para desempenhar tarefas complexas, como rastreamento, guarda, busca, resgate ou identificação de odores.",
            "id": "specialization--adestramento--manejo-animal--caninos--treinamento-canino"
          },
          {
            "name": "Equinos",
            "ability": "Cavaleiro",
            "text": "Você possui experiência aprofundada no manejo e condução de equinos. Reduza em um nível a Zona de Dificuldade de testes de Adestramento realizados para conduzir ou controlar um equino enquanto estiver montado. Além disso, animais adequadamente treinados por você podem ser conduzidos em situações de perigo, perseguição ou grande agitação sem se assustarem automaticamente diante de movimentos bruscos, ruídos ou ameaças.",
            "id": "specialization--adestramento--manejo-animal--equinos--cavaleiro"
          },
          {
            "name": "Aves",
            "ability": "Falcoaria",
            "text": "Você domina técnicas de criação, treinamento e manejo de aves. Pode treiná-las para desempenhar tarefas como reconhecimento, busca, caça, entrega ou transporte de pequenos objetos. Aves treinadas por você também podem reconhecer e responder a comandos previamente ensinados a grandes distâncias, desde que sejam capazes de percebê-los.",
            "id": "specialization--adestramento--manejo-animal--aves--falcoaria"
          },
          {
            "name": "Fauna Selvagem",
            "ability": "Manejo Selvagem",
            "text": "Você compreende o comportamento de animais não domesticados e sabe como se aproximar deles sem depender das mesmas técnicas utilizadas com animais acostumados à presença humana. Você pode tentar manejar e treinar animais selvagens que normalmente não aceitariam treinamento ou comandos humanos, desde que sua natureza permita algum grau de condicionamento.",
            "id": "specialization--adestramento--manejo-animal--fauna-selvagem--manejo-selvagem"
          }
        ],
        "id": "competency--adestramento--manejo-animal"
      }
    ]
  },
  {
    "id": "core:alquimia",
    "name": "Alquimia",
    "attribute": "INT",
    "description": "Alquimia representa sua capacidade de identificar, coletar e manipular substâncias e componentes utilizados na produção de preparos alquímicos.",
    "uses": [
      {
        "name": "Identificar",
        "text": "Você analisa uma substância alquímica conhecida ou os efeitos produzidos por ela para reconhecer suas propriedades e riscos gerais. A quantidade e precisão das informações obtidas dependem daquilo que estiver disponível para análise."
      },
      {
        "name": "Coletar Componentes",
        "text": "Você extrai e preserva materiais de criaturas, plantas ou ambientes para que possam ser utilizados como componentes alquímicos. Esse Uso não permite, por si só, localizar ou reconhecer componentes cuja identificação dependa de outro conhecimento."
      },
      {
        "name": "Preparar",
        "text": "Você produz uma fórmula alquímica que conheça, desde que possua os componentes, equipamentos e tempo necessários para seu preparo."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Toxicologia",
            "ability": "Produzir Toxina",
            "text": "Você domina a preparação e manipulação de substâncias nocivas. Pode desenvolver e produzir venenos, sedativos e outros compostos destinados a prejudicar ou alterar as funções de um organismo. Além disso, pode tentar identificar toxinas desconhecidas e compreender suas propriedades gerais sem precisar conhecer previamente sua fórmula.",
            "id": "specialization--alquimia--preparacao-alquimica--toxicologia--produzir-toxina"
          },
          {
            "name": "Farmacologia",
            "ability": "Produzir Medicamento",
            "text": "Você domina a preparação de substâncias destinadas a interagir beneficamente com um organismo. Pode desenvolver e produzir medicamentos, estimulantes e outros compostos utilizados para auxiliar na recuperação, tratamento ou aprimoramento temporário de suas funções.",
            "id": "specialization--alquimia--preparacao-alquimica--farmacologia--produzir-medicamento"
          },
          {
            "name": "Explosivos",
            "ability": "Composto Reativo",
            "text": "Você domina a preparação e estabilização de compostos altamente reativos, podendo produzir substâncias capazes de gerar combustão, explosões ou outras reações violentas de maneira controlada. A potência e estabilidade do composto dependem da fórmula utilizada e dos componentes disponíveis.",
            "id": "specialization--alquimia--preparacao-alquimica--explosivos--composto-reativo"
          },
          {
            "name": "Extração",
            "ability": "Extrair Propriedade",
            "text": "Ao [Coletar Componentes] de uma criatura, planta ou material especial, você pode tentar preservar uma propriedade incomum presente em sua fonte. A propriedade deve ser passível de preservação através de processos alquímicos e pode ser posteriormente utilizada como componente de uma fórmula compatível.",
            "id": "specialization--alquimia--preparacao-alquimica--extracao--extrair-propriedade"
          }
        ],
        "id": "competency--alquimia--preparacao-alquimica"
      }
    ]
  },
  {
    "id": "core:arcanismo",
    "name": "Arcanismo",
    "attribute": "POD",
    "description": "Arcanismo representa sua capacidade de compreender, manipular e utilizar as forças sobrenaturais envolvidas na feitiçaria.",
    "uses": [
      {
        "name": "Identificar Afinidade",
        "text": "Você analisa a energia sobrenatural presente em um ser para tentar identificar sua Afinidade com Umbra, Lumen, Khaos, Éter ou Nexus."
      },
      {
        "name": "Identificar Feitiço",
        "text": "Você observa uma manifestação mágica ou seus efeitos para compreender sua natureza, função ou efeito geral."
      },
      {
        "name": "Analisar Artefato",
        "text": "Você examina um objeto sobrenatural para reconhecer a presença de magia e identificar propriedades mágicas evidentes."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Umbra",
            "ability": "Conhecimento de Umbra",
            "text": "Ao analisar manifestações diretamente relacionadas a Umbra, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
            "id": "specialization--arcanismo--arcanologia--umbra--conhecimento-de-umbra"
          },
          {
            "name": "Lumen",
            "ability": "Conhecimento de Lumen",
            "text": "Ao analisar manifestações diretamente relacionadas a Lumen, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
            "id": "specialization--arcanismo--arcanologia--lumen--conhecimento-de-lumen"
          },
          {
            "name": "Khaos",
            "ability": "Conhecimento de Khaos",
            "text": "Ao analisar manifestações diretamente relacionadas ao Khaos, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
            "id": "specialization--arcanismo--arcanologia--caos--conhecimento-de-caos"
          },
          {
            "name": "Éter",
            "ability": "Conhecimento de Éter",
            "text": "Ao analisar manifestações diretamente relacionadas ao Éter, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
            "id": "specialization--arcanismo--arcanologia--eter--conhecimento-de-eter"
          },
          {
            "name": "Nexus",
            "ability": "Conhecimento de Nexus",
            "text": "Ao analisar manifestações diretamente relacionadas a Nexus, reduza em um nível a Zona de Dificuldade do teste. Além disso, seu conhecimento especializado permite obter informações avançadas sobre seus fenômenos.",
            "id": "specialization--arcanismo--arcanologia--nexus--conhecimento-de-nexus"
          },
          {
            "name": "Artefatos",
            "ability": "Decifrar Artefato",
            "text": "Ao analisar um Artefato, você pode descobrir propriedades ocultas, condições de ativação, riscos ou possíveis formas de desativá-lo que não seriam reveladas através de uma análise comum.",
            "id": "specialization--arcanismo--arcanologia--artefatos--decifrar-artefato"
          }
        ],
        "id": "competency--arcanismo--arcanologia"
      }
    ]
  },
  {
    "id": "core:artes",
    "name": "Artes",
    "attribute": "POD",
    "description": "Artes representa sua capacidade de criar, interpretar e executar diferentes formas de expressão artística.",
    "uses": [
      {
        "name": "Atuar",
        "text": "Quando estiver interpretando conscientemente um papel, emoção ou personalidade, você pode utilizar Artes no lugar de Trapaça quando o engano depender diretamente da qualidade da sua atuação."
      },
      {
        "name": "Criar Obra",
        "text": "Você cria uma obra artística utilizando os recursos e o tempo apropriados, como um desenho, pintura, composição, texto, escultura ou outra forma de expressão. A Zona de Dificuldade depende da complexidade, qualidade pretendida e condições disponíveis durante a criação."
      },
      {
        "name": "Apresentar",
        "text": "Você realiza uma apresentação artística buscando entreter, emocionar ou impressionar aqueles que a presenciam. Quando obtiver a Margem Necessária, recebe +1d4 em testes sociais contra indivíduos positivamente influenciados pela apresentação durante o restante da cena. Apesar disso, falhas podem acarretar no efeito oposto."
      },
      {
        "name": "Analisar Obra",
        "text": "Você examina uma obra artística para reconhecer características perceptíveis de sua produção, como técnica, estilo, qualidade, materiais utilizados ou possíveis influências."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Música",
            "ability": "Domínio Musical",
            "text": "Você possui conhecimento aprofundado sobre teoria, composição e execução musical, sendo capaz de utilizar adequadamente instrumentos com os quais tenha familiaridade, além da própria voz. Você pode compor, adaptar ou improvisar músicas através de Artes, mesmo durante uma apresentação. Além disso, após ouvir atentamente uma melodia por tempo suficiente, consegue memorizá-la e reproduzi-la posteriormente sem precisar realizar um novo teste apenas para recordá-la.",
            "id": "specialization--artes--formacao-artistica--musica--dominio-musical"
          },
          {
            "name": "Teatro",
            "ability": "Personificação",
            "text": "Você domina técnicas de interpretação e construção de personagens, sendo capaz de desenvolver e sustentar uma identidade fictícia através da voz, postura, comportamento e maneirismos. Enquanto estiver interpretando essa identidade, pode utilizar Artes no lugar de Trapaça para sustentar sua personificação, inclusive durante interações prolongadas.",
            "id": "specialization--artes--formacao-artistica--teatro--personificacao"
          },
          {
            "name": "Artes Visuais",
            "ability": "Reprodução",
            "text": "Você domina técnicas de representação e reprodução visual. Após estudar adequadamente uma imagem, símbolo, assinatura ou obra visual, pode tentar reproduzi-la com grande precisão. Além disso, pode utilizar Artes no lugar de Crime quando uma falsificação depender principalmente de habilidade artística, como na reprodução de pinturas, selos, assinaturas ou símbolos.",
            "id": "specialization--artes--formacao-artistica--artes-visuais--reproducao"
          },
          {
            "name": "Literatura",
            "ability": "Retórica Escrita",
            "text": "Você domina técnicas de escrita capazes de transmitir ideias e provocar reações específicas através do texto. Quando uma tentativa de persuadir, enganar ou impressionar alguém ocorrer exclusivamente através de um texto escrito por você, pode utilizar Artes no lugar da Perícia normalmente utilizada.",
            "id": "specialization--artes--formacao-artistica--literatura--retorica-escrita"
          },
          {
            "name": "Dança",
            "ability": "Expressão Corporal",
            "text": "Você domina técnicas de expressão e comunicação através de movimentos corporais coreografados. Pode utilizar Artes no lugar de Destreza quando o objetivo principal de um movimento for sua execução estética ou performática. Além disso, pode realizar [Apresentar] através de uma performance exclusivamente corporal, sem depender de fala ou acompanhamento musical.",
            "id": "specialization--artes--formacao-artistica--danca--expressao-corporal"
          }
        ],
        "id": "competency--artes--formacao-artistica"
      }
    ]
  },
  {
    "id": "core:atletismo",
    "name": "Atletismo",
    "attribute": "FOR",
    "description": "Atletismo representa sua capacidade de aplicar força, condicionamento e potência corporal em atividades físicas.",
    "uses": [
      {
        "name": "Correr",
        "text": "Consumindo um Ato, seu Deslocamento naquele Turno aumenta num valor igual ao seu teste de Atletismo."
      },
      {
        "name": "Escalar",
        "text": "Você tenta se deslocar por uma superfície escalável. A distância percorrida depende da Margem de Sucesso obtida.\nParcial: 1/4 do Deslocamento.\nNormal: 1/2 do Deslocamento.\nBom: Deslocamento completo.\nExtremo: Deslocamento + 2Q."
      },
      {
        "name": "Nadar e Mergulhar",
        "text": "Você tenta se deslocar pela água. A distância percorrida depende da Margem de Sucesso obtida.\nParcial: 1/2 do Deslocamento.\nNormal: Deslocamento completo.\nBom: Deslocamento + 2Q.\nExtremo: Deslocamento + 4Q."
      },
      {
        "name": "Saltar",
        "text": "Durante seu Deslocamento, você pode realizar um salto horizontal ou vertical de FOR + 1d10Q. Em saltos verticais, reduza a distância pela metade. Condições adversas podem exigir um teste."
      },
      {
        "name": "Levantar",
        "text": "Você tenta erguer, mover ou sustentar um objeto. A Margem Necessária é determinada pelo peso e pelas condições da tentativa. Resultados superiores podem permitir maior peso ou duração. Uma Falha Crítica pode fazê-lo perder o controle do objeto e acarretar em ferimentos."
      },
      {
        "name": "Arremessar",
        "text": "Você arremessa um objeto que consiga segurar a uma distância de FOR + 1d8Q. Objetos pesados ou difíceis de manejar podem reduzir essa distância ou exigir um teste. Pontaria pode ser exigida para determinar a precisão. Arremessar não é, por si só, um Teste de Ataque."
      }
    ],
    "competencies": [
      {
        "name": "Condicionamento Atlético",
        "description": "Você possui treinamento físico para utilizar seu corpo de maneira eficiente durante esforços intensos.",
        "uses": [
          {
            "name": "Manter Ritmo",
            "text": "Durante atividades físicas prolongadas, você pode utilizar Atletismo no lugar de Fortitude quando a principal dificuldade estiver relacionada ao condicionamento físico, e não à resistência contra uma ameaça direta ao organismo."
          }
        ],
        "specializations": [
          {
            "name": "Corrida",
            "ability": "Arrancada",
            "text": "Uma vez por turno, ao utilizar [Correr], aumente em +2Q a distância final percorrida.",
            "id": "specialization--atletismo--condicionamento-atletico--corrida--arrancada"
          },
          {
            "name": "Escalada",
            "ability": "Escalada Técnica",
            "text": "Ao escalar superfícies que permitam o uso adequado de técnicas e apoios, reduza em um nível a Zona de Dificuldade do teste.",
            "id": "specialization--atletismo--condicionamento-atletico--escalada--escalada-tecnica"
          },
          {
            "name": "Natação",
            "ability": "Natação Técnica",
            "text": "Você pode utilizar seu Deslocamento normal para se mover nadando, sem precisar realizar um teste de Atletismo. Condições adversas ou tentativas de nadar além desse limite ainda podem exigir um teste de [Nadar e Mergulhar].",
            "id": "specialization--atletismo--condicionamento-atletico--natacao--natacao-tecnica"
          },
          {
            "name": "Salto",
            "ability": "Impulsão",
            "text": "Ao utilizar [Saltar], aumente em +2Q a distância obtida, em saltos verticais, aumente +2Q antes de aplicar a redução.",
            "id": "specialization--atletismo--condicionamento-atletico--salto--impulsao"
          },
          {
            "name": "Levantamento",
            "ability": "Força Aplicada",
            "text": "Ao tentar levantar, empurrar ou arrastar uma carga extrema, reduza em um nível a Zona de Dificuldade do teste.",
            "id": "specialization--atletismo--condicionamento-atletico--levantamento--forca-aplicada"
          }
        ],
        "id": "competency--atletismo--condicionamento-atletico"
      }
    ]
  },
  {
    "id": "core:ciencias",
    "name": "Ciências",
    "attribute": "INT",
    "description": "Ciências representa sua capacidade de compreender fenômenos através de observação, lógica, evidências e aplicação do método científico. Ela não representa domínio absoluto sobre todas as áreas acadêmicas, mas permite interpretar informações científicas gerais, formular hipóteses e reconhecer relações entre causas e efeitos.",
    "uses": [
      {
        "name": "Analisar Fenômeno",
        "text": "Você observa um fenômeno, material, ambiente ou acontecimento e utiliza conhecimentos científicos gerais para compreender o que provavelmente está acontecendo. Um sucesso pode revelar propriedades evidentes, comportamentos observáveis ou causas prováveis para aquilo que está sendo analisado."
      },
      {
        "name": "Método Científico",
        "text": "Você organiza informações, observações e evidências para determinar como uma hipótese poderia ser testada. Um sucesso pode revelar quais dados ainda precisam ser obtidos, quais variáveis devem ser controladas ou quais procedimentos permitiriam validar uma explicação."
      },
      {
        "name": "Comparar Evidências",
        "text": "Você compara amostras, registros, medições ou fenômenos para identificar padrões, semelhanças, diferenças e possíveis relações entre eles."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Matemática",
            "ability": "Modelagem",
            "text": "Você transforma conjuntos de dados em modelos capazes de revelar padrões, relações e tendências que não seriam evidentes apenas pela observação. Com informações suficientes, pode estimar resultados futuros, encontrar valores ausentes ou identificar anomalias.",
            "id": "specialization--ciencias--ciencias-exatas--matematica--modelagem"
          },
          {
            "name": "Matemática",
            "ability": "Otimização",
            "text": "Quando existirem diferentes maneiras mensuráveis de alcançar um mesmo objetivo, você pode determinar qual delas exige menos tempo, recursos, distância ou esforço, desde que possua dados suficientes para realizar a comparação.",
            "id": "specialization--ciencias--ciencias-exatas--matematica--otimizacao"
          },
          {
            "name": "Física",
            "ability": "Analisar Fenômeno Físico",
            "text": "Você compreende profundamente fenômenos envolvendo movimento, forças, energia, calor, pressão, eletricidade, ondas e outras propriedades físicas, podendo determinar como uma alteração específica afetaria seu comportamento.",
            "id": "specialization--ciencias--ciencias-exatas--fisica--analisar-fenomeno-fisico"
          },
          {
            "name": "Física",
            "ability": "Aplicação Física",
            "text": "Após analisar corretamente um fenômeno físico, você pode identificar uma forma prática de explorá-lo, como determinar onde aplicar força, qual suporte sustenta uma estrutura, qual trajetória um objeto seguirá ou qual posição oferece maior estabilidade. Quando outro teste seguir diretamente essa análise, o Mestre pode reduzir sua Zona de Dificuldade em um nível.",
            "id": "specialization--ciencias--ciencias-exatas--fisica--aplicacao-fisica"
          },
          {
            "name": "Química",
            "ability": "Analisar Composição",
            "text": "Com ferramentas ou condições adequadas, você identifica propriedades, componentes e características químicas de uma substância, incluindo inflamabilidade, corrosividade, toxicidade, reatividade ou outras propriedades.",
            "id": "specialization--ciencias--ciencias-exatas--quimica--analisar-composicao"
          },
          {
            "name": "Química",
            "ability": "Prever Reação",
            "text": "Quando conhecer os materiais envolvidos, você pode prever aproximadamente como reagirão entre si e determinar métodos plausíveis para provocar, impedir, neutralizar ou conter essa reação.",
            "id": "specialization--ciencias--ciencias-exatas--quimica--prever-reacao"
          },
          {
            "name": "Química",
            "ability": "Separar Composto",
            "text": "Com equipamentos e materiais apropriados, você pode isolar ou purificar componentes presentes em uma mistura comum. Esse Uso não permite reproduzir fórmulas ou propriedades sobrenaturais pertencentes à Alquimia.",
            "id": "specialization--ciencias--ciencias-exatas--quimica--separar-composto"
          }
        ],
        "id": "competency--ciencias--ciencias-exatas"
      },
      {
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
        "specializations": [
          {
            "name": "Biologia",
            "ability": "Analisar Organismo",
            "text": "Você estuda a estrutura e o funcionamento de seres vivos, identificando funções de órgãos, adaptações, necessidades biológicas e possíveis causas de anormalidades em organismos biologicamente compreensíveis.",
            "id": "specialization--ciencias--ciencias-naturais--biologia--analisar-organismo"
          },
          {
            "name": "Biologia",
            "ability": "Comparar Anatomia",
            "text": "Ao analisar um organismo desconhecido, você pode compará-lo com espécies conhecidas para deduzir a provável função de estruturas corporais, órgãos ou adaptações. Esse conhecimento pode ser aplicado junto de Medicina ou Monstrologia quando apropriado.",
            "id": "specialization--ciencias--ciencias-naturais--biologia--comparar-anatomia"
          },
          {
            "name": "Biologia",
            "ability": "Processo Biológico",
            "text": "Você determina como fatores como alimentação, reprodução, desenvolvimento, doenças ou alterações ambientais provavelmente afetariam um organismo ao longo do tempo.",
            "id": "specialization--ciencias--ciencias-naturais--biologia--processo-biologico"
          },
          {
            "name": "Botânica",
            "ability": "Analisar Flora",
            "text": "Você reconhece espécies vegetais, estruturas e ciclos de desenvolvimento, podendo determinar se uma planta é comum naquele ambiente, se apresenta alterações e quais partes possuem possíveis aplicações.",
            "id": "specialization--ciencias--ciencias-naturais--botanica--analisar-flora"
          },
          {
            "name": "Botânica",
            "ability": "Identificar Propriedade",
            "text": "Ao estudar uma planta, você pode descobrir propriedades relevantes como toxicidade, valor medicinal, capacidade nutritiva, inflamabilidade ou outras características naturais. Quando aplicável, esse conhecimento pode ser utilizado junto de Medicina, Sobrevivência ou Alquimia.",
            "id": "specialization--ciencias--ciencias-naturais--botanica--identificar-propriedade"
          },
          {
            "name": "Botânica",
            "ability": "Cultivo",
            "text": "Com condições e recursos adequados, você pode determinar como cultivar, preservar ou recuperar uma espécie vegetal, incluindo quais condições ambientais são necessárias para seu desenvolvimento.",
            "id": "specialization--ciencias--ciencias-naturais--botanica--cultivo"
          },
          {
            "name": "Zoologia",
            "ability": "Analisar Fauna",
            "text": "Você reconhece espécies animais e compreende sua anatomia, alimentação, reprodução e padrões naturais de comportamento. Pode deduzir características gerais de um animal mesmo sem ter encontrado aquela espécie anteriormente.",
            "id": "specialization--ciencias--ciencias-naturais--zoologia--analisar-fauna"
          },
          {
            "name": "Zoologia",
            "ability": "Prever Comportamento",
            "text": "Após observar um animal por tempo suficiente, você identifica sinais de territorialidade, medo, caça, proteção ou fuga e prevê seu comportamento provável diante de um estímulo natural.",
            "id": "specialization--ciencias--ciencias-naturais--zoologia--prever-comportamento"
          },
          {
            "name": "Zoologia",
            "ability": "Identificar Vestígio",
            "text": "Você reconhece animais através de pegadas, pelos, penas, fezes, marcas de alimentação, ninhos ou outros vestígios biológicos. Esse conhecimento pode ser aplicado junto de Sobrevivência para identificar aquilo que deixou um rastro.",
            "id": "specialization--ciencias--ciencias-naturais--zoologia--identificar-vestigio"
          },
          {
            "name": "Geologia",
            "ability": "Analisar Formação",
            "text": "Você identifica rochas, minerais, sedimentos e formações geológicas, determinando processos que provavelmente as produziram e reconhecendo elementos incomuns em sua composição.",
            "id": "specialization--ciencias--ciencias-naturais--geologia--analisar-formacao"
          },
          {
            "name": "Geologia",
            "ability": "Avaliar Terreno",
            "text": "Você identifica instabilidade, erosão, risco de deslizamento, cavidades, falhas ou outros perigos geológicos. Quando houver evidências suficientes, pode prever como determinada alteração afetaria o terreno.",
            "id": "specialization--ciencias--ciencias-naturais--geologia--avaliar-terreno"
          },
          {
            "name": "Geologia",
            "ability": "Prospectar",
            "text": "Você analisa terrenos e formações para determinar onde minerais, recursos subterrâneos, água ou outros materiais naturais possuem maior probabilidade de serem encontrados.",
            "id": "specialization--ciencias--ciencias-naturais--geologia--prospectar"
          }
        ],
        "id": "competency--ciencias--ciencias-naturais"
      }
    ]
  },
  {
    "id": "core:comercio",
    "name": "Comércio",
    "attribute": "INT",
    "description": "Comércio representa seu conhecimento sobre mercadorias, valores, mercados e práticas comerciais.",
    "uses": [
      {
        "name": "Avaliar",
        "text": "Você examina uma mercadoria para determinar seu valor comercial aproximado, qualidade e possíveis irregularidades capazes de afetar seu preço."
      },
      {
        "name": "Barganhar",
        "text": "Você utiliza seus conhecimentos comerciais para negociar preços e condições mais favoráveis durante uma transação, considerando o valor da mercadoria, sua disponibilidade e os interesses envolvidos."
      },
      {
        "name": "Analisar Mercado",
        "text": "Você analisa a atividade comercial de determinada região para identificar oportunidades, fornecedores, potenciais compradores e relações de oferta e demanda."
      }
    ],
    "competencies": [
      {
        "name": "Mercancia",
        "description": "Você possui conhecimentos aprofundados sobre práticas comerciais, avaliação de mercadorias, negociação e funcionamento de mercados.",
        "uses": [
          {
            "name": "Projeção Comercial",
            "text": "Você analisa uma atividade comercial para identificar seus custos, riscos, possíveis lucros e condições necessárias para que ela se torne rentável."
          },
          {
            "name": "Comparar Mercados",
            "text": "Você compara informações comerciais de diferentes regiões para identificar diferenças de preços, disponibilidade de recursos e oportunidades de compra, venda ou transporte de mercadorias."
          },
          {
            "name": "Negociar Valores",
            "text": "Ao negociar uma mercadoria, você pode realizar um teste de Comércio para reduzir seu preço de compra ou aumentar seu preço de venda em 5% por grau de sucesso obtido (Parcial 5%, Normal 10%, Bom 15%, Extremo 20%). Você pode realizar apenas uma tentativa por negociação, e a alteração deve respeitar as condições comerciais do vendedor ou comprador."
          }
        ],
        "specializations": [
          {
            "name": "Avaliação",
            "ability": "Olho de Mercador",
            "text": "Você é capaz de identificar características que influenciam significativamente o valor de uma mercadoria, como raridade, autenticidade, procedência e estado de conservação. Pode reconhecer objetos de valor excepcional que normalmente seriam confundidos com mercadorias comuns.",
            "id": "specialization--comercio--mercancia--avaliacao--olho-de-mercador"
          },
          {
            "name": "Negociação",
            "ability": "Contraproposta",
            "text": "Durante uma negociação comercial, você pode identificar quais condições adicionais, concessões ou propostas teriam maior probabilidade de fazer a outra parte aceitar um acordo mais favorável.",
            "id": "specialization--comercio--mercancia--negociacao--contraproposta"
          },
          {
            "name": "Mercados",
            "ability": "Rede Comercial",
            "text": "Você conhece métodos para localizar comerciantes, fornecedores e compradores especializados. Além disso, em estabelecimentos comerciais que já conhece, pode ter acesso a mercadorias de qualidade superior, itens de disponibilidade limitada e produtos que normalmente não são oferecidos ao público.",
            "id": "specialization--comercio--mercancia--mercados--rede-comercial"
          },
          {
            "name": "Administração",
            "ability": "Gestão Comercial",
            "text": "Você possui conhecimentos sobre administração de estabelecimentos, distribuição de recursos e organização de atividades comerciais. Pode identificar problemas operacionais, desperdícios e oportunidades de crescimento em um empreendimento.",
            "id": "specialization--comercio--mercancia--administracao--gestao-comercial"
          }
        ],
        "id": "competency--comercio--mercancia"
      }
    ]
  },
  {
    "id": "core:crime",
    "name": "Crime",
    "attribute": "AGI",
    "description": "Crime representa sua habilidade com atividades clandestinas, furtos, invasões e técnicas de ladinagem.",
    "uses": [
      {
        "name": "Arrombar",
        "text": "Você tenta superar uma fechadura, tranca ou mecanismo de segurança através de ferramentas ou manipulação. A Zona de Dificuldade depende da complexidade e das proteções do mecanismo."
      },
      {
        "name": "Furtar",
        "text": "Você retira discretamente um objeto da posse de alguém ou de um local observado sem ser percebido. Normalmente é resistido por Sentidos."
      },
      {
        "name": "Plantar",
        "text": "Você coloca discretamente um objeto em posse de alguém ou em determinado local sem ser percebido. Normalmente é resistido por Sentidos."
      },
      {
        "name": "Sabotar",
        "text": "Você interfere no funcionamento de um objeto, mecanismo ou equipamento para comprometê-lo ou alterar seu funcionamento. Para realizar a sabotagem sem ser percebido, você deve utilizar Crime em conjunto com Furtividade."
      }
    ],
    "competencies": [
      {
        "name": "Segurança",
        "description": "Você conhece mecanismos de proteção, fechaduras e técnicas de invasão física.",
        "uses": [
          {
            "name": "Contornar Segurança",
            "text": "Você analisa um sistema físico de proteção para identificar vulnerabilidades, rotas alternativas ou métodos plausíveis de superá-lo."
          }
        ],
        "specializations": [
          {
            "name": "Fechaduras",
            "ability": "Arrombamento Avançado",
            "text": "Você pode tentar superar cofres, fechaduras profissionais e outros mecanismos de travamento que normalmente exigiriam conhecimento especializado. Ao utilizar [Arrombar] contra uma fechadura, reduza sua Zona de Dificuldade em um nível.",
            "id": "specialization--crime--seguranca--fechaduras--arrombamento-avancado"
          },
          {
            "name": "Alarmes",
            "ability": "Neutralizar Alarme",
            "text": "Você consegue identificar e tentar neutralizar mecanismos físicos de detecção ou alarme sem acioná-los.",
            "id": "specialization--crime--seguranca--alarmes--neutralizar-alarme"
          },
          {
            "name": "Alarmes",
            "ability": "Mapear Detecção",
            "text": "Você analisa sensores, gatilhos e mecanismos de detecção para determinar sua área de cobertura, pontos cegos e quais ações provavelmente os acionariam.",
            "id": "specialization--crime--seguranca--alarmes--mapear-deteccao"
          }
        ],
        "id": "competency--crime--seguranca"
      },
      {
        "name": "Submundo",
        "description": "Você conhece práticas, códigos, organizações e métodos comuns do meio criminoso, sabendo como operar e buscar recursos dentro dele.",
        "uses": [
          {
            "name": "Contatos Criminosos",
            "text": "Você pode tentar localizar pessoas, serviços, informações ou mercadorias através do submundo. A disponibilidade e a dificuldade dependem da presença e do acesso ao meio criminoso na região."
          }
        ],
        "specializations": [
          {
            "name": "Contrabando",
            "ability": "Rota Clandestina",
            "text": "Você consegue planejar formas de transportar ou ocultar materiais evitando fiscalizações, inspeções e controles comuns.",
            "id": "specialization--crime--submundo--contrabando--rota-clandestina"
          },
          {
            "name": "Mercado Ilegal",
            "ability": "Mercado Negro",
            "text": "Você consegue estimar o valor, a origem e a disponibilidade de produtos ilegais, além de saber onde procurar possíveis compradores ou vendedores.",
            "id": "specialization--crime--submundo--mercado-ilegal--mercado-negro"
          },
          {
            "name": "Furto",
            "ability": "Mãos Criminosas",
            "text": "Ao utilizar [Furtar] ou [Plantar] diretamente em outro ser, você recebe +1d4. O resultado desse dado é somado ao valor do seu teste.",
            "id": "specialization--crime--submundo--furto--maos-criminosas"
          }
        ],
        "id": "competency--crime--submundo"
      }
    ]
  },
  {
    "id": "core:acrobacia",
    "name": "Destreza",
    "attribute": "AGI",
    "description": "Destreza representa seu equilíbrio, flexibilidade, coordenação motora e capacidade de realizar movimentos precisos, delicados ou complexos.",
    "uses": [
      {
        "name": "Correr",
        "text": "Consumindo um Ato, seu Deslocamento naquele Turno aumenta num valor igual ao seu teste de Destreza."
      },
      {
        "name": "Amortecer Queda",
        "text": "Você se posiciona corretamente durante uma queda para reduzir o impacto. Em caso de sucesso, reduz o dano pela metade."
      },
      {
        "name": "Equilibrar",
        "text": "Você atravessa superfícies estreitas, instáveis, escorregadias ou em movimento sem perder o equilíbrio."
      },
      {
        "name": "Levantar Rapidamente",
        "text": "Durante seu Turno, você pode tentar abandonar a condição Caído utilizando metade do seu Deslocamento, sem consumir um Ato. Em caso de falha, permanece Caído. Você pode realizar uma tentativa por Turno."
      },
      {
        "name": "Escapar",
        "text": "Você utiliza sua flexibilidade e coordenação corporal para escapar de amarras, espaços apertados ou outras contenções apropriadas, como uma Manobra de Combate."
      },
      {
        "name": "Destreza Manual",
        "text": "Você realiza ações que exigem precisão manual, como manipular mecanismos pequenos, executar truques manuais, montar componentes delicados ou pegar e manusear objetos com precisão."
      }
    ],
    "competencies": [
      {
        "name": "Domínio Acrobático",
        "description": "Você possui treinamento avançado em técnicas de movimentação e controle corporal, sabendo utilizar seu próprio corpo e os elementos ao seu redor para realizar movimentos acrobáticos de maneira eficiente.",
        "uses": [
          {
            "name": "Percurso Acrobático",
            "text": "Você pode atravessar obstáculos, mobiliários e outros elementos apropriados do cenário como parte do seu deslocamento, sem precisar interrompê-lo para realizar a manobra."
          }
        ],
        "specializations": [
          {
            "name": "Parkour",
            "ability": "Corrida Livre",
            "text": "Você domina técnicas de transposição de obstáculos e movimentação pelo ambiente. Durante seu deslocamento, pode utilizar paredes, obstáculos e estruturas para alcançar posições que normalmente exigiriam uma rota mais longa ou outra forma de movimentação.",
            "id": "specialization--acrobacia--dominio-acrobatico--parkour--corrida-livre"
          },
          {
            "name": "Ginástica",
            "ability": "Movimento Preciso",
            "text": "Você domina movimentos que exigem grande coordenação, equilíbrio e precisão corporal. Quando realizar um teste de Destreza envolvendo saltos, giros, aterrissagens, equilíbrio ou outros movimentos acrobáticos complexos, reduza a Zona de Dificuldade em um nível. Além disso, uma vez por turno, você pode combinar dois desses movimentos em um único teste de Destreza, desde que façam parte da mesma ação.",
            "id": "specialization--acrobacia--dominio-acrobatico--ginastica--movimento-preciso"
          },
          {
            "name": "Contorcionismo",
            "ability": "Corpo Flexível",
            "text": "Você possui domínio excepcional sobre a flexibilidade e os limites de movimentação do próprio corpo. Pode atravessar espaços extremamente estreitos e tentar escapar de contenções que normalmente impossibilitariam uma tentativa. Além disso, reduza em um nível a Zona de Dificuldade de testes de Destreza que dependam principalmente da sua flexibilidade corporal.",
            "id": "specialization--acrobacia--dominio-acrobatico--contorcionismo--corpo-flexivel"
          }
        ],
        "id": "competency--acrobacia--dominio-acrobatico"
      },
      {
        "name": "Domínio Manual",
        "description": "Você possui controle refinado sobre os movimentos das suas mãos e dedos, sendo capaz de executar tarefas que exigem precisão, coordenação e independência motora excepcionais.",
        "uses": [
          {
            "name": "Manipulação Delicada",
            "text": "Você pode realizar manipulações que normalmente exigiriam instrumentos de precisão utilizando apenas suas mãos, desde que a tarefa seja fisicamente possível e não dependa de conhecimentos técnicos específicos."
          }
        ],
        "specializations": [
          {
            "name": "Prestidigitação",
            "ability": "Mãos Ligeiras",
            "text": "Você domina truques manuais, movimentos dissimulados e técnicas de manipulação discretas. Pode utilizar Destreza no lugar de Trapaça quando o engano depender exclusivamente da velocidade ou precisão dos movimentos de suas mãos. Esses testes normalmente são resistidos por Sentidos.",
            "id": "specialization--acrobacia--dominio-manual--prestidigitacao--maos-ligeiras"
          },
          {
            "name": "Precisão Manual",
            "ability": "Mãos Firmes",
            "text": "Você possui controle excepcional sobre a estabilidade e precisão de suas mãos. Reduza em um nível a Zona de Dificuldade de testes que dependam principalmente da precisão manual, podendo aplicar esse benefício a outras Perícias quando pertinente.",
            "id": "specialization--acrobacia--dominio-manual--precisao-manual--maos-firmes"
          },
          {
            "name": "Ambidestria",
            "ability": "Mãos Independentes",
            "text": "Você possui domínio equivalente sobre ambas as mãos e é capaz de realizar duas manipulações manuais distintas simultaneamente, utilizando um único teste quando necessário. Essa habilidade não concede Atos, Ataques ou Conjurações adicionais.",
            "id": "specialization--acrobacia--dominio-manual--ambidestria--maos-independentes"
          }
        ],
        "id": "competency--acrobacia--dominio-manual"
      }
    ]
  },
  {
    "id": "core:erudicao",
    "name": "Erudição",
    "attribute": "INT",
    "description": "Erudição representa seu repertório de conhecimentos gerais sobre história, geografia, culturas, sociedades e acontecimentos contemporâneos.",
    "uses": [
      {
        "name": "Conhecimento Geral",
        "text": "Você utiliza seus conhecimentos para obter informações sobre acontecimentos, personalidades, organizações, culturas, regiões, costumes ou outros assuntos de natureza geral."
      },
      {
        "name": "Contextualizar",
        "text": "Você utiliza seus conhecimentos para estabelecer relações entre informações, acontecimentos, objetos ou registros, identificando sua possível origem, importância ou contexto histórico e sociocultural."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Política",
            "ability": "Ler Jogo de Poder",
            "text": "Você identifica interesses, alianças, rivalidades e relações de dependência entre figuras ou grupos políticos. Em um Sucesso Bom ou superior, o Mestre também revela qual mudança, apoio ou perda provavelmente alteraria o equilíbrio de poder naquele cenário.",
            "id": "specialization--erudicao--humanidades--politica--ler-jogo-de-poder"
          },
          {
            "name": "Direito",
            "ability": "Interpretar Norma",
            "text": "Você pode analisar leis, contratos, regulamentos e procedimentos para determinar direitos, obrigações, brechas ou consequências legais relevantes. Quando existir uma forma legítima de alcançar determinado objetivo através das regras existentes, um Sucesso Normal ou superior pode identificá-la.",
            "id": "specialization--erudicao--humanidades--direito--interpretar-norma"
          },
          {
            "name": "Sociologia",
            "ability": "Analisar Dinâmica Social",
            "text": "Ao observar uma comunidade, organização ou multidão, você pode identificar tensões, divisões, valores dominantes e fatores capazes de alterar seu comportamento coletivo. Em um Sucesso Bom ou superior, pode descobrir qual acontecimento, argumento ou pressão teria maior chance de mobilizar aquele grupo.",
            "id": "specialization--erudicao--humanidades--sociologia--analisar-dinamica-social"
          }
        ],
        "id": "competency--erudicao--humanidades"
      },
      {
        "name": "Estudos Históricos e Geográficos",
        "description": "Você possui conhecimentos aprofundados sobre acontecimentos históricos, civilizações, territórios e as transformações sofridas pelo mundo ao longo do tempo.",
        "uses": [
          {
            "name": "Reconstruir Contexto",
            "text": "Através de registros, objetos, relatos ou estruturas antigas, você pode determinar a provável época, civilização ou contexto histórico ao qual pertencem."
          },
          {
            "name": "Relacionar Registros",
            "text": "Você compara diferentes registros históricos ou geográficos para identificar inconsistências, períodos ausentes, alterações territoriais ou possíveis relações entre acontecimentos."
          }
        ],
        "specializations": [
          {
            "name": "História",
            "ability": "Cronologia",
            "text": "Você consegue estabelecer relações entre acontecimentos históricos, reconhecendo suas possíveis causas, consequências e influências sobre o presente. Pode identificar informações historicamente incompatíveis ou acontecimentos deslocados de seu contexto original.",
            "id": "specialization--erudicao--estudos-historicos-e-geograficos--historia--cronologia"
          },
          {
            "name": "Geografia",
            "ability": "Cartografia",
            "text": "Você interpreta e elabora mapas, reconhece características territoriais e identifica possíveis relações entre fronteiras, regiões, formações naturais e assentamentos. Mapas incompletos podem fornecer informações adicionais através de seus conhecimentos geográficos.",
            "id": "specialization--erudicao--estudos-historicos-e-geograficos--geografia--cartografia"
          },
          {
            "name": "Arqueologia",
            "ability": "Vestígios do Passado",
            "text": "Ao examinar ruínas, artefatos ou vestígios de antigas civilizações, você pode identificar características de seus costumes, técnicas, organização social e atividades realizadas naquele local, desde que existam evidências suficientes.",
            "id": "specialization--erudicao--estudos-historicos-e-geograficos--arqueologia--vestigios-do-passado"
          }
        ],
        "id": "competency--erudicao--estudos-historicos-e-geograficos"
      }
    ]
  },
  {
    "id": "core:fortitude",
    "name": "Fortitude",
    "attribute": "CON",
    "description": "Fortitude representa a resistência do seu organismo contra dor, exaustão, doenças, venenos e outras condições capazes de comprometer fisicamente seu corpo.",
    "uses": [
      {
        "name": "Resistir",
        "text": "Você utiliza Fortitude sempre que seu corpo precisa suportar ou superar uma condição física adversa, como dor intensa, venenos, doenças, exaustão, privação, falta de ar, temperaturas extremas ou outros efeitos que ameacem diretamente seu organismo. A Zona de Dificuldade, a Margem Necessária e as consequências de uma falha dependem da fonte do efeito."
      }
    ],
    "competencies": []
  },
  {
    "id": "core:furtividade",
    "name": "Furtividade",
    "attribute": "AGI",
    "description": "Furtividade representa sua capacidade de esconder sua presença, mover-se silenciosamente e evitar ser percebido.",
    "uses": [
      {
        "name": "Ocultar Presença",
        "text": "Você tenta permanecer despercebido utilizando cobertura, silêncio, iluminação, camuflagem ou outros elementos disponíveis no ambiente. Seu teste normalmente é resistido por Sentidos de quem possuir a possibilidade de percebê-lo."
      },
      {
        "name": "Espreitar",
        "text": "Você segue ou observa um alvo sem revelar sua presença. Enquanto estiver Espreitando, o mesmo resultado de Furtividade pode ser mantido; um novo teste é necessário caso a situação mude de forma significativa ou o alvo passe a procurar ativamente por você."
      }
    ],
    "competencies": [
      {
        "name": "Infiltração",
        "description": "Você possui treinamento específico para atravessar áreas vigiadas, explorar pontos cegos e evitar sistemas de vigilância.",
        "uses": [
          {
            "name": "Infiltrar",
            "text": "Ao observar uma área protegida por tempo suficiente, você pode identificar rotas, pontos cegos, horários ou comportamentos de vigilância que facilitem sua entrada. Em um sucesso, o Mestre revela uma oportunidade de infiltração existente naquele local."
          }
        ],
        "specializations": [
          {
            "name": "Camuflagem",
            "ability": "Adaptar Camuflagem",
            "text": "Com tempo e materiais adequados, você pode preparar sua aparência para um ambiente específico. Enquanto permanecer em um cenário compatível com essa camuflagem, reduza em um nível a Zona de Dificuldade dos testes de Furtividade realizados enquanto estiver utilizando cobertura ou permanecendo parado.",
            "id": "specialization--furtividade--infiltracao--camuflagem--adaptar-camuflagem"
          },
          {
            "name": "Espreitamento",
            "ability": "Perseguição Discreta",
            "text": "Ao [Espreitar] um alvo, você pode utilizar seu Deslocamento normal em vez de reduzi-lo pela metade, desde que permaneça em condições que permitam movimentação furtiva.",
            "id": "specialization--furtividade--infiltracao--espreitamento--perseguicao-discreta"
          },
          {
            "name": "Movimento Silencioso",
            "ability": "Passos Fantasmas",
            "text": "Ruídos naturais provocados pelo seu deslocamento, como pisos rangendo, folhas, cascalho ou água rasa, não denunciam sua presença nem aumentam, por si só, a dificuldade dos seus testes de Furtividade. Fontes excepcionalmente barulhentas ainda podem fazê-lo normalmente.",
            "id": "specialization--furtividade--infiltracao--movimento-silencioso--passos-fantasmas"
          }
        ],
        "id": "competency--furtividade--infiltracao"
      }
    ]
  },
  {
    "id": "core:intimidacao",
    "name": "Intimidação",
    "attribute": "POD",
    "description": "Intimidação representa sua capacidade de provocar medo, pressão ou submissão através de presença, palavras ou comportamento.",
    "uses": [
      {
        "name": "Coagir",
        "text": "Você utiliza ameaças, violência, pressão ou medo para tentar fazer alguém cooperar, recuar, entregar uma informação ou realizar determinada ação. A ameaça deve ser crível e capaz de influenciar o alvo naquela situação. Normalmente é resistido por Vontade."
      },
      {
        "name": "Impor Presença",
        "text": "Você utiliza postura, reputação ou demonstração de autoridade para intimidar alguém sem necessariamente exigir algo diretamente. Em caso de sucesso, o alvo pode hesitar em confrontá-lo, aproximar-se ou agir de maneira hostil enquanto sua presença continuar relevante. Normalmente é resistido por Vontade."
      }
    ],
    "competencies": [
      {
        "name": "Coerção",
        "description": "Você conhece métodos deliberados de pressão psicológica, sabendo explorar medo, insegurança e situações de vulnerabilidade para conseguir aquilo que deseja.",
        "uses": [
          {
            "name": "Explorar Fraqueza",
            "text": "Caso conheça um medo, vínculo, segredo ou outra vulnerabilidade relevante de alguém, você pode explorá-la durante uma tentativa de [Coagir], reduzindo a Zona de Dificuldade da Rolagem em um nível. A vulnerabilidade utilizada deve ser relevante para a ameaça realizada."
          }
        ],
        "specializations": [
          {
            "name": "Interrogatório Hostil",
            "ability": "Quebrar Resistência",
            "text": "Após obter sucesso em [Coagir] alguém durante um interrogatório, você pode realizar uma pergunta direta. Caso o alvo saiba a resposta e seja capaz de fornecê-la, ele não pode simplesmente permanecer em silêncio ou se recusar a responder, mas ainda pode mentir, omitir informações ou distorcer sua resposta.",
            "id": "specialization--intimidacao--coercao--interrogatorio-hostil--quebrar-resistencia"
          },
          {
            "name": "Ameaça Velada",
            "ability": "Subentendido",
            "text": "Você pode [Coagir] através de insinuações, contexto ou consequências implícitas, sem formular uma ameaça explícita. Para alguém que não compreenda a situação ou seu contexto, suas palavras podem parecer completamente inofensivas.",
            "id": "specialization--intimidacao--coercao--ameaca-velada--subentendido"
          }
        ],
        "id": "competency--intimidacao--coercao"
      }
    ]
  },
  {
    "id": "core:intuicao",
    "name": "Intuição",
    "attribute": "POD",
    "description": "Intuição representa sua capacidade de interpretar comportamentos, emoções e intenções através da forma como alguém fala, age e reage.",
    "uses": [
      {
        "name": "Perceber Mentira",
        "text": "Você tenta identificar se alguém está escondendo, distorcendo ou inventando informações durante uma interação. Um sucesso indica que algo naquela fala parece falso, mas não revela automaticamente qual é a verdade. Quando a mentira for utilizada para convencer através da comunicação, o teste normalmente é realizado contra Lábia."
      },
      {
        "name": "Ler Intenções",
        "text": "Você tenta compreender a intenção imediata de alguém através de seu comportamento, como perceber se pretende atacar, fugir, negociar, enganar ou tomar alguma atitude semelhante. Geralmente é um teste contra Trapaça caso o alvo esteja tentando ocultar suas intenções."
      },
      {
        "name": "Interpretar Emoção",
        "text": "Você identifica o estado emocional predominante de alguém, como medo, raiva, ansiedade, culpa ou entusiasmo. Caso o alvo esteja deliberadamente escondendo suas emoções, o teste geralmente é realizado contra Trapaça."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Mentiras",
            "ability": "Ler a Mentira",
            "text": "Quando obtiver sucesso em [Perceber Mentira], você pode analisar como a pessoa construiu sua versão. Escolha uma opção: identificar qual informação ou parte da história ela parece estar tentando esconder, qual parte foi provavelmente inventada ou qual assunto ela está evitando abordar. Isso não revela automaticamente a verdade por trás da mentira. Em um Sucesso Extremo, escolha duas opções.",
            "id": "specialization--intuicao--leitura-comportamental--mentiras--ler-a-mentira"
          },
          {
            "name": "Emoções",
            "ability": "Identificar Gatilho",
            "text": "Após identificar uma emoção relevante através de [Interpretar Emoção], você pode tentar descobrir qual assunto, pessoa, objeto ou acontecimento presente parece estar provocando aquela reação.",
            "id": "specialization--intuicao--leitura-comportamental--emocoes--identificar-gatilho"
          },
          {
            "name": "Psicologia",
            "ability": "Traçar Perfil",
            "text": "Após observar ou interagir com alguém por tempo suficiente, você pode construir um perfil comportamental. Em um sucesso, descubra uma motivação, medo, vínculo ou necessidade relevante daquela pessoa. Em um Sucesso Bom ou superior, descubra dois desses elementos.",
            "id": "specialization--intuicao--leitura-comportamental--psicologia--tracar-perfil"
          }
        ],
        "id": "competency--intuicao--leitura-comportamental"
      }
    ]
  },
  {
    "id": "core:investigacao",
    "name": "Investigação",
    "attribute": "INT",
    "description": "Investigação representa sua capacidade de analisar evidências, relacionar informações e reconstruir acontecimentos.",
    "uses": [
      {
        "name": "Examinar Cena",
        "text": "Você analisa um ambiente, objeto ou acontecimento em busca de pistas, alterações, inconsistências ou detalhes relevantes capazes de ajudar a compreender o que ocorreu."
      },
      {
        "name": "Interpretar Evidência",
        "text": "Você analisa uma pista incompleta, danificada ou ambígua para determinar quais informações ainda podem ser extraídas dela. Quanto maior a Margem de Sucesso, mais precisa ou completa pode ser a informação obtida."
      },
      {
        "name": "Relacionar Evidências",
        "text": "Você conecta duas ou mais pistas ou informações já conhecidas para determinar relações entre elas e formular uma hipótese plausível sobre os acontecimentos. Resultados superiores podem revelar conexões adicionais sustentadas pelas evidências disponíveis."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Vestígios",
            "ability": "Comparar Vestígios",
            "text": "Você pode comparar duas ou mais evidências físicas, como sangue, fibras, impressões, resíduos ou marcas, para determinar se apresentam características compatíveis e se provavelmente possuem a mesma origem ou relação com o mesmo acontecimento.",
            "id": "specialization--investigacao--criminalistica--vestigios--comparar-vestigios"
          },
          {
            "name": "Balística",
            "ability": "Análise Balística",
            "text": "A partir de projéteis, cápsulas, impactos ou ferimentos compatíveis, você pode reconstruir aspectos de um disparo, como trajetória, direção, distância aproximada e provável posição do atirador. Com evidências suficientes, também pode determinar se diferentes disparos provavelmente foram realizados pela mesma arma.",
            "id": "specialization--investigacao--criminalistica--balistica--analise-balistica"
          },
          {
            "name": "Entrevista Investigativa",
            "ability": "Reconstruir Depoimento",
            "text": "Ao conduzir uma entrevista com o objetivo de reconstruir acontecimentos, você pode utilizar Investigação no lugar da Perícia social normalmente exigida. Em vez de persuadir, intimidar ou manipular o alvo, você confronta respostas com horários, evidências e informações conhecidas para identificar contradições, lacunas e inconsistências no relato.",
            "id": "specialization--investigacao--criminalistica--entrevista-investigativa--reconstruir-depoimento"
          }
        ],
        "id": "competency--investigacao--criminalistica"
      }
    ]
  },
  {
    "id": "core:diplomacia",
    "name": "Lábia",
    "attribute": "POD",
    "description": "Lábia representa sua capacidade de persuadir, convencer, influenciar e estabelecer relações através da comunicação.",
    "uses": [
      {
        "name": "Persuadir",
        "text": "Você tenta negociar ou convencer alguém através de argumentos, carisma, boa comunicação ou simplesmente mentindo e manipulando. Normalmente é resistido por Vontade. O Mestre pode considerar um argumento suficientemente convincente como um sucesso sem exigir um teste."
      },
      {
        "name": "Acalmar",
        "text": "Você tenta diminuir tensões, conflitos ou estados emocionais intensos através da comunicação. Pode ser utilizado para retirar alguém da condição Enlouquecendo."
      },
      {
        "name": "Inspirar Confiança",
        "text": "Você transmite um sentimento para melhorar a atitude de alguém em relação a você. Normalmente é resistido por Vontade."
      },
      {
        "name": "Encorajar",
        "text": "Quando houver comunicação suficiente, você procura fortalecer a determinação de um aliado. Em caso de sucesso, ele recebe +1d4 no próximo Teste de Vontade diretamente relacionado à situação que motivou o encorajamento. O resultado desse dado é somado ao valor do teste."
      }
    ],
    "competencies": [
      {
        "name": "Relações Sociais",
        "description": "Você conhece técnicas formais de comunicação, convivência e comportamento social.",
        "uses": [
          {
            "name": "Navegar Etiqueta",
            "text": "Você conhece protocolos, formas de tratamento e comportamentos esperados em ambientes formais ou culturalmente específicos. Nesses ambientes, pode utilizar Lábia para evitar gafes, abordar corretamente figuras importantes ou acessar interações que normalmente seriam barradas por protocolo."
          },
          {
            "name": "Mapear Relações",
            "text": "Após observar ou interagir com um grupo por tempo suficiente, você pode identificar quem possui influência, quem responde a quem e quais relações parecem envolver respeito, rivalidade, dependência ou tensão. Em um Sucesso Bom ou superior, o Mestre também revela qual pessoa presente parece ser o melhor caminho para obter algo específico daquele grupo."
          }
        ],
        "specializations": [
          {
            "name": "Mediação",
            "ability": "Encontrar Acordo",
            "text": "Ao conversar com duas ou mais partes em conflito, você pode identificar quais exigências são realmente importantes para cada lado e quais podem ser negociadas. Em um Sucesso Normal, o Mestre revela uma condição capaz de tornar um acordo possível; em um Sucesso Bom ou superior, você também identifica uma concessão que uma das partes provavelmente aceitaria sem comprometer seus interesses principais.",
            "id": "specialization--diplomacia--relacoes-sociais--mediacao--encontrar-acordo"
          },
          {
            "name": "Oratória",
            "ability": "Mover Multidões",
            "text": "Você pode utilizar Lábia para influenciar grupos e grandes plateias como um único alvo, desde que consiga se comunicar com a maioria de seus integrantes. O resultado determina a reação geral da multidão, permitindo acalmar, inspirar, convencer ou direcionar sua atenção para uma ideia ou objetivo.",
            "id": "specialization--diplomacia--relacoes-sociais--oratoria--mover-multidoes"
          },
          {
            "name": "Protocolo",
            "ability": "Influência Institucional",
            "text": "Você conhece os procedimentos, hierarquias e formalidades utilizados por instituições e ambientes de poder. Ao lidar com uma organização estruturada, pode utilizar Lábia para descobrir a forma correta de conseguir uma audiência, encaminhar um pedido, acessar alguém de posição superior ou fazer com que uma solicitação seja levada oficialmente a quem possui autoridade para resolvê-la.",
            "id": "specialization--diplomacia--relacoes-sociais--protocolo--influencia-institucional"
          },
          {
            "name": "Liderança",
            "ability": "Manter a Moral",
            "text": "Ao utilizar [Encorajar], você pode direcionar sua comunicação a múltiplos aliados simultaneamente, desde que todos sejam capazes de compreendê-lo e estejam envolvidos na mesma situação. O benefício de Encorajar é aplicado individualmente a cada aliado afetado.",
            "id": "specialization--diplomacia--relacoes-sociais--lideranca--manter-a-moral"
          }
        ],
        "id": "competency--diplomacia--relacoes-sociais"
      }
    ]
  },
  {
    "id": "core:linguistica",
    "name": "Linguística",
    "attribute": "INT",
    "description": "Linguística representa sua capacidade de compreender estruturas de linguagem, sistemas de escrita e diferentes formas de comunicação.",
    "uses": [
      {
        "name": "Decifrar Linguagem",
        "text": "Você utiliza estrutura, contexto, padrões e conhecimentos linguísticos para extrair informações de uma mensagem escrita ou falada em um idioma que não compreende. Um sucesso revela seu sentido geral; resultados superiores podem revelar detalhes mais específicos."
      },
      {
        "name": "Analisar Linguagem",
        "text": "Você examina um idioma, dialeto, escrita ou padrão de comunicação para identificar sua provável origem, relações com outras línguas, alterações, influências ou características incomuns."
      },
      {
        "name": "Comunicar",
        "text": "Quando não compartilha um idioma com alguém, você pode tentar transmitir ou compreender informações simples através de palavras reconhecíveis, contexto, gestos e padrões de comunicação. Quanto mais complexa ou abstrata a mensagem, maior sua dificuldade."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Idioma Específico",
            "ability": "Fluência",
            "text": "Escolha um idioma ao adquirir esta Especialização. Você consegue falar, compreender, ler e escrever normalmente nesse idioma sem necessidade de testes em situações comuns. Textos extremamente técnicos, arcaicos, codificados ou deliberadamente ambíguos ainda podem exigir testes de Linguística.",
            "id": "specialization--linguistica--idiomas--idioma-especifico--fluencia"
          }
        ],
        "id": "competency--linguistica--idiomas"
      },
      {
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
        "specializations": [
          {
            "name": "Cifras",
            "ability": "Reconstruir Chave",
            "text": "Ao analisar diferentes mensagens produzidas pelo mesmo método de codificação, você pode identificar padrões recorrentes e tentar reconstruir sua chave ou lógica. Em caso de sucesso, você passa a compreender aquele método, podendo decifrar outras mensagens produzidas através da mesma chave ou estrutura enquanto ela permanecer inalterada.",
            "id": "specialization--linguistica--criptografia--cifras--reconstruir-chave"
          },
          {
            "name": "Esteganografia",
            "ability": "Mensagem Oculta",
            "text": "Você pode esconder uma mensagem dentro de um texto, imagem, símbolo, objeto ou outra forma aparentemente comum de informação. Faça um teste de Linguística ao ocultá-la; o resultado pode ser utilizado posteriormente contra tentativas de perceber que existe uma mensagem escondida. Uma vez descoberta, seu conteúdo ainda precisa ser interpretado ou decifrado normalmente.",
            "id": "specialization--linguistica--criptografia--esteganografia--mensagem-oculta"
          }
        ],
        "id": "competency--linguistica--criptografia"
      }
    ]
  },
  {
    "id": "core:luta",
    "name": "Luta",
    "attribute": "FOR",
    "description": "Luta representa sua capacidade de combater corpo a corpo, sendo utilizada em Ataques, Manobras de Combate e outras ações que dependam diretamente de técnica, força ou domínio corporal.",
    "uses": [],
    "competencies": []
  },
  {
    "id": "core:mecanica",
    "name": "Mecânica",
    "attribute": "INT",
    "description": "Mecânica representa sua capacidade de compreender, operar, construir e modificar máquinas e sistemas mecânicos.",
    "uses": [
      {
        "name": "Operar",
        "text": "Você utiliza máquinas e equipamentos mecânicos cuja operação exija conhecimento ou domínio técnico. Equipamentos simples ou familiares normalmente não exigem testes."
      },
      {
        "name": "Analisar Mecanismo",
        "text": "Você examina um mecanismo para compreender sua função, componentes, funcionamento geral ou possíveis formas de interação."
      },
      {
        "name": "Diagnosticar",
        "text": "Você examina uma máquina para identificar falhas, danos ou componentes responsáveis por seu funcionamento inadequado."
      },
      {
        "name": "Reparar",
        "text": "Com ferramentas, peças e condições adequadas, você tenta restaurar o funcionamento de uma máquina ou mecanismo danificado."
      },
      {
        "name": "Construir",
        "text": "Com materiais, ferramentas e tempo adequados, você constrói ou modifica mecanismos. Projetos mais complexos podem exigir Competências apropriadas."
      }
    ],
    "competencies": [
      {
        "name": "Engenharia Mecânica",
        "description": "Você possui conhecimentos aprofundados sobre construção, funcionamento e modificação de máquinas, mecanismos e sistemas físicos artificiais.",
        "uses": [
          {
            "name": "Projetar",
            "text": "Com tempo e informações suficientes, você pode elaborar um projeto para construir ou modificar uma máquina ou mecanismo dentro dos conhecimentos que possui. A complexidade do projeto determina os recursos, tempo e Margem Necessária."
          },
          {
            "name": "Modificar Equipamento",
            "text": "Com ferramentas e materiais adequados, você pode alterar deliberadamente o funcionamento de uma máquina ou mecanismo. Modificações mais complexas podem exigir planejamento, componentes específicos ou conhecimentos especializados."
          }
        ],
        "specializations": [
          {
            "name": "Mecanismos",
            "ability": "Engenharia de Precisão",
            "text": "Você pode construir e modificar mecanismos complexos que utilizem engrenagens, molas, alavancas, transmissões e outros componentes móveis, incluindo mecanismos de dimensões reduzidas ou que exijam funcionamento preciso.",
            "id": "specialization--mecanica--engenharia-mecanica--mecanismos--engenharia-de-precisao"
          },
          {
            "name": "Motorização",
            "ability": "Sistemas Propulsores",
            "text": "Você pode compreender, construir, reparar e modificar motores e sistemas de propulsão complexos, sendo capaz de adaptar sua operação para diferentes equipamentos, veículos ou finalidades.",
            "id": "specialization--mecanica--engenharia-mecanica--motorizacao--sistemas-propulsores"
          },
          {
            "name": "Hidráulica e Pneumática",
            "ability": "Controle de Pressão",
            "text": "Você pode construir, reparar e modificar sistemas que utilizem líquidos ou gases pressurizados para transmitir força, produzir movimento ou realizar operações mecânicas.",
            "id": "specialization--mecanica--engenharia-mecanica--hidraulica-e-pneumatica--controle-de-pressao"
          },
          {
            "name": "Estruturas",
            "ability": "Analisar Estrutura",
            "text": "Você pode analisar construções e estruturas artificiais para identificar sua estabilidade, distribuição de cargas, pontos de suporte e vulnerabilidades estruturais. Quando utilizar diretamente uma informação descoberta dessa forma em um teste relacionado à estrutura, reduza em um nível sua Zona de Dificuldade.",
            "id": "specialization--mecanica--engenharia-mecanica--estruturas--analisar-estrutura"
          }
        ],
        "id": "competency--mecanica--engenharia-mecanica"
      }
    ]
  },
  {
    "id": "core:medicina",
    "name": "Medicina",
    "attribute": "INT",
    "description": "Medicina representa sua capacidade de avaliar ferimentos, diagnosticar condições físicas e prestar cuidados médicos.",
    "uses": [
      {
        "name": "Primeiros Socorros",
        "text": "Consumindo um Ato, você presta atendimento emergencial a um Alvo em Morrendo. Em caso de sucesso, ele se estabiliza."
      },
      {
        "name": "Diagnosticar",
        "text": "Você analisa sintomas, ferimentos e sinais físicos para identificar a natureza geral de uma condição, sua gravidade e possíveis causas."
      },
      {
        "name": "Tratar",
        "text": "Com materiais apropriados, você realiza cuidados básicos em ferimentos, doenças ou outras condições que não exijam procedimentos especializados. O efeito depende da condição tratada e da Margem de Sucesso obtida."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Cirurgia",
            "ability": "Operar",
            "text": "Com ferramentas, ambiente e tempo apropriados, você pode realizar procedimentos invasivos para tratar ferimentos, remover corpos estranhos, reparar estruturas internas ou realizar outras intervenções cirúrgicas complexas.",
            "id": "specialization--medicina--saude--cirurgia--operar"
          },
          {
            "name": "Patologia",
            "ability": "Análise Patológica",
            "text": "Você examina tecidos, órgãos, amostras ou outros sinais biológicos para identificar alterações provocadas por doenças, degenerações e processos anormais no organismo.",
            "id": "specialization--medicina--saude--patologia--analise-patologica"
          },
          {
            "name": "Patologia",
            "ability": "Examinar Cadáver",
            "text": "Você pode realizar uma análise médica de um cadáver para determinar sua provável causa e tempo aproximado de morte, além de identificar ferimentos, doenças e outras alterações relevantes para compreender as condições em que ela ocorreu.",
            "id": "specialization--medicina--saude--patologia--examinar-cadaver"
          },
          {
            "name": "Farmacologia",
            "ability": "Prescrever",
            "text": "Você conhece os efeitos, doses, contraindicações e interações de medicamentos. Após avaliar uma condição, pode determinar quais medicamentos conhecidos são apropriados para tratá-la e reconhecer combinações potencialmente perigosas ou inadequadas.",
            "id": "specialization--medicina--saude--farmacologia--prescrever"
          },
          {
            "name": "Toxicologia",
            "ability": "Tratar Intoxicação",
            "text": "Você pode identificar os efeitos de venenos, drogas e outras substâncias nocivas sobre o organismo e determinar métodos apropriados de tratamento, neutralização ou utilização de antídotos quando existirem.",
            "id": "specialization--medicina--saude--toxicologia--tratar-intoxicacao"
          }
        ],
        "id": "competency--medicina--saude"
      }
    ]
  },
  {
    "id": "core:monstrologia",
    "name": "Monstrologia",
    "attribute": "INT",
    "description": "Monstrologia representa seu conhecimento sobre criaturas perigosas, anormais e sobrenaturais, incluindo sua natureza, comportamento e características incomuns.",
    "uses": [
      {
        "name": "Identificar",
        "text": "Você tenta reconhecer uma criatura, determinar sua natureza geral ou relacioná-la a seres previamente conhecidos. Resultados superiores podem revelar informações mais específicas sobre aquilo que é conhecido a respeito dela."
      },
      {
        "name": "Analisar Criatura",
        "text": "Você observa características físicas, comportamento, rastros ou manifestações de uma criatura para deduzir informações relevantes sobre ela, como padrões de comportamento, capacidades aparentes, resistências ou vulnerabilidades plausíveis. Informações que não possam ser deduzidas através das evidências disponíveis não são reveladas."
      }
    ],
    "competencies": [
      {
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
          },
          {
            "name": "Classificar Criatura",
            "text": "A partir de registros ou características observáveis, você pode tentar reconhecer uma ou mais Classes de uma criatura, bem como indícios de sua Afinidade. Essa análise não substitui Arcanismo quando a identificação exigir examinar diretamente uma manifestação sobrenatural."
          }
        ],
        "specializations": [
          {
            "name": "Abissais",
            "ability": "Conhecimento Abissal",
            "text": "Ao analisar criaturas originárias ou profundamente relacionadas ao Abismo, reduza em um nível a Zona de Dificuldade dos testes de Monstrologia. Além disso, você pode reconhecer características e padrões próprios de grupos abissais mesmo em criaturas que nunca encontrou antes.",
            "id": "specialization--monstrologia--estudos-monstruosos--abissais--conhecimento-abissal"
          },
          {
            "name": "Espirituais",
            "ability": "Analisar Manifestação",
            "text": "Você pode estudar criaturas incorpóreas, assombrações e entidades espirituais mesmo quando sua anatomia ou comportamento não puderem ser analisados por meios convencionais, identificando manifestações, vínculos ou condições relacionadas à sua existência.",
            "id": "specialization--monstrologia--estudos-monstruosos--espirituais--analisar-manifestacao"
          },
          {
            "name": "Bestiais",
            "ability": "Prever Comportamento",
            "text": "Após observar suficientemente uma criatura guiada principalmente por instinto, você pode determinar sua reação provável diante de estímulos como ameaça, alimento, território, ferimento ou presença de outras criaturas.",
            "id": "specialization--monstrologia--estudos-monstruosos--bestiais--prever-comportamento"
          },
          {
            "name": "Anatomia Monstruosa",
            "ability": "Identificar Vulnerabilidade",
            "text": "Ao analisar a anatomia, estruturas corporais ou adaptações anormais de uma criatura, você pode identificar vulnerabilidades físicas plausíveis a partir das características observadas. A análise revela a natureza da vulnerabilidade e as condições necessárias para explorá-la, mas não concede benefícios ofensivos por si só.",
            "id": "specialization--monstrologia--estudos-monstruosos--anatomia-monstruosa--identificar-vulnerabilidade"
          }
        ],
        "id": "competency--monstrologia--estudos-monstruosos"
      }
    ]
  },
  {
    "id": "core:oficio",
    "name": "Ofício",
    "attribute": "INT",
    "description": "Ofício representa sua habilidade com trabalhos manuais, produção artesanal e outras atividades práticas que dependam do uso de técnicas, ferramentas e materiais.",
    "uses": [
      {
        "name": "Produzir",
        "text": "Com ferramentas, materiais e tempo adequados, você produz objetos, alimentos ou outros produtos através de técnicas que conheça. A dificuldade e o tempo necessários dependem da complexidade e qualidade pretendida."
      },
      {
        "name": "Reparar",
        "text": "Com ferramentas e materiais adequados, você restaura objetos ou estruturas que possam ser reparados através de trabalho manual."
      },
      {
        "name": "Avaliar Trabalho",
        "text": "Você examina um produto ou trabalho para reconhecer sua qualidade, materiais, técnicas empregadas e possíveis defeitos."
      }
    ],
    "competencies": []
  },
  {
    "id": "core:pilotagem",
    "name": "Pilotagem",
    "attribute": "AGI",
    "description": "Pilotagem representa sua capacidade de controlar veículos quando a condução exige precisão, reação ou domínio técnico.",
    "uses": [
      {
        "name": "Controlar Veículo",
        "text": "Você realiza um teste de Pilotagem quando precisa manter o controle de um veículo diante de condições adversas, como terreno difícil, perda de aderência, danos, obstáculos ou situações semelhantes."
      },
      {
        "name": "Manobrar",
        "text": "Você executa uma manobra arriscada ou tecnicamente difícil, como uma curva brusca, derrapagem, salto, passagem estreita ou mudança repentina de trajetória."
      },
      {
        "name": "Perseguir",
        "text": "Durante uma perseguição entre veículos, você utiliza Pilotagem para reduzir a distância até um alvo ou aumentar a distância de um perseguidor. O teste normalmente é resistido pela Pilotagem do outro condutor ou determinado pelas condições da perseguição."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Carros",
            "ability": "Controle Automotivo",
            "text": "Você possui domínio técnico sobre a condução de automóveis. Ao realizar uma manobra que envolva perda deliberada de aderência, frenagem brusca, mudança repentina de direção ou controle do veículo em derrapagem, reduza em um nível a Zona de Dificuldade do teste de Pilotagem.",
            "id": "specialization--pilotagem--conducao--carros--controle-automotivo"
          },
          {
            "name": "Motocicletas",
            "ability": "Recuperar Controle",
            "text": "Ao conduzir uma motocicleta, quando uma falha faria você cair ou perder seu controle, você pode realizar imediatamente um novo teste de Pilotagem para tentar permanecer montado e recuperar o controle. As demais consequências da falha original ainda podem ocorrer.",
            "id": "specialization--pilotagem--conducao--motocicletas--recuperar-controle"
          },
          {
            "name": "Aeronaves",
            "ability": "Voo",
            "text": "Você possui treinamento necessário para operar aeronaves, podendo realizar procedimentos de decolagem, pouso, navegação aérea e manobras próprias de voo.",
            "id": "specialization--pilotagem--conducao--aeronaves--voo"
          },
          {
            "name": "Embarcações",
            "ability": "Navegação Náutica",
            "text": "Você possui treinamento para operar embarcações e utilizar instrumentos, mapas e referências ambientais para planejar rotas, determinar sua posição e navegar mesmo sem referências terrestres visíveis.",
            "id": "specialization--pilotagem--conducao--embarcacoes--navegacao-nautica"
          },
          {
            "name": "Veículos Pesados",
            "ability": "Operação Pesada",
            "text": "Você pode operar caminhões, veículos industriais, máquinas de grande porte e outros veículos que exijam controle especializado. O tamanho, peso ou inércia próprios desses veículos não aumentam por si só a Zona de Dificuldade dos seus testes de Pilotagem.",
            "id": "specialization--pilotagem--conducao--veiculos-pesados--operacao-pesada"
          }
        ],
        "id": "competency--pilotagem--conducao"
      }
    ]
  },
  {
    "id": "core:pontaria",
    "name": "Pontaria",
    "attribute": "AGI",
    "description": "Pontaria representa sua capacidade de realizar Ataques à distância e utilizar com precisão armas, projéteis ou outros meios de ataque à distância.",
    "uses": [],
    "competencies": []
  },
  {
    "id": "core:reflexos",
    "name": "Reflexos",
    "attribute": "AGI",
    "description": "Reflexos representa sua capacidade de reagir fisicamente a perigos e acontecimentos repentinos.",
    "uses": [
      {
        "name": "Reagir",
        "text": "Você utiliza Reflexos para resistir a efeitos que possam ser evitados ou reduzidos através de velocidade, posicionamento ou reação física imediata, como explosões, armadilhas, ataques em área e outros perigos semelhantes."
      }
    ],
    "competencies": []
  },
  {
    "id": "core:religiao",
    "name": "Religião",
    "attribute": "INT",
    "description": "Religião representa seu conhecimento sobre crenças, tradições, mitologias, cultos e instituições religiosas.",
    "uses": [
      {
        "name": "Reconhecer Elemento",
        "text": "Você identifica símbolos, objetos, vestimentas ou outros elementos associados a uma religião, culto ou tradição conhecida."
      },
      {
        "name": "Interpretar Rito",
        "text": "Você analisa uma prática, cerimônia, texto ou tradição religiosa para compreender seu significado, propósito ou relação com determinada crença."
      },
      {
        "name": "Identificar Tradição",
        "text": "Você compara costumes, ensinamentos e práticas para determinar a qual religião, culto ou tradição pertencem e reconhecer possíveis variações regionais ou históricas."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Mitologia",
            "ability": "Identificar Mito",
            "text": "Você relaciona símbolos, criaturas, acontecimentos, objetos e personagens a narrativas mitológicas conhecidas. Quando encontrar algo diretamente relacionado a um mito conhecido, pode reconhecer suas referências e características associadas.",
            "id": "specialization--religiao--teologia--mitologia--identificar-mito"
          },
          {
            "name": "Rituais",
            "ability": "Conduzir Ritual",
            "text": "Você pode executar corretamente cerimônias religiosas cujos procedimentos conheça. Caso o ritual exija componentes, condições ou etapas específicas, você sabe como incorporá-los corretamente à cerimônia.",
            "id": "specialization--religiao--teologia--rituais--conduzir-ritual"
          },
          {
            "name": "Cultos",
            "ability": "Analisar Culto",
            "text": "Você reconhece estruturas, códigos, práticas, símbolos e sinais utilizados por grupos religiosos fechados, secretos ou clandestinos. Ao estudar um culto, pode identificar padrões de organização, hierarquias e possíveis funções exercidas por seus membros.",
            "id": "specialization--religiao--teologia--cultos--analisar-culto"
          },
          {
            "name": "Teologia Comparada",
            "ability": "Comparar Tradições",
            "text": "Ao analisar duas ou mais religiões, cultos ou tradições, você pode identificar influências, origens, princípios ou práticas compartilhadas entre elas, reconhecendo também onde suas interpretações divergem. Quando uma tradição desconhecida apresentar elementos claramente relacionados a outra que você conheça, essas relações podem ser utilizadas para deduzir informações sobre ela.",
            "id": "specialization--religiao--teologia--teologia-comparada--comparar-tradicoes"
          }
        ],
        "id": "competency--religiao--teologia"
      }
    ]
  },
  {
    "id": "core:sobrevivencia",
    "name": "Sobrevivência",
    "attribute": "INT",
    "description": "Sobrevivência representa sua capacidade de permanecer vivo, encontrar recursos e se orientar em ambientes hostis.",
    "uses": [
      {
        "name": "Orientar",
        "text": "Você determina sua posição, direção ou rota utilizando mapas, instrumentos ou informações fornecidas pelo próprio ambiente."
      },
      {
        "name": "Rastrear",
        "text": "Você segue sinais deixados pela passagem de pessoas, animais ou criaturas, identificando sua direção e alterações relevantes no percurso. Rastros suficientemente claros também podem revelar informações gerais sobre sua passagem."
      },
      {
        "name": "Forragear",
        "text": "Você procura alimento, água e recursos naturais básicos disponíveis no ambiente."
      },
      {
        "name": "Preparar Abrigo",
        "text": "Você identifica um local adequado ou utiliza recursos disponíveis para preparar um abrigo capaz de oferecer proteção contra condições ambientais adversas."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Rastreamento",
            "ability": "Ler Rastro",
            "text": "Ao obter um Sucesso Bom ou superior em [Rastrear], você também descobre uma informação adicional sobre aquilo que está seguindo, como quantidade, velocidade, estado físico ou tempo aproximado desde sua passagem.",
            "id": "specialization--sobrevivencia--vida-selvagem--rastreamento--ler-rastro"
          },
          {
            "name": "Ecologia",
            "ability": "Ler Ecossistema",
            "text": "Você interpreta as relações entre fauna, flora, recursos e condições ambientais para identificar informações úteis à sobrevivência, como áreas provavelmente seguras, disponibilidade de recursos, presença incomum de predadores ou sinais de alterações recentes no ambiente.",
            "id": "specialization--sobrevivencia--vida-selvagem--ecologia--ler-ecossistema"
          },
          {
            "name": "Forrageamento",
            "ability": "Coleta Eficiente",
            "text": "Ao obter sucesso em [Forragear], você consegue aproveitar melhor os recursos encontrados, obtendo uma quantidade ou qualidade maior quando o ambiente possuir recursos suficientes para isso.",
            "id": "specialization--sobrevivencia--vida-selvagem--forrageamento--coleta-eficiente"
          }
        ],
        "id": "competency--sobrevivencia--vida-selvagem"
      },
      {
        "name": "Ambientes",
        "description": "Você possui experiência em reconhecer e enfrentar condições ambientais capazes de dificultar a sobrevivência.",
        "uses": [
          {
            "name": "Adaptar-se",
            "text": "Após permanecer e se preparar adequadamente para um ambiente, você pode estabelecer uma rotina de sobrevivência, reconhecendo os equipamentos, recursos e precauções necessários para permanecer nele. Enquanto as condições se mantiverem estáveis, situações comuns daquele ambiente não exigem novos testes apenas para manter essa rotina."
          }
        ],
        "specializations": [
          {
            "name": "Ambientes Extremos",
            "ability": "Preparação Extrema",
            "text": "Você sabe se preparar para condições ambientais particularmente severas, como frio ou calor intensos, grandes altitudes e outras situações em que exposição prolongada representa risco direto. Ao possuir equipamentos e recursos apropriados, condições previsíveis desse tipo não aumentam por si só a Zona de Dificuldade dos seus testes de Sobrevivência.",
            "id": "specialization--sobrevivencia--ambientes--ambientes-extremos--preparacao-extrema"
          },
          {
            "name": "Regiões Urbanas",
            "ability": "Sobrevivência Urbana",
            "text": "Você sabe utilizar estruturas, recursos descartados e características de áreas urbanas para encontrar abrigo, obter recursos e se orientar quando o objetivo for sobreviver utilizando aquilo que a cidade oferece.",
            "id": "specialization--sobrevivencia--ambientes--regioes-urbanas--sobrevivencia-urbana"
          },
          {
            "name": "Subterrâneos",
            "ability": "Exploração Subterrânea",
            "text": "Você reconhece riscos próprios de cavernas e ambientes subterrâneos, como instabilidade, passagens perigosas, alterações de ventilação e sinais de possíveis rotas, permitindo avaliar esses locais mesmo sem referências da superfície.",
            "id": "specialization--sobrevivencia--ambientes--subterraneos--exploracao-subterranea"
          },
          {
            "name": "Viridis",
            "ability": "Desbravador de Viridis",
            "text": "Você possui experiência prática com os ecossistemas anormais de Viridis, podendo reconhecer e tomar precauções contra perigos ambientais característicos da região. Reduza em um nível a Zona de Dificuldade dos testes de Sobrevivência diretamente relacionados a esses perigos.",
            "id": "specialization--sobrevivencia--ambientes--viridis--desbravador-de-viridis"
          }
        ],
        "id": "competency--sobrevivencia--ambientes"
      }
    ]
  },
  {
    "id": "core:tatica",
    "name": "Tática",
    "attribute": "INT",
    "description": "Tática representa sua capacidade de interpretar confrontos, reconhecer oportunidades e coordenar ações durante situações de conflito.",
    "uses": [
      {
        "name": "Analisar Campo",
        "text": "Você observa um confronto para identificar uma informação taticamente relevante, como uma posição vantajosa, ameaça prioritária, padrão de movimentação, rota de aproximação ou vulnerabilidade circunstancial. As informações reveladas devem ser plausíveis a partir da situação observada."
      },
      {
        "name": "Coordenar",
        "text": "Quando houver comunicação suficiente, você orienta um aliado com base em uma informação ou oportunidade tática disponível. Em caso de sucesso, ele recebe +1d4 no próximo teste diretamente relacionado à orientação que você deu. O resultado desse dado é somado ao valor do teste."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Estratégia",
            "ability": "Planejar Operação",
            "text": "Com tempo e informações suficientes, você pode realizar uma Rolagem de Tática para preparar uma operação futura. Em caso de sucesso, identifique uma ameaça, dificuldade ou necessidade previsível que possa ser preparada antecipadamente. Margens maiores podem revelar fatores adicionais ou menos evidentes.",
            "id": "specialization--tatica--doutrina-militar--estrategia--planejar-operacao"
          },
          {
            "name": "Logística",
            "ability": "Prever Necessidade",
            "text": "Durante uma operação, missão ou deslocamento previamente planejado, uma vez por cena, quando surgir a necessidade de um suprimento, ferramenta ou equipamento mundano que poderia razoavelmente ter sido previsto durante a preparação, você pode declarar que incluiu aquele recurso no planejamento. O item deve ser compatível com os recursos disponíveis antes da operação e com aquilo que seria razoável transportar. Esse Uso não permite obter equipamentos raros, restritos ou cuja necessidade não pudesse ter sido antecipada.",
            "id": "specialization--tatica--doutrina-militar--logistica--prever-necessidade"
          },
          {
            "name": "Armamentos",
            "ability": "Avaliar Arsenal",
            "text": "Você consegue identificar a função, características, limitações e aplicações táticas de armas e equipamentos militares que saiba reconhecer. Esse conhecimento não concede treinamento para utilizá-los.",
            "id": "specialization--tatica--doutrina-militar--armamentos--avaliar-arsenal"
          },
          {
            "name": "Comando",
            "ability": "Coordenação de Grupo",
            "text": "Ao utilizar [Coordenar], você pode orientar até dois aliados através de um único teste de Tática, desde que suas respectivas ações façam parte de uma mesma manobra ou estratégia. Ambos recebem individualmente o benefício de Coordenar.",
            "id": "specialization--tatica--doutrina-militar--comando--coordenacao-de-grupo"
          }
        ],
        "id": "competency--tatica--doutrina-militar"
      }
    ]
  },
  {
    "id": "core:tecnologia",
    "name": "Tecnologia",
    "attribute": "INT",
    "description": "Tecnologia representa sua capacidade de operar, compreender, reparar e manipular dispositivos e sistemas eletrônicos, digitais e computacionais.",
    "uses": [
      {
        "name": "Operar",
        "text": "Você utiliza equipamentos tecnológicos quando sua operação exigir conhecimento, precisão ou domínio técnico. Dispositivos simples ou familiares normalmente não exigem teste."
      },
      {
        "name": "Analisar Sistema",
        "text": "Você examina um dispositivo ou sistema tecnológico para compreender sua função, componentes, funcionamento geral ou possíveis formas de interação."
      },
      {
        "name": "Diagnosticar",
        "text": "Você examina um equipamento para identificar falhas, danos ou componentes responsáveis por seu funcionamento inadequado."
      },
      {
        "name": "Reparar",
        "text": "Com ferramentas, peças e condições adequadas, você tenta restaurar o funcionamento de um dispositivo danificado ou defeituoso."
      }
    ],
    "competencies": [
      {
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
        "specializations": [
          {
            "name": "Programação",
            "ability": "Manipular Código",
            "text": "Você pode criar, modificar ou analisar softwares, scripts e algoritmos complexos, desde que possua acesso e recursos adequados.",
            "id": "specialization--tecnologia--computacao--programacao--manipular-codigo"
          },
          {
            "name": "Cibersegurança",
            "ability": "Explorar Vulnerabilidade",
            "text": "Com acesso ou informações suficientes sobre um sistema, você pode procurar uma vulnerabilidade em sua segurança. Ao encontrá-la, determine qual camada ou proteção ela permite contornar; enquanto a vulnerabilidade permanecer válida, ela pode ser explorada sem precisar ser descoberta novamente.",
            "id": "specialization--tecnologia--computacao--ciberseguranca--explorar-vulnerabilidade"
          },
          {
            "name": "Cibersegurança",
            "ability": "Plantar Backdoor",
            "text": "Após obter acesso a um sistema através de [Hackear], você pode realizar outro teste de Tecnologia para estabelecer uma forma persistente de acessá-lo posteriormente. Alterações relevantes na segurança do sistema podem comprometer ou remover esse acesso.",
            "id": "specialization--tecnologia--computacao--ciberseguranca--plantar-backdoor"
          },
          {
            "name": "Redes",
            "ability": "Rastrear Rede",
            "text": "Você pode mapear dispositivos, conexões, rotas e fluxos de informação dentro de uma infraestrutura digital, identificando como seus diferentes pontos se comunicam.",
            "id": "specialization--tecnologia--computacao--redes--rastrear-rede"
          },
          {
            "name": "Hardware",
            "ability": "Intervenção Física",
            "text": "Você pode acessar e modificar diretamente os componentes físicos de um sistema computacional para alterar sua configuração, substituir componentes ou realizar intervenções que não seriam possíveis apenas através de software.",
            "id": "specialization--tecnologia--computacao--hardware--intervencao-fisica"
          }
        ],
        "id": "competency--tecnologia--computacao"
      },
      {
        "name": "Engenharia Eletrônica",
        "description": "Você possui conhecimentos sobre construção, funcionamento e modificação de dispositivos eletrônicos, circuitos e sistemas de controle.",
        "uses": [
          {
            "name": "Projetar",
            "text": "Com tempo e informações suficientes, você pode elaborar um projeto para construir ou modificar um dispositivo eletrônico dentro dos conhecimentos que possui."
          },
          {
            "name": "Modificar Equipamento",
            "text": "Com ferramentas e materiais adequados, você pode alterar deliberadamente o funcionamento de um dispositivo eletrônico, modificando suas funções, componentes ou sistemas de controle."
          }
        ],
        "specializations": [
          {
            "name": "Eletrônica",
            "ability": "Modificar Circuito",
            "text": "Você pode analisar, reparar ou alterar circuitos e sistemas eletrônicos complexos, trabalhando diretamente com seus componentes e conexões.",
            "id": "specialization--tecnologia--engenharia-eletronica--eletronica--modificar-circuito"
          },
          {
            "name": "Automação",
            "ability": "Sistemas Autônomos",
            "text": "Você pode configurar sistemas eletrônicos para realizar determinadas operações automaticamente, utilizando sensores, comandos e condições previamente estabelecidas.",
            "id": "specialization--tecnologia--engenharia-eletronica--automacao--sistemas-autonomos"
          },
          {
            "name": "Telecomunicações",
            "ability": "Transmissão de Sinais",
            "text": "Você pode analisar, construir e modificar dispositivos destinados à transmissão e recepção de sinais, reconhecendo interferências, limitações de alcance e características gerais de sistemas de comunicação.",
            "id": "specialization--tecnologia--engenharia-eletronica--telecomunicacoes--transmissao-de-sinais"
          }
        ],
        "id": "competency--tecnologia--engenharia-eletronica"
      }
    ]
  },
  {
    "id": "core:enganacao",
    "name": "Trapaça",
    "attribute": "POD",
    "description": "Trapaça representa sua capacidade de enganar, blefar, dissimular e manipular a interpretação de outros Seres.",
    "uses": [
      {
        "name": "Fintar",
        "text": "Consumindo um Ato, você tenta enganar um inimigo através de um movimento ou comportamento enganoso, deixando-o Desprevenido contra seu próximo Ataque. Normalmente é resistido por Reflexos ou Sentidos."
      },
      {
        "name": "Disfarçar Intenções",
        "text": "Você esconde seus verdadeiros objetivos, emoções ou motivações, dificultando que outras pessoas percebam o que realmente pretende ou sente. Normalmente é resistido por Intuição."
      },
      {
        "name": "Trapacear",
        "text": "Ao participar de um jogo, aposta, competição ou atividade em que seja possível obter vantagem através de trapaça, você pode realizar um teste de Trapaça. Em caso de sucesso, recebe +1d6 no próximo teste diretamente relacionado àquela atividade. O resultado desse dado é somado ao valor do teste. A trapaça pode ser resistida por Sentidos ou Intuição de alguém que deseja percebê-la. Caso seja descoberta, as consequências dependem da situação."
      },
      {
        "name": "Distrair",
        "text": "Você tenta desviar a atenção de um Ser através de informações, gestos ou outros artifícios enganosos. A distração deve ser plausível diante das circunstâncias."
      }
    ],
    "competencies": [
      {
        "name": "Manipulação",
        "description": "Você conhece técnicas deliberadas de construção de mentiras e controle de narrativas.",
        "uses": [
          {
            "name": "Construir Mentira",
            "text": "Com preparação, você cria uma história falsa estruturada e coerente. Realize um teste de Trapaça durante a preparação; seu resultado pode ser utilizado posteriormente contra tentativas de encontrar contradições na história enquanto novas evidências não a comprometerem."
          }
        ],
        "specializations": [
          {
            "name": "Blefe",
            "ability": "Sustentar Mentira",
            "text": "Quando uma mentira previamente preparada for comprometida por uma informação ou questionamento inesperado, você pode realizar um teste de Trapaça para incorporar uma justificativa coerente à história original, desde que ela ainda possa ser sustentada.",
            "id": "specialization--enganacao--manipulacao--blefe--sustentar-mentira"
          },
          {
            "name": "Golpes",
            "ability": "Esquema",
            "text": "Você pode preparar fraudes que dependam de múltiplas etapas, identidades, documentos ou participantes. Realize um teste de Trapaça durante a preparação; seu resultado é utilizado contra tentativas de perceber inconsistências ou descobrir que o esquema é uma fraude enquanto sua estrutura permanecer intacta.",
            "id": "specialization--enganacao--manipulacao--golpes--esquema"
          },
          {
            "name": "Jogos",
            "ability": "Viciar Jogo",
            "text": "Quando utilizar [Trapacear] durante um jogo de azar ou competição, o +1d6 recebido pode ser aplicado a todos os seus testes diretamente relacionados àquela partida, em vez de apenas ao próximo. O benefício termina quando você falhar em um desses testes ou sua trapaça for descoberta.",
            "id": "specialization--enganacao--manipulacao--jogos--viciar-jogo"
          }
        ],
        "id": "competency--enganacao--manipulacao"
      },
      {
        "name": "Disfarce",
        "description": "Você conhece técnicas destinadas a alterar sua aparência e assumir identidades falsas.",
        "uses": [
          {
            "name": "Disfarçar",
            "text": "Com recursos adequados, você modifica sua aparência para dificultar seu reconhecimento. Realize um teste de Trapaça; o resultado é utilizado contra tentativas posteriores de reconhecê-lo através de sua aparência."
          }
        ],
        "specializations": [
          {
            "name": "Impostura",
            "ability": "Assumir Identidade",
            "text": "Com materiais adequados, tempo de preparação e oportunidade de estudar o alvo, você pode assumir a aparência e imitar características de uma pessoa específica. Realize um teste de Trapaça durante a preparação; seu resultado é utilizado contra tentativas de perceber inconsistências na impostura através de Sentidos ou Intuição, conforme aquilo que estiver sendo analisado.",
            "id": "specialization--enganacao--disfarce--impostura--assumir-identidade"
          },
          {
            "name": "Identidade Falsa",
            "ability": "Criar Persona",
            "text": "Você pode construir uma identidade fictícia completa, incluindo nome, história, profissão, hábitos e informações pessoais coerentes. Após preparar a persona, realize um teste de Trapaça; seu resultado é utilizado contra tentativas de encontrar contradições nela durante interações comuns. A identidade não precisa corresponder a uma pessoa real.",
            "id": "specialization--enganacao--disfarce--identidade-falsa--criar-persona"
          }
        ],
        "id": "competency--enganacao--disfarce"
      }
    ]
  },
  {
    "id": "core:vontade",
    "name": "Vontade",
    "attribute": "POD",
    "description": "Vontade representa sua força mental, disciplina e controle emocional diante de efeitos capazes de abalar ou influenciar sua mente.",
    "uses": [
      {
        "name": "Resistir",
        "text": "Você utiliza Vontade para resistir ou superar efeitos que tentem afetar sua mente ou emoções, como medo, compulsões, manipulações sobrenaturais, sofrimento psicológico e outras formas de influência mental. A Zona de Dificuldade, a Margem Necessária e as consequências de uma falha dependem da fonte do efeito."
      }
    ],
    "competencies": []
  }
];
