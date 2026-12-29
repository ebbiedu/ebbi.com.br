export interface Dimensao {
  key: string;
  name: string;
  full: string;
  color: string;
  qs: string[];
}

export const escala: string[] = ['Nunca', 'Raramente', 'Às vezes', 'Frequentemente', 'Consistentemente'];

export const avisoClinico: string =
  'esta é uma ferramenta educativa de autorreflexão. Ela não avalia saúde mental, não diagnostica pessoas, não determina conformidade legal e não substitui a identificação e avaliação de riscos ocupacionais no PGR/GRO, nem os procedimentos internos de RH, SST, compliance ou canais de denúncia.';

export const dimensoes: Dimensao[] = [
{key:'escuta',name:'Escuta',full:'Escuta ativa',color:'#3156e8',qs:[
'Quando alguém relata uma dificuldade, procuro compreender antes de explicar, corrigir ou defender minha posição.',
'Faço perguntas para esclarecer fatos e necessidades antes de chegar a uma conclusão.',
'Consigo ouvir críticas ou discordâncias sem interromper ou transformar a conversa imediatamente em defesa.'
]},
{key:'sobrecarga',name:'Sobrecarga',full:'Gestão da sobrecarga',color:'#7b4ce1',qs:[
'Percebo quando a quantidade de trabalho começa a superar de forma persistente o tempo, os recursos ou a capacidade disponível.',
'Reavalio prioridades, prazos ou recursos quando identifico sobrecarga relevante na equipe.',
'Evito tratar urgência permanente e jornadas excessivas como sinais normais de comprometimento.'
]},
{key:'cobranca',name:'Cobrança',full:'Cobrança respeitosa',color:'#ef7a52',qs:[
'Cobro resultados descrevendo fatos, expectativas e próximos passos, sem atacar a identidade da pessoa.',
'Evito humilhar, ameaçar, ironizar ou expor alguém para conseguir desempenho.',
'Mesmo sob pressão, procuro manter firmeza com respeito na forma de comunicar desvios.'
]},
{key:'assedio',name:'Assédio',full:'Prevenção de assédio e violência',color:'#f2b84b',qs:[
'Reconheço sinais de comportamentos que podem configurar assédio, violência ou constrangimento no trabalho.',
'Intervenho quando presencio comportamento claramente inadequado, independentemente de quem o pratica.',
'Sei quais canais e áreas internas devem ser acionados quando recebo um relato sensível.'
]},
{key:'seguranca',name:'Segurança',full:'Segurança para falar',color:'#1ca6d9',qs:[
'Minhas pessoas conseguem trazer problemas e más notícias sem precisar esconder a situação por medo da minha reação.',
'Crio espaço para que a equipe discorde de mim de maneira respeitosa.',
'Quando alguém aponta um risco ou erro, valorizo a informação antes de procurar culpados.'
]},
{key:'clareza',name:'Clareza',full:'Clareza de papéis e prioridades',color:'#6791e9',qs:[
'A equipe entende com clareza suas responsabilidades e o que é prioridade no momento.',
'Quando prioridades mudam, explico o que deixou de ser prioridade em vez de apenas adicionar novas demandas.',
'Alinho expectativas para reduzir ambiguidade, retrabalho e conflitos de responsabilidade.'
]},
{key:'apoio',name:'Apoio',full:'Apoio e relações no time',color:'#4ca37a',qs:[
'Demonstro disponibilidade para apoiar quando a equipe encontra obstáculos relevantes.',
'Atuo quando conflitos interpessoais começam a prejudicar cooperação ou respeito.',
'Procuro distribuir atenção e oportunidades de forma justa, evitando favoritismos percebidos.'
]},
{key:'autocontrole',name:'Autocontrole',full:'Autocontrole do gestor',color:'#8b67d9',qs:[
'Percebo quando estou emocionalmente reativo antes de responder a um erro, atraso ou conflito.',
'Consigo desacelerar minha resposta quando noto irritação, ansiedade ou impulso de confronto.',
'Revejo minha própria participação quando uma conversa com a equipe termina pior do que começou.'
]},
{key:'prevencao',name:'Prevenção',full:'Gestão preventiva dos riscos',color:'#e66c8b',qs:[
'Procuro entender o trabalho real com quem executa a atividade, e não apenas pelos indicadores ou procedimentos.',
'Quando surge um problema recorrente, investigo causas da organização do trabalho antes de atribuí-lo apenas à pessoa.',
'Acompanho se as ações tomadas realmente reduziram o problema ou se precisam ser ajustadas.'
]},
{key:'exemplo',name:'Exemplo',full:'Exemplo e coerência',color:'#f09b59',qs:[
'Meu comportamento cotidiano é coerente com as atitudes que cobro da equipe.',
'Não tolero em pessoas de alto desempenho comportamentos que eu reprovaria nos demais.',
'Em situações de pressão, procuro ser o exemplo do padrão de respeito e responsabilidade que espero do time.'
]}
];

/** Ponto do eixo `i` do radar, à distância `raio` do centro. */
export function ponto(i: number, raio: number): [number, number] {
  const angulo: number = -Math.PI / 2 + (i * 2 * Math.PI) / 10;
  return [Math.cos(angulo) * raio, Math.sin(angulo) * raio];
}

export function poligono(raios: number[]): string {
  return raios.map((r, i) => ponto(i, r).map((v) => v.toFixed(1)).join(',')).join(' ');
}
