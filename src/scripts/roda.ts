import { dimensoes, poligono, ponto } from '../data/roda';

const RAIO: number = 120;
const total: number = dimensoes.length * 3;

function el<T extends Element = HTMLElement>(id: string): T {
  return document.getElementById(id) as unknown as T;
}
const form: HTMLFormElement = el('form');
const erro: HTMLElement = el('erro');
const resultado: HTMLElement = el('resultado');

function marcadas(filtro: string = ''): HTMLInputElement[] {
  return [...form.querySelectorAll<HTMLInputElement>(`input${filtro}:checked`)];
}
function formatar(v: number): string {
  return v.toFixed(1).replace('.', ',');
}
function classificar(v: number): string {
  if (v >= 4.2) return 'Comportamento percebido como bastante consistente.';
  if (v >= 3.4) return 'Boa base, com espaço para ganhar consistência.';
  if (v >= 2.6) return 'Atenção: há oportunidade clara de desenvolvimento.';
  return 'Prioridade: vale observar este eixo no trabalho real e testar mudanças pequenas.';
}
function atualizarProgresso(): void {
  const n: number = marcadas().length;
  el('progresso-texto').textContent = `${n} de ${total} respostas`;
  el('progresso-pct').textContent = `${Math.round((n / total) * 100)}%`;
  el<HTMLProgressElement>('progresso').value = n;
}

form.addEventListener('change', (e: Event) => {
  (e.target as Element).closest('fieldset')?.classList.remove('falta');
  atualizarProgresso();
});

form.addEventListener('submit', (e: SubmitEvent) => {
  e.preventDefault();
  const faltam: number = total - marcadas().length;
  if (faltam > 0) {
    const primeira: HTMLFieldSetElement = [...form.querySelectorAll('fieldset')].find(
      (f) => !f.querySelector('input:checked'),
    )!;
    primeira.classList.add('falta');
    erro.textContent = `${faltam === 1 ? 'Falta 1 resposta' : `Faltam ${faltam} respostas`}. Comece pela pergunta destacada.`;
    primeira.querySelector('input')!.focus({ preventScroll: true });
    primeira.scrollIntoView({ block: 'center' });
    return;
  }
  erro.textContent = '';

  const notas: number[] = dimensoes.map((d) => {
    const valores: number[] = marcadas(`[data-dim="${d.key}"]`).map((i) => Number(i.value));
    return valores.reduce((a, b) => a + b, 0) / valores.length;
  });
  const media: number = notas.reduce((a, b) => a + b, 0) / notas.length;
  el('media').textContent = formatar(media);
  el('media-texto').textContent =
    `${classificar(media)} Esta média é apenas uma síntese de autorreflexão, não é indicador de conformidade com a NR-1.`;

  const ordem: number[] = notas.map((_, i) => i).sort((a, b) => notas[b] - notas[a]);
  const resumo = (i: number): string => `${dimensoes[i].full}: ${formatar(notas[i])}/5. ${classificar(notas[i])}`;
  el('forte').textContent = resumo(ordem[0]);
  el('fraco').textContent = resumo(ordem[ordem.length - 1]);
  el('lista').querySelectorAll('dd').forEach((dd, i) => { dd.textContent = formatar(notas[i]); });

  const raios: number[] = notas.map((n) => (RAIO * n) / 5);
  el<SVGPolygonElement>('area').setAttribute('points', poligono(raios));
  resultado.querySelectorAll('.marcador').forEach((c, i) => {
    const [x, y]: [number, number] = ponto(i, raios[i]);
    c.setAttribute('cx', String(x));
    c.setAttribute('cy', String(y));
  });

  resultado.hidden = false;
  el('resultado-titulo').focus({ preventScroll: true });
  resultado.scrollIntoView();
});

form.addEventListener('reset', () => {
  form.querySelectorAll('.falta').forEach((f) => f.classList.remove('falta'));
  erro.textContent = '';
  resultado.hidden = true;
  // O reset só limpa os campos depois deste evento.
  setTimeout(atualizarProgresso);
});
el('imprimir').addEventListener('click', () => window.print());
// O navegador pode restaurar respostas ao voltar para a página.
atualizarProgresso();
