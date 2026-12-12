// Question types: mcq [question, options, answerIndex] | gap [sentence, answer] | write
const PARTS = [
 {t:'📖 قراءة 1', h:'Part 1: اللافتات والرسائل القصيرة', c:'#e0447c', items:[
  {text:'SPORTS HALL\nClosed on Friday for painting.\nBasketball practice will be in the playground.', mcq:['What should players do on Friday?',['Stay at home','Practise outside','Help to paint'],1]},
  {text:'Sam, I left my science book at your house. Can you bring it to school tomorrow? – Lina', mcq:['Why did Lina write?',['To ask Sam to return something','To invite Sam home','To offer Sam a book'],0]}]},
 {t:'📖 قراءة 2', h:'Part 2: المطابقة بين ثلاثة أشخاص', c:'#f07b16', text:'Adam: I started swimming when I was six. Now I train every morning.\nBen: I love tennis because I play it with my dad at weekends.\nCarl: I joined a football team last month. I am still learning.', items:[
  {mcq:['Who has started a sport recently?',['Adam','Ben','Carl'],2]},
  {mcq:['Who does a sport with someone in his family?',['Adam','Ben','Carl'],1]},
  {mcq:['Who practises every day?',['Adam','Ben','Carl'],0]}]},
 {t:'📖 قراءة 3', h:'Part 3: نص طويل واختيار من متعدد', c:'#b58900', text:'When Maya was ten, her grandmother gave her an old camera. At first, Maya only took photos of her cat. One day, her teacher saw the photos and asked her to take pictures for the school magazine. Maya felt nervous, but she agreed. Now she never leaves home without the camera.', items:[
  {mcq:['Where did Maya get her first camera?',['From a teacher','From a family member','From a magazine'],1]},
  {mcq:['How did Maya feel about the magazine job at first?',['worried','bored','angry'],0]}]},
 {t:'📖 قراءة 4', h:'Part 4: اختر الكلمة المناسبة', c:'#3a9b35', text:'Dolphins are very clever animals. They (1) ___ in groups and (2) ___ each other when there is danger.', items:[
  {mcq:['(1)',['live','stay at','exist of'],0]},
  {mcq:['(2)',['make','help','give'],1]}]},
 {t:'✏️ قراءة 5', h:'Part 5: اكتب كلمة واحدة', c:'#0e9488', items:[
  {gap:['I am writing ___ tell you about my holiday.','to']},
  {gap:['We stayed in a hotel ___ was near the beach.','which|that']},
  {gap:['Have you ever ___ to London?','been']}]},
 {t:'✉️ كتابة 6', h:'Part 6: كتابة رسالة (25 كلمة على الأقل)', c:'#1479c9', items:[
  {write:25, text:'Your friend Alex is coming to your house on Saturday.\nWrite an email to Alex. Say:\n• what time to come\n• what you will do together\n• what Alex should bring', model:'Hi Alex,\nPlease come to my house at 4 o’clock on Saturday. We can play video games and then make a pizza. Can you bring your new game?\nSee you,\nSami'}]},
 {t:'🖼️ كتابة 7', h:'Part 7: قصة من ثلاث صور (35 كلمة على الأقل)', c:'#6a4bd1', items:[
  {write:35, text:'Write the story shown in the pictures.\n1) 🚲👦🌳   2) 🌧️😟   3) 🏠☕😊', model:'One day, Tom was riding his bike in the park. Suddenly, it started to rain and he was very unhappy because he had no coat. He rode home quickly and had a hot drink. Then he felt happy.'}]},
 {t:'🎧 استماع 1', h:'Part 1: اختر الصورة', c:'#c2378f', audio:1, items:[
  {say:'How do you go to school, Emma? I usually walk, but today it was raining, so my mum took me by car.', mcq:['How did Emma go to school today?',['🚶','🚗','🚌'],1]},
  {say:'Would you like some cake? No thanks. I would love a banana, please.', mcq:['What does the boy want?',['🍰','🍎','🍌'],2]}]},
 {t:'🎧 استماع 2', h:'Part 2: أكمل الملاحظات', c:'#d9534f', audio:2, say:'Welcome to the art club. We meet every Tuesday in room twelve. Please bring an old shirt.', items:[
  {gap:['Day: ___','tuesday']},{gap:['Room number: ___','12|twelve']},{gap:['Bring: an old ___','shirt']}]},
 {t:'🎧 استماع 3', h:'Part 3: محادثة طويلة', c:'#c46a00', audio:3, say:'Did you enjoy the museum, Jack? Yes! The dinosaurs were good, but the space room was the best. How long were you there? About three hours.', items:[
  {mcq:['What did Jack like most?',['the dinosaurs','the space room','the shop'],1]},
  {mcq:['How long was Jack at the museum?',['two hours','three hours','four hours'],1]}]},
 {t:'🎧 استماع 4', h:'Part 4: محادثات قصيرة', c:'#2e8b57', audio:4, items:[
  {say:'Shall we play tennis? I would like to, but I have hurt my arm.', mcq:['Why can’t the girl play?',['She is busy','She is hurt','She has no racket'],1]},
  {say:'This film was too long, but the music was wonderful.', mcq:['What did the boy like?',['the music','the length','the actors'],0]}]},
 {t:'🎧 استماع 5', h:'Part 5: المطابقة', c:'#2b6cb0', audio:5, say:'What did everyone bring to the picnic? Nora brought sandwiches. Omar made a salad. And Huda carried the juice.', items:[
  {mcq:['Nora',['salad','juice','sandwiches'],2]},
  {mcq:['Omar',['salad','juice','sandwiches'],0]},
  {mcq:['Huda',['salad','juice','sandwiches'],1]}]},
 {t:'🗣️ محادثة', h:'Speaking: الجزءان 1 و 2', c:'#7b3fa0', video:1, items:[
  {text:'Part 1 – أجب بجملة كاملة:\nWhat’s your name? How old are you?\nWhere do you live?\nWhat do you like doing at the weekend?', model:'My name is Sara and I’m twelve. I live in a small flat with my family. At the weekend, I like drawing because it is relaxing.'},
  {text:'Part 2 – ناقش مع زميلك: أي هواية تفضل ولماذا؟\n🎨 ⚽ 🎸 📚 🍳', model:'I think playing football is fun because you can play with friends. What about you? Do you like it?'}]}
];

