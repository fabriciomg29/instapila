// POST /api/lista — inscrição na lista de espera. Nunca registrar o e-mail em log (LGPD).
type Env = {
  DB: { prepare(sql: string): { bind(...v: string[]): { run(): Promise<unknown> } } };
};

const LIMITE_BYTES = 2000;
// Só os caracteres comuns: sem aspas, ponto e vírgula ou parênteses, o e-mail não vira comando
// ao ser copiado para o SQL de exclusão (README) ou para uma planilha.
const FORMATO = /^[a-z0-9._%+-]+@(?:[a-z0-9-]+\.)+[a-z]{2,}$/;
// O public/_headers da Cloudflare não vale para funções: os cabeçalhos vão aqui.
const CABECALHOS = { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  const querJson = (request.headers.get('content-type') ?? '').includes('application/json');

  const responder = (status: number, erro?: string) => {
    // Sem JavaScript, o formulário é enviado direto: redireciona em vez de mostrar JSON.
    if (!querJson && status === 200) return new Response(null, { status: 303, headers: { ...CABECALHOS, location: new URL('/obrigado', request.url).href } });
    return Response.json(erro ? { ok: false, erro } : { ok: true }, { status, headers: CABECALHOS });
  };

  const origem = request.headers.get('origin');
  if (origem && origem !== new URL(request.url).origin) return responder(403, 'origem');

  if (Number(request.headers.get('content-length') ?? 0) > LIMITE_BYTES) return responder(413, 'tamanho');
  const corpo = await request.text();
  if (corpo.length > LIMITE_BYTES) return responder(413, 'tamanho');

  let dados: Record<string, unknown> | null;
  try {
    dados = querJson ? JSON.parse(corpo) : Object.fromEntries(new URLSearchParams(corpo));
  } catch {
    return responder(400, 'formato');
  }

  // Campo invisível: só robôs preenchem. Responde como sucesso e não grava.
  if (dados?.website) return responder(200);

  const email = typeof dados?.email === 'string' ? dados.email.trim().toLowerCase() : '';
  if (email.length > 254 || !FORMATO.test(email)) return responder(400, 'email');

  try {
    // Repetido responde igual a novo: não revela quem já está na lista.
    await env.DB.prepare('INSERT INTO inscricao (email) VALUES (?) ON CONFLICT(email) DO NOTHING').bind(email).run();
  } catch {
    console.error('lista: falha ao gravar');
    return responder(500, 'servidor');
  }
  return responder(200);
}
