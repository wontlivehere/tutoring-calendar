// 방명록: Supabase의 messages 테이블을 읽고 씁니다. 연결 정보는 .env.local에서 가져와요.
const URL_ = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const LIMIT = 50;

const form = document.getElementById('gform');
const list = document.getElementById('glist');
const status = document.getElementById('gmsg');
const button = form.querySelector('button');

const say = (text, err) => {
  status.textContent = text;
  status.className = err ? 'err' : '';
};

async function api(query, options = {}) {
  const res = await fetch(`${URL_}/rest/v1/messages${query}`, {
    ...options,
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, ...options.headers },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
  return res;
}

const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Seoul',
});

// 방문자가 쓴 글은 textContent로만 넣어요. (글 속의 HTML·스크립트가 실행되지 않게)
function item({ name, content, created_at }) {
  const li = document.createElement('li');
  const head = document.createElement('div');
  const who = document.createElement('b');
  const when = document.createElement('time');
  const body = document.createElement('p');
  who.textContent = name;
  when.textContent = dateFormat.format(new Date(created_at));
  when.dateTime = created_at;
  body.textContent = content;
  head.append(who, when);
  li.append(head, body);
  return li;
}

async function load() {
  const res = await api(
    `?select=id,name,content,created_at&order=created_at.desc,id.desc&limit=${LIMIT}`,
  );
  const rows = await res.json();
  list.replaceChildren(...rows.map(item));
  return rows.length;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = form.elements.name.value.trim();
  const content = form.elements.content.value.trim();
  if (!name || !content) return say('이름과 내용을 모두 적어 주세요.', true);

  button.disabled = true;
  say('남기는 중이에요…');
  try {
    await api('', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ name, content }),
    });
  } catch (err) {
    console.error(err);
    say('글을 남기지 못했어요. 잠시 후 다시 시도해 주세요.', true);
    button.disabled = false;
    return;
  }
  form.elements.content.value = '';
  button.disabled = false;
  try {
    await load();
    say('방명록을 남겼어요. 고마워요!');
  } catch (err) {
    console.error(err);
    say('글은 저장됐지만 목록을 새로 불러오지 못했어요. 새로고침해 주세요.', true);
  }
});

if (!URL_ || !KEY) {
  say('Supabase 연결 정보가 없어요. .env.local을 확인해 주세요.', true);
} else {
  button.disabled = false;
  say('방명록을 불러오는 중이에요…');
  load()
    .then((n) => say(n ? '' : '아직 글이 없어요. 첫 글을 남겨 주세요!'))
    .catch((err) => {
      console.error(err);
      say('방명록을 불러오지 못했어요. 새로고침해 주세요.', true);
    });
}