const app = document.getElementById('app'), nav = document.getElementById('nav');
const results = {};
const gradedCount = PARTS.filter(p => p.items.some(q => q.mcq || q.gap)).length + 20;

function el(tag, parent, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  parent.appendChild(e);
  return e;
}
function say(text) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-GB'; u.rate = 0.85;
  speechSynthesis.speak(u);
}
function speak(box, text) {
  el('button', box, 'go', '▶️ استمع').onclick = () => say(text);
}
function qrBlock(box, key, label) {
  const url = 'https://www.cambridge.org/' + key, q = QR[key];
  const d = el('div', box, 'qr');
  d.insertAdjacentHTML('beforeend', `<svg viewBox="-4 -4 ${q.n + 8} ${q.n + 8}" role="img" aria-label="QR"><path d="${q.d}"/></svg>`);
  const info = el('div', d);
  el('div', info, '', label);
  const a = el('a', info, '', url.replace('https://', ''));
  a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.dir = 'ltr';
}
// Approximate conversion from a percentage to the Cambridge English Scale
function estimate(pct) {
  const points = [[43, 100], [67, 120], [87, 133], [93, 140], [100, 150]];
  if (pct < 43) return 'أقل من 100 على مقياس كامبريدج';
  const i = Math.max(1, points.findIndex(p => pct <= p[0]));
  const [x1, y1] = points[i - 1], [x2, y2] = points[i];
  const s = Math.round(y1 + (pct - x1) * (y2 - y1) / (x2 - x1));
  const grade = s >= 140 ? 'Grade A (B1)' : s >= 133 ? 'Grade B (A2)' : s >= 120 ? 'Grade C (A2)' : 'A1';
  return `تقدير تقريبي: ${s} / 150 – ${grade}`;
}
function total() {
  const all = Object.values(results);
  const got = all.reduce((n, r) => n + r[0], 0), max = all.reduce((n, r) => n + r[1], 0);
  document.getElementById('score').textContent = max
    ? `⭐ المجموع: ${got} / ${max} — الاختبارات المسلّمة: ${all.length} / ${gradedCount}` : '';
}

