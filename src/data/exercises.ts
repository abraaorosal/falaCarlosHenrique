export interface Step {
  text: string
  duration?: number
  isRest?: boolean
}

export interface Exercise {
  id: string
  title: string
  emoji: string
  color: string
  duration: number
  week: 1 | 2 | 3 | 4
  xp: number
  stars: number
  instructions: Step[]
  tip: string
  parentNote: string
  completionMessage: string
}

export interface Achievement {
  id: string
  icon: string
  title: string
  desc: string
}

export interface LevelInfo {
  level: number
  name: string
  xp: number
}

export const LEVELS: LevelInfo[] = [
  { level: 1, name: 'Herói Aprendiz', xp: 0 },
  { level: 2, name: 'Herói Corajoso', xp: 100 },
  { level: 3, name: 'Herói da Voz', xp: 250 },
  { level: 4, name: 'Herói Radiante', xp: 500 },
  { level: 5, name: 'Grande Herói', xp: 1000 },
]

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_day', icon: '🌟', title: 'Primeiro Passo', desc: 'Completou o 1º exercício' },
  { id: 'three_streak', icon: '🔥', title: 'Três em Fila!', desc: '3 dias seguidos' },
  { id: 'week_1', icon: '🏝️', title: 'Ilha Descoberta', desc: 'Completou a semana 1' },
  { id: 'week_2', icon: '⚓', title: 'Mar Aberto', desc: 'Completou a semana 2' },
  { id: 'week_3', icon: '🌋', title: 'Vulcão Domado', desc: 'Completou a semana 3' },
  { id: 'week_4', icon: '👑', title: 'Grande Herói', desc: 'Completou os 30 dias!' },
  { id: 'calm_breath', icon: '🌬️', title: 'Sopro do Vento', desc: 'Fez 10 respirações calmas' },
  { id: 'singer', icon: '🎵', title: 'Voz Melodiosa', desc: 'Completou o exercício de canto' },
  {
    id: 'story_teller',
    icon: '📖',
    title: 'Contador de Histórias',
    desc: 'Completou 7 histórias do dia',
  },
]

