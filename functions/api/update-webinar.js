const REPO = 'lotear-repositorio/lotear-lp-isca-webnario';
const FILE = 'index.html';
// Pagina da aula (anuncios): recebe a mesma data, depois da principal.
const FILE_AULA = 'webinar/index.html';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json',
};

async function getFileFromGitHub(token, file = FILE) {
  const api = `https://api.github.com/repos/${REPO}/contents/${file}`;
  const resp = await fetch(api, {
    headers: { Authorization: `token ${token}`, 'User-Agent': 'cloudflare-pages-function' },
  });
  if (!resp.ok) throw new Error('Falha ao buscar arquivo do GitHub');
  return resp.json();
}

function b64ToUtf8(b64) {
  const binary = atob(b64.replace(/\n/g, ''));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder('utf-8').decode(bytes);
}

function utf8ToB64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

const json = (data, status) => new Response(JSON.stringify(data), { status, headers: CORS });

// Compara os hashes, para o tempo de resposta nao revelar a senha.
async function senhaConfere(recebida, correta) {
  if (typeof recebida !== 'string' || !recebida) return false;
  const hash = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
  const [a, b] = await Promise.all([hash(recebida), hash(correta)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

// date e time vao parar dentro de um <script> do index.html: so passam neste formato exato.
function dataValida(date) {
  if (typeof date !== 'string') return false;
  const m = /^(\d{2})\/(\d{2})\/(20\d{2})$/.exec(date);
  if (!m) return false;
  const [d, mes, ano] = [+m[1], +m[2], +m[3]];
  const dt = new Date(Date.UTC(ano, mes - 1, d));
  return dt.getUTCFullYear() === ano && dt.getUTCMonth() === mes - 1 && dt.getUTCDate() === d;
}

function horaValida(time) {
  return typeof time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

export async function onRequestGet(context) {
  const token = context.env.GITHUB_TOKEN;
  if (!token) return new Response(JSON.stringify({ error: 'GITHUB_TOKEN nao configurado' }), { status: 500, headers: CORS });

  try {
    const fileData = await getFileFromGitHub(token);
    const content = b64ToUtf8(fileData.content);
    const m = content.match(/webinarDate:\{date:'([^']+)',time:'([^']+)'\}/);
    if (!m) return new Response(JSON.stringify({ error: 'webinarDate nao encontrado' }), { status: 422, headers: CORS });
    return new Response(JSON.stringify({ ok: true, date: m[1], time: m[2] }), { status: 200, headers: CORS });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 502, headers: CORS });
  }
}

export async function onRequestPost(context) {
  const senha = context.env.ADMIN_PASSWORD;
  if (!senha) return json({ error: 'ADMIN_PASSWORD nao configurada' }, 500);

  let body;
  try { body = await context.request.json(); } catch {
    return json({ error: 'Payload invalido' }, 400);
  }

  if (!(await senhaConfere(body?.password, senha))) {
    await new Promise((r) => setTimeout(r, 800));
    return json({ error: 'Senha incorreta' }, 401);
  }

  const { date, time } = body;
  if (!dataValida(date)) return json({ error: 'Data invalida (use dd/mm/aaaa)' }, 400);
  if (!horaValida(time)) return json({ error: 'Horario invalido (use hh:mm)' }, 400);

  const token = context.env.GITHUB_TOKEN;
  if (!token) return json({ error: 'GITHUB_TOKEN nao configurado' }, 500);

  try {
    const commit = await gravarData(token, FILE, date, time);

    // A pagina principal ja foi salva: falha aqui vira aviso, nunca erro dela.
    let commitAula = null;
    let aviso;
    try {
      commitAula = await gravarData(token, FILE_AULA, date, time);
    } catch (e) {
      aviso = `A pagina /webinar NAO foi atualizada: ${e.message}. Salve de novo.`;
    }

    if (!commit && !commitAula && !aviso) return json({ error: 'Essa data e esse horario ja estao na pagina' }, 422);

    return json({ ok: true, sha: commit || commitAula || '', date, time, aviso }, 200);
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 502, headers: CORS });
  }
}

// Grava a data num arquivo do site. Devolve o commit, ou null se ja estava assim.
async function gravarData(token, file, date, time) {
  const fileData = await getFileFromGitHub(token, file);
  const content = b64ToUtf8(fileData.content);

  const configRe = /webinarDate:\{date:'[^']+',time:'[^']+'\}/;
  if (!configRe.test(content)) throw new Error('webinarDate nao encontrado no arquivo');

  // A mesma data vai para o JSON-LD do Event, que Google e IAs leem sem rodar JavaScript.
  const [dia, mes, ano] = date.split('/');
  const updated = content
    .replace(configRe, `webinarDate:{date:'${date}',time:'${time}'}`)
    .replace(/"startDate":"[^"]*"/, `"startDate":"${ano}-${mes}-${dia}T${time}:00-03:00"`);

  if (updated === content) return null;

  const putResp = await fetch(`https://api.github.com/repos/${REPO}/contents/${file}`, {
    method: 'PUT',
    headers: { Authorization: `token ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'cloudflare-pages-function' },
    body: JSON.stringify({ message: `admin: atualiza webinario para ${date} ${time} (${file})`, content: utf8ToB64(updated), sha: fileData.sha }),
  });

  if (!putResp.ok) { const err = await putResp.json(); throw new Error(err.message || 'Falha no commit'); }
  const result = await putResp.json();
  return result.commit.sha.slice(0, 7);
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}