// The student picks their own copy of the book. It is read on the device and never uploaded.
let book = null;
function bookViewer(box, pages) {
  const wrap = el('div', box, 'book');
  const label = el('label', wrap, '', '📄 لإظهار نص السؤال اختر ملف الكتاب (PDF) من جهازك: ');
  const file = el('input', label);
  file.type = 'file'; file.accept = 'application/pdf';
  const show = el('button', wrap, 'go', 'اعرض الأسئلة');
  const view = el('div', wrap);
  const render = async () => {
    view.textContent = 'جارٍ التحميل…';
    try {
      const pdf = await book;
      view.textContent = '';
      for (const n of pages) {
        const pg = await pdf.getPage(n);
        const viewport = pg.getViewport({ scale: 2 });
        const canvas = el('canvas', view);
        canvas.width = viewport.width; canvas.height = viewport.height;
        await pg.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
      }
    } catch (e) {
      view.textContent = 'تعذر فتح الملف. تأكد من اختيار ملف الكتاب وأن الإنترنت متصل.';
    }
  };
  file.onchange = () => {
    if (!file.files[0]) return;
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    book = file.files[0].arrayBuffer().then(data => pdfjsLib.getDocument({ data, isEvalSupported: false }).promise);
    render();
  };
  show.onclick = () => book ? render() : file.click();
}

function build(p, pi, page) {
  page.textContent = '';
  el('h2', page, '', p.h);
  if (p.qr) qrBlock(page, p.qr, '🔊 افتح الصوت، ثم ارجع إلى هذه الصفحة وأجب وأنت تستمع');
  if (p.pages) bookViewer(page, p.pages);
  if (p.video) qrBlock(page, 'Kfs1_speaking_video1', '🎬 فيديو المحادثة');
  if (p.text) el('div', page, 'text en', p.text);
  if (p.say) speak(page, p.say);

  const checks = [], reveals = [];
  p.items.forEach(q => {
    const box = el('div', page);
    if (q.text) el('div', box, q.model && !q.write ? 'text' : 'text en', q.text).dir = 'auto';
    if (q.say) {
      speak(box, q.say);
      reveals.push(() => el('div', box, 'text en', q.say));
    }
    if (q.mcq) {
      const [question, options, answer] = q.mcq;
      el('p', box, 'en', question);
      const list = el('div', box, 'opts en' + (p.audio === 1 || p.row ? ' pics' : ''));
      let chosen = -1;
      const buttons = options.map((o, i) => {
        const b = el('button', list, '', o);
        b.onclick = () => {
          chosen = i;
          buttons.forEach(x => x.classList.toggle('sel', x === b));
        };
        return b;
      });
      checks.push({
        answered: () => chosen >= 0,
        mark: () => {
          const ok = chosen === answer;
          buttons.forEach(b => b.disabled = true);
          buttons[answer].classList.add('ok');
          if (!ok && chosen >= 0) buttons[chosen].classList.add('no');
          el('div', box, 'fb', ok ? '✅ إجابة صحيحة' : `❌ الإجابة الصحيحة: ${options[answer]}`);
          return ok;
        }
      });
    }
    if (q.gap) {
      const [sentence, answer] = q.gap;
      const line = el('p', box, 'en');
      const [before, after] = sentence.split('___');
      line.append(before);
      const input = el('input', line);
      input.size = 8; input.setAttribute('aria-label', 'answer');
      line.append(after);
      checks.push({
        answered: () => input.value.trim() !== '',
        mark: () => {
          const ok = answer.split('|').includes(input.value.trim().toLowerCase());
          input.disabled = true;
          input.className = ok ? 'ok' : 'no';
          el('div', box, 'fb', ok ? '✅ إجابة صحيحة' : `❌ الإجابة الصحيحة: ${answer.replace('|', ' / ')}`);
          return ok;
        }
      });
    }
    let area;
    if (q.write) {
      area = el('textarea', box, 'en');
      const count = el('p', box, '', `عدد الكلمات: 0 / ${q.write}`);
      area.oninput = () => {
        const n = area.value.split(/\s+/).filter(Boolean).length;
        count.textContent = `عدد الكلمات: ${n} / ${q.write} ${n >= q.write ? '✅' : ''}`;
      };
    }
    if (q.model) reveals.push(() => {
      if (area) {
        area.disabled = true;
        const n = area.value.split(/\s+/).filter(Boolean).length;
        el('div', box, 'fb', n >= q.write ? '✅ عدد الكلمات كافٍ. قارن إجابتك بالنموذج، والدرجة يضعها المعلم.' : `⚠️ كتبت ${n} كلمة والمطلوب ${q.write}. قارن إجابتك بالنموذج.`);
      }
      el('div', box, 'text en', '💡 Model answer:\n' + q.model);
    });
  });

  const result = el('div', page, 'result');
  result.setAttribute('role', 'status');
  const submit = el('button', page, 'go', 'Submit – تسليم الاختبار');
  let warned = false;
  submit.onclick = () => {
    const missing = checks.filter(c => !c.answered()).length;
    if (missing && !warned) {
      warned = true;
      result.textContent = `⚠️ بقي ${missing} من الأسئلة دون إجابة. اضغط Submit مرة أخرى للتسليم.`;
      return;
    }
    submit.hidden = true;
    const got = checks.map(c => c.mark()).filter(Boolean).length;
    reveals.forEach(f => f());
    if (checks.length) {
      const pct = Math.round(got / checks.length * 100);
      result.textContent = `درجتك: ${got} / ${checks.length} (${pct}%)${p.row ? '' : '\n' + estimate(pct)}`;
      results[pi] = [got, checks.length];
      total();
    } else result.textContent = 'تم التسليم. راجع الإجابة النموذجية مع معلمك.';
    el('button', page, '', '🔄 إعادة الاختبار').onclick = () => {
      delete results[pi];
      total();
      build(p, pi, page);
    };
  };
}