export const exercises: Exercise[] = [
  {
    id: 'breathing',
    title: 'Respiração Calma',
    emoji: '🌬️',
    color: 'from-sky-400 to-blue-500',
    duration: 180,
    week: 1,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Senta bem confortável com as costas apoiadas 🪑', duration: 10 },
      { text: 'Coloca uma mão na barriga e outra no peito ✋', duration: 10 },
      { text: 'Inspira pelo nariz devagar... conta 1, 2, 3, 4 🌬️', duration: 5 },
      { text: 'Segura um segundinho... ⏸️', duration: 2 },
      { text: 'Solta o ar pela boca bem devagar, como apagando uma vela 🕯️', duration: 7 },
      { text: 'Ótimo! Repete mais 4 vezes ✨', duration: 56 },
    ],
    tip: 'A barriga deve se mover mais que o peito. Não precisa ser perfeito!',
    parentNote: 'Não associe este exercício a "parar de gaguejar". Apresente como relaxamento antes de falar.',
    completionMessage: 'Incrível, Carlos Henrique! Você respirou com muita calma! 🌬️⭐',
  },
  {
    id: 'stretched_speech',
    title: 'Fala Alongada',
    emoji: '🎤',
    color: 'from-purple-400 to-purple-600',
    duration: 240,
    week: 1,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Vamos falar bem macio e devagar, como mel escorregando 🍯', duration: 18 },
      { text: 'Primeiro eu falo, depois você repete!', duration: 18 },
      { text: '"Boooola" — agora você! 🏀', duration: 15 },
      { text: '"Caaasa" — sua vez! 🏠', duration: 15 },
      { text: '"Meeeeu nome é..." — complete com seu nome! ⭐', duration: 15 },
      { text: '"Eu queeero água" — devagarzinho!', duration: 15 },
      { text: '"Hoooje eu fui à escola" — suave e calmo!', duration: 15 },
    ],
    tip: 'Modele você mesmo primeiro. O início da frase deve "escorregar" suavemente.',
    parentNote: 'Se a criança travar, não peça para repetir. Apenas modele de novo e avance.',
    completionMessage: 'Sua voz ficou suave como mel! 🍯🎤',
  },
  {
    id: 'naming',
    title: 'Caçador de Palavras',
    emoji: '🔍',
    color: 'from-green-400 to-emerald-500',
    duration: 300,
    week: 1,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Vamos caçar palavras! Olha ao redor da sala 👀', duration: 18 },
      { text: 'Aponta para um objeto e fala o nome dele devagar', duration: 20 },
      { text: 'Exemplo: "isso é uma... caaadeira" 🪑', duration: 20 },
      { text: 'Agora você! Aponta para algo e me conta o que é 🔍', duration: 30 },
      { text: 'Muito bem! Agora faz uma frase: "Esse é meu livro vermelho" 📗', duration: 30 },
      { text: 'Escolhe mais 5 objetos — você é o melhor caçador! ⭐', duration: 60 },
    ],
    tip: 'Espere de 3 a 5 segundos antes de ajudar. Mantenha expressão neutra se houver bloqueio.',
    parentNote: 'Se houver bloqueio: mantenha olhar calmo, não complete a palavra. Se não conseguir, fale naturalmente e siga em frente.',
    completionMessage: 'Carlos Henrique caçou todas as palavras! 🔍✨',
  },
  {
    id: 'rhythm',
    title: 'Ritmo das Palmas',
    emoji: '👏',
    color: 'from-yellow-400 to-orange-400',
    duration: 300,
    week: 2,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Vamos bater palma para cada pedacinho da palavra! É como uma dança! 🎵', duration: 18 },
      { text: '"CA-SA" — duas palmas! 👏👏', duration: 15 },
      { text: '"BO-NE-CA" — três palmas! 👏👏👏', duration: 15 },
      { text: '"TE-LE-FO-NE" — quatro palmas! 👏👏👏👏', duration: 15 },
      { text: 'Agora frases! "EU / QUE-RO / Á-GUA" 💧', duration: 20 },
      { text: '"HO-JE / TEM / FU-TE-BOL" ⚽ — bate devagaaaaar!', duration: 20 },
      { text: 'Você escolhe uma palavra! Quantas palmas tem?', duration: 30 },
    ],
    tip: 'O ritmo deve ser LENTO e calmo, não rápido. Use mesa, tambor de brinquedo ou a própria perna.',
    parentNote: 'Transforme em jogo. A fala fica mais previsível com o ritmo. Bater rápido demais atrapalha.',
    completionMessage: 'Carlos Henrique arrasou no ritmo! 🎵👏',
  },
  {
    id: 'reading',
    title: 'Leitura Aventureira',
    emoji: '📖',
    color: 'from-blue-400 to-indigo-500',
    duration: 360,
    week: 2,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Pega seu livro favorito! Vamos ler juntos como uma equipe 📖', duration: 18 },
      { text: 'Eu leio uma parte... você completa o final!', duration: 18 },
      { text: 'Exemplo — eu: "O cachorro..." — você: "correu!" 🐕', duration: 20 },
      { text: 'Agora lemos JUNTOS ao mesmo tempo, bem devagar', duration: 30 },
      { text: 'Sua vez! Lê sozinho uma frase curtinha ⭐', duration: 30 },
      { text: 'Mais uma frase! Você consegue! 💪', duration: 30 },
    ],
    tip: 'Semana 1-3: completar palavras. Semana 2: completar frases. Depois: ler frases inteiras.',
    parentNote: 'Elogie o esforço, não a perfeição. "Que legal você leu isso!" é melhor que "que fluente".',
    completionMessage: 'Leitura do Carlos concluída! Você foi incrível! 📖🌟',
  },
  {
    id: 'singing',
    title: 'Voz Melodiosa',
    emoji: '🎵',
    color: 'from-pink-400 to-rose-500',
    duration: 300,
    week: 2,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Gagueira some quando a gente canta! Vamos usar isso! 🎵', duration: 18 },
      { text: 'Escolhe sua música favorita — qual é? 🎶', duration: 18 },
      { text: 'Vamos cantar juntos primeiro! 🎤', duration: 40 },
      { text: 'Agora mais devagar... como um coral suave 🕊️', duration: 30 },
      { text: 'Pega um verso e fala como se fosse quase cantando', duration: 30 },
      { text: 'Agora fala normal, mas mantém a suavidade do canto 🌟', duration: 30 },
    ],
    tip: 'A transição é: cantar → falar ritmado → fala natural suave. Não apresse.',
    parentNote: 'A gagueira reduz durante o canto porque o ritmo e tom são previsíveis. Use isso como ponte para a fala.',
    completionMessage: 'A voz do Carlos virou música! 🎵👑',
  },
  {
    id: 'soft_start',
    title: 'Começo Suave',
    emoji: '🌅',
    color: 'from-orange-300 to-amber-400',
    duration: 240,
    week: 3,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Vamos aprender a começar as frases bem suaves, como o sol nascendo 🌅', duration: 18 },
      { text: 'A primeira palavra sai levinha, sem força!', duration: 18 },
      { text: '"eu... quero água" — veja como começa leve 💧', duration: 20 },
      { text: 'Sua vez: "eu quero brincar" — começa suave! 🎮', duration: 20 },
      { text: '"eu estou feliz" — levinho na primeira palavra! 😊', duration: 20 },
      { text: 'Agora em voz baixinha primeiro, depois normal', duration: 30 },
      { text: "Use na vida real: pede um copo d'água com começo suave 🌟", duration: 20 },
    ],
    tip: 'Mostre na prática. Não diga "força menos" de forma abstrata — demonstre o início suave.',
    parentNote: 'Treine em voz baixa primeiro, depois em voz normal. Use em situações reais do dia.',
    completionMessage: 'Seu começo ficou suave como o amanhecer! 🌅⭐',
  },
  {
    id: 'pause',
    title: 'Pausa Poderosa',
    emoji: '⏸️',
    color: 'from-teal-400 to-cyan-500',
    duration: 240,
    week: 3,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Sabia que pausar durante a fala é sinal de herói? ⏸️', duration: 18 },
      { text: '"Pausa não é erro — é fôlego de herói!" 💪', duration: 18 },
      { text: 'Exemplo: "Hoje... eu fui... para a escola." — ouve como soa bem!', duration: 15 },
      { text: 'Repete comigo: "Hoje... eu fui... para a escola." 🏫', duration: 20 },
      { text: '"Eu gosto... de brincar... no parque." ⛲', duration: 20 },
      { text: 'Agora responde: o que você comeu hoje? Pode pausar!', duration: 30 },
    ],
    tip: 'A pausa deve ser natural, não exagerada. Respire na pausa.',
    parentNote: 'Normalize as pausas. Diga: "Eu também faço isso quando estou pensando!"',
    completionMessage: 'Você usou a Pausa Poderosa, Carlos Henrique! ⏸️🦸',
  },
  {
    id: 'image_sentences',
    title: 'Histórias em Imagem',
    emoji: '🖼️',
    color: 'from-violet-400 to-purple-600',
    duration: 360,
    week: 3,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Olha para uma imagem ou foto — pode ser do celular! 🖼️', duration: 18 },
      { text: 'Vamos montar uma frase em blocos, passo a passo', duration: 18 },
      { text: 'Primeiro: "Quem é?" — fala só isso!', duration: 20 },
      { text: 'Segundo: "O que está fazendo?" 🏃', duration: 20 },
      { text: 'Terceiro: "Onde está?" 🌍', duration: 20 },
      { text: 'Junta tudo: "O menino... está correndo... no parque!" 🌟', duration: 30 },
      { text: 'Você escolhe uma foto e faz a sua história! 📸', duration: 60 },
    ],
    tip: 'Se estiver difícil, faça em blocos separados antes de juntar.',
    parentNote: 'Dividir em blocos reduz a carga cognitiva e facilita a fluência.',
    completionMessage: 'Carlos Henrique criou histórias incríveis! 🖼️✨',
  },
  {
    id: 'mirror',
    title: 'Missão Espelho',
    emoji: '🪞',
    color: 'from-fuchsia-400 to-pink-500',
    duration: 240,
    week: 4,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Vamos para na frente do espelho — você vai ver o Carlos Henrique brilhando! 🪞', duration: 18 },
      { text: 'Primeiro, careta party! Sorri, abre e fecha a boca 😁😮', duration: 20 },
      { text: 'Isso relaxa o rosto para falar. Faz comigo!', duration: 20 },
      { text: 'Agora: fala seu nome olhando no espelho — calmo e orgulhoso 👑', duration: 15 },
      { text: '"Eu sou o Carlos Henrique!" — fala com calma para o espelho! 🦸', duration: 15 },
      { text: 'Conta algo legal que aconteceu hoje olhando para você mesmo 🌟', duration: 30 },
    ],
    tip: 'O foco NÃO é vigiar defeitos — é perceber que falar pode ser feito com calma.',
    parentNote: 'Não corrija a fala durante este exercício. É um exercício de autopercepção positiva.',
    completionMessage: 'Carlos Henrique se viu como o campeão que é! 🪞👑',
  },
  {
    id: 'questions',
    title: 'Jogo das Perguntas',
    emoji: '❓',
    color: 'from-lime-400 to-green-500',
    duration: 420,
    week: 4,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Hora do jogo de perguntas! Uma pergunta de cada vez, sem pressa ❓', duration: 18 },
      { text: '"Qual seu desenho favorito?" — você tem todo o tempo do mundo! 📺', duration: 40 },
      { text: '"O que você mais gostou hoje?" ⭐', duration: 40 },
      { text: '"Qual brincadeira você quer fazer amanhã?" 🎮', duration: 40 },
      { text: '"Se você fosse um super-herói, qual seria seu poder?" 🦸', duration: 40 },
      { text: 'Agora você me pergunta algo! Eu respondo! 😄', duration: 40 },
    ],
    tip: 'Espere até ele concluir. Não corrija no meio. Mostre interesse genuíno na resposta.',
    parentNote: 'Não emende perguntas sem dar tempo. Demonstre interesse no CONTEÚDO, não na forma da fala.',
    completionMessage: 'Conversou como um campeão, Carlos Henrique! ❓💬',
  },
  {
    id: 'daily_story',
    title: 'História do Dia',
    emoji: '🌙',
    color: 'from-indigo-400 to-blue-700',
    duration: 300,
    week: 4,
    xp: 20,
    stars: 10,
    instructions: [
      { text: 'Hora da história do dia! O que aconteceu de legal hoje? 🌙', duration: 18 },
      { text: '"Me conta uma coisa boa que aconteceu hoje!" 😊', duration: 40 },
      { text: 'Se travar: "Onde foi?" — só isso por enquanto 📍', duration: 30 },
      { text: '"Com quem você estava?" 👫', duration: 30 },
      { text: '"O que aconteceu depois?" 📖', duration: 30 },
      { text: 'Vou repetir o que você contou para mostrar que ouvi! 👂', duration: 30 },
    ],
    tip: 'Ao final, repita parte do que a criança contou: "Entendi, você brincou no recreio e..."',
    parentNote: 'NÃO tente melhorar a forma. Valorize o CONTEÚDO. Repetir o que foi dito mostra escuta verdadeira.',
    completionMessage: 'Que história incrível, Carlos Henrique! 🌙⭐',
  },
]