PARTS.forEach((p, pi) => {
  const tab = el('button', nav, '', p.t);
  const page = el('section', app, 'card');
  page.style.setProperty('--c', p.c);
  page.hidden = pi > 0;
  if (!pi) tab.className = 'on';
  tab.onclick = () => {
    [...app.children].forEach(s => s.hidden = s !== page);
    [...nav.children].forEach(b => b.classList.toggle('on', b === tab));
    speechSynthesis.cancel();
  };
  build(p, pi, page);
});

// Official listening tests: answer sheets only. Students read the questions in their book.
// Order per test: Part 1, Part 2 (typed), Part 3, Part 4, Part 5
const KEYS = [
  ['CCCAC', ['25 june|25th june|june 25|june 25th', 'play|plays', 'band', 't-shirt|tshirt|t shirt', '238'], 'ABBAC', 'CBCBB', 'FCHEG'],
  ['BBCAC', ['bees', '67', 'nature', '275', 'drawing'], 'BBCBA', 'BAAAB', 'FGCDA'],
  ['AABAC', ['history', '5|five', 'cup', 'hartley', '6.10|6:10|ten past six'], 'CAABB', 'CABCA', 'FCHGE'],
  ['CBBAA', ['stafford', 'bikes', 'book', 'cloud|clouds|cloudy', '07763214|0776 3214'], 'BCABC', 'CCACB', 'HEAFD']
];
// PDF page numbers of each listening part in the book
const PAGES = [
  [[18, 19], [20], [21], [22], [23]],
  [[34, 35], [36], [37], [38], [39]],
  [[50, 51], [52], [53], [54], [55]],
  [[66, 67], [68], [69], [70], [71]]
];
KEYS.forEach((key, t) => {
  const tab = el('button', nav, '', `🎧 اختبار الكتاب ${t + 1}`);
  const page = el('section', app, '');
  page.hidden = true;
  tab.onclick = () => {
    [...app.children].forEach(s => s.hidden = s !== page);
    [...nav.children].forEach(b => b.classList.toggle('on', b === tab));
    speechSynthesis.cancel();
  };
  key.forEach((answers, a) => {
    const first = a * 5 + 1;
    const letters = (a === 4 ? 'ABCDEFGH' : 'ABC').split('');
    const part = {
      h: `Test ${t + 1} – Listening Part ${a + 1} (الأسئلة ${first}–${first + 4} في الكتاب)`,
      qr: `Kfs1_t${t + 1}_audio${a + 1}`,
      row: true,
      pages: PAGES[t][a],
      items: [...answers].map((ans, i) => a === 1
        ? { gap: [`${first + i}. ___`, ans] }
        : { mcq: [`Question ${first + i}`, letters, letters.indexOf(ans)] })
    };
    const card = el('div', page, 'card');
    card.style.setProperty('--c', '#c2378f');
    build(part, `t${t}-${a}`, card);
  });
});