export const exerciseMap = Object.fromEntries(exercises.map((exercise) => [exercise.id, exercise])) as Record<
  string,
  Exercise
>

export const dailyPlan: Record<number, string[]> = {
  1: ['breathing', 'stretched_speech', 'naming'],
  2: ['breathing', 'stretched_speech', 'naming'],
  3: ['breathing', 'stretched_speech', 'naming'],
  4: ['breathing', 'stretched_speech', 'naming'],
  5: ['breathing', 'stretched_speech', 'naming'],
  6: ['breathing', 'stretched_speech', 'naming'],
  7: ['breathing', 'stretched_speech', 'naming'],
  8: ['breathing', 'rhythm', 'reading', 'singing'],
  9: ['breathing', 'rhythm', 'reading', 'singing'],
  10: ['breathing', 'rhythm', 'reading', 'singing'],
  11: ['breathing', 'rhythm', 'reading', 'singing'],
  12: ['breathing', 'rhythm', 'reading', 'singing'],
  13: ['breathing', 'rhythm', 'reading', 'singing'],
  14: ['breathing', 'rhythm', 'reading', 'singing'],
  15: ['soft_start', 'pause', 'image_sentences', 'questions'],
  16: ['soft_start', 'pause', 'image_sentences', 'questions'],
  17: ['soft_start', 'pause', 'image_sentences', 'questions'],
  18: ['soft_start', 'pause', 'image_sentences', 'questions'],
  19: ['soft_start', 'pause', 'image_sentences', 'questions'],
  20: ['soft_start', 'pause', 'image_sentences', 'questions'],
  21: ['soft_start', 'pause', 'image_sentences', 'questions'],
  22: ['breathing', 'mirror', 'daily_story'],
  23: ['rhythm', 'soft_start', 'questions'],
  24: ['breathing', 'reading', 'daily_story'],
  25: ['soft_start', 'pause', 'mirror'],
  26: ['rhythm', 'image_sentences', 'questions'],
  27: ['breathing', 'singing', 'daily_story'],
  28: ['soft_start', 'reading', 'mirror'],
  29: ['breathing', 'rhythm', 'questions'],
  30: ['breathing', 'stretched_speech', 'naming', 'daily_story'],
}
