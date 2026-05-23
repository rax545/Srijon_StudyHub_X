const COMPILER_API_URL = 'https://emkc.org/api/v2/piston/execute';
const $ = id => document.getElementById(id);

const data = {
  python: { name:'Python', ext:'py', use:'AI, automation, data science, bots', code:'name = "Srijon"\nfor i in range(1,4):\n    print(f"Hello {name} #{i}")', run:'python main.py' },
  javascript: { name:'JavaScript', ext:'js', use:'Websites, apps, interactive UI', code:'const name = "Srijon";\nfor(let i=1;i<=3;i++){\n  console.log(`Hello ${name} #${i}`);\n}', run:'node main.js' },
  php: { name:'PHP', ext:'php', use:'Backend websites, forms, database apps', code:'<?php\n$name = "Srijon";\nfor($i=1; $i<=3; $i++){\n  echo "Hello $name #$i\\n";\n}\n?>', run:'php main.php' },
  cpp: { name:'C++', ext:'cpp', use:'DSA, competitive programming, performance apps', code:'#include <iostream>\nusing namespace std;\nint main(){\n  string name="Srijon";\n  for(int i=1;i<=3;i++) cout << "Hello " << name << " #" << i << endl;\n}', run:'g++ main.cpp -o app && ./app' },
  java: { name:'Java', ext:'java', use:'Android, enterprise apps, OOP', code:'public class Main {\n  public static void main(String[] args){\n    String name="Srijon";\n    for(int i=1;i<=3;i++) System.out.println("Hello " + name + " #" + i);\n  }\n}', run:'javac Main.java && java Main' },
  csharp: { name:'C#', ext:'cs', use:'.NET apps, Unity, Windows software', code:'using System;\nclass Program {\n  static void Main(){\n    string name="Srijon";\n    for(int i=1;i<=3;i++) Console.WriteLine($"Hello {name} #{i}");\n  }\n}', run:'dotnet run' },
  sql: { name:'SQL', ext:'sql', use:'Database, data filtering, backend apps', code:'CREATE TABLE students(name TEXT, level INT);\nINSERT INTO students VALUES ("Srijon", 1);\nSELECT name, level FROM students;', run:'Run inside SQLite/MySQL/PostgreSQL' },
  html: { name:'HTML/CSS', ext:'html', use:'Website structure and design', code:'<h1>Hello Srijon</h1>\n<p>I am learning web development.</p>\n<style>body{font-family:Arial;background:#111;color:white;text-align:center;padding:40px}h1{color:orange}</style>', run:'Browser preview' }
};

const lessonMap = {
  overview:['What this language is','Where professionals use it','Why beginners should care'],
  variables:['A variable is a named box','Put data inside it','Use it again anytime'],
  conditions:['Computer makes decisions','If true: do one thing','Else: do another thing'],
  loops:['Repeat work automatically','Stop copy-paste coding','Use counters/lists'],
  functions:['Reusable mini machine','Input → process → output','Makes code clean'],
  project:['Pick one small problem','Use variables + logic + loops','Build and improve']
};

const quiz = {
  python:{q:'Python is best known for which beginner advantage?',o:['Easy readable syntax','Only game development','Only database tables'],a:0},
  javascript:{q:'Which language runs directly in the browser?',o:['JavaScript','C++','PHP only'],a:0},
  php:{q:'PHP is mostly used for...',o:['Backend web development','Operating system kernel only','Photo editing only'],a:0},
  cpp:{q:'C++ is strong for...',o:['Performance and DSA','HTML styling','Only databases'],a:0},
  java:{q:'Java mainly follows...',o:['Object-oriented programming','Only CSS design','No classes'],a:0},
  csharp:{q:'C# is popular with...',o:['.NET and Unity','Only SQL databases','Only HTML pages'],a:0},
  sql:{q:'SQL is used to...',o:['Query and manage data','Draw website icons','Compile Java'],a:0},
  html:{q:'HTML is used to...',o:['Structure web pages','Run Python AI','Manage servers only'],a:0}
};

let lang = localStorage.lang || 'python';
let lesson = localStorage.lesson || 'overview';
let score = +(localStorage.score || 0);
let user = JSON.parse(localStorage.user || 'null');

Object.entries(data).forEach(([k,v]) => $('languageSelect').innerHTML += `<option value="${k}">${v.name}</option>`);
$('languageSelect').value = lang;
$('themeSelect').value = localStorage.theme || 'dragon';
document.documentElement.dataset.theme = $('themeSelect').value;

function getCode(){
  if(lesson === 'conditions'){
    if(lang === 'javascript') return 'const score=85;\nif(score>=80){\n  console.log("Great");\n}else{\n  console.log("Practice more");\n}';
    if(lang === 'python') return 'score = 85\nif score >= 80:\n    print("Great")\nelse:\n    print("Practice more")';
  }
  if(lesson === 'functions'){
    if(lang === 'javascript') return 'function greet(name){ return "Hello " + name; }\nconsole.log(greet("Srijon"));';
    if(lang === 'python') return 'def greet(name):\n    return "Hello " + name\n\nprint(greet("Srijon"))';
  }
  return data[lang].code;
}

function animationHTML(){
  const label = lesson==='variables'?'Variable Box':lesson==='conditions'?'Decision Gate':lesson==='loops'?'Repeat Engine':lesson==='functions'?'Function Machine':lesson==='project'?'Mini App':'Concept Map';
  return `<div class="node">Input<br><b>${data[lang].name}</b></div><div class="arrow">➜</div><div class="node">${label}<br><b>${lesson}</b></div><div class="arrow">➜</div><div class="node">Output<br><b>Result</b></div>`;
}

function render(){
  const L = data[lang];
  $('lessonBadge').textContent = L.name;
  $('lessonTitle').textContent = `${L.name} · ${lesson[0].toUpperCase()+lesson.slice(1)}`;
  $('lessonDesc').textContent = `${L.name} is used for ${L.use}. Learn visually first, then run real code and build a mini project.`;
  $('fileName').textContent = `main.${L.ext}`;
  $('codeEditor').value = getCode();
  $('consoleOutput').textContent = `Ready. Command idea: ${L.run}`;
  $('visualExplain').textContent = `Beginner method: understand the animation, predict the output, run the code, then change one line.`;
  $('animationBox').innerHTML = animationHTML();
  $('learningCards').innerHTML = lessonMap[lesson].map((x,i)=>`<article><h3>${String(i+1).padStart(2,'0')} · ${x}</h3><p>Read this step, connect it with the animation, then practice in the console.</p></article>`).join('');
  renderQuiz();
  updateDash();
}

function updateDash(){
  const name = user?.name || 'Guest learner';
  $('dashName').textContent = `${name} · ${data[lang].name} learner`;
  $('statLessons').textContent = '48';
  $('statUsers').textContent = localStorage.users || '1';
  $('statScore').textContent = score;
  $('levelBadge').textContent = `Level ${Math.max(1, Math.floor(score/30)+1)}`;
  const pct = Math.min(100, score);
  $('progressBar').style.width = pct + '%';
  $('progressText').textContent = `${pct}% completed`;
}

function renderQuiz(){
  const q = quiz[lang];
  $('quizQuestion').textContent = q.q;
  $('quizOptions').innerHTML = q.o.map((op,i)=>`<button data-i="${i}">${op}</button>`).join('');
  document.querySelectorAll('#quizOptions button').forEach(b => b.onclick = () => {
    const ok = +b.dataset.i === q.a;
    b.classList.add(ok ? 'correct' : 'wrong');
    $('quizResult').textContent = ok ? 'Correct! Score +10. Certificate progress improved.' : 'Not correct. Try again.';
    if(ok){
      score += 10;
      localStorage.score = score;
      saveLeaderboard();
      updateDash();
      renderLeaderboard();
      cert();
    }
  });
}

function saveLeaderboard(){
  let board = JSON.parse(localStorage.board || '[]');
  board.push({name:user?.name || 'Guest', score, date:new Date().toLocaleDateString()});
  board = board.sort((a,b)=>b.score-a.score).slice(0,6);
  localStorage.board = JSON.stringify(board);
}

function renderLeaderboard(){
  let board = JSON.parse(localStorage.board || '[]');
  if(!board.length) board = [{name:'Srijon Demo',score:90,date:'Today'}];
  $('leaderboard').innerHTML = board.map(x=>`<li><b>${x.name}</b> — ${x.score} pts <small>${x.date}</small></li>`).join('');
}

$('languageSelect').onchange = e => { lang=e.target.value; localStorage.lang=lang; render(); };
$('themeSelect').onchange = e => { document.documentElement.dataset.theme=e.target.value; localStorage.theme=e.target.value; };
document.querySelectorAll('.lesson').forEach(b => b.onclick = () => {
  document.querySelectorAll('.lesson').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  lesson = b.dataset.lesson;
  localStorage.lesson = lesson;
  render();
});
$('saveProgress').onclick = () => { localStorage.progress=JSON.stringify({lang,lesson,score}); alert('Progress saved in this browser.'); };

$('runCode').onclick = async () => {
  const code = $('codeEditor').value;
  const output = $('consoleOutput');

  const pistonMap = {
    python: { language:'python', version:'3.10.0' },
    javascript: { language:'javascript', version:'18.15.0' },
    php: { language:'php', version:'8.2.3' },
    cpp: { language:'cpp', version:'10.2.0' },
    java: { language:'java', version:'15.0.2' },
    csharp: { language:'csharp', version:'6.12.0' }
  };

  if(lang === 'html'){
    output.innerHTML = `<iframe title="HTML Preview" style="width:100%;height:340px;border:0;border-radius:14px;background:white" srcdoc="${code.replace(/"/g,'&quot;')}"></iframe>`;
    return;
  }

  if(lang === 'sql'){
    output.textContent = 'SQL live execution needs SQLite/MySQL backend. This StudyHub teaches SQL concept mode for now.';
    return;
  }

  const config = pistonMap[lang];
  if(!config){ output.textContent = 'This language is not supported yet.'; return; }

  output.textContent = 'Running real code with Piston API...';

  try{
    const response = await fetch(COMPILER_API_URL, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({language:config.language, version:config.version, files:[{content:code}]})
    });
    const result = await response.json();
    output.textContent = result.run?.output || result.compile?.output || 'Code executed successfully, but nothing was printed.';
  }catch(err){
    output.textContent = 'Compiler connection error. Deploy online or check internet connection.';
  }
};

$('copyCode').onclick = () => navigator.clipboard?.writeText($('codeEditor').value);
$('resetCode').onclick = render;
$('clearOutput').onclick = () => $('consoleOutput').textContent = '';
$('shareCode').onclick = () => {
  const link = location.href.split('#')[0] + '#code=' + btoa(unescape(encodeURIComponent($('codeEditor').value)));
  $('shareLink').value = link;
  navigator.clipboard?.writeText(link);
};
$('copyShareLink').onclick = () => navigator.clipboard?.writeText($('shareLink').value);

function openLogin(){ $('loginModal').classList.add('show'); }
$('loginOpen').onclick = openLogin;
$('heroLogin').onclick = openLogin;
$('loginClose').onclick = () => $('loginModal').classList.remove('show');
$('loginSave').onclick = () => {
  user = { name:$('loginName').value || 'Learner', email:$('loginEmail').value || '' };
  localStorage.user = JSON.stringify(user);
  localStorage.users = +(localStorage.users || 1) + 1;
  $('loginModal').classList.remove('show');
  updateDash();
  cert();
};

function cert(){
  const c = $('certCanvas');
  const x = c.getContext('2d');
  const name = $('certName').value || user?.name || 'Learner';
  x.fillStyle = '#080812';
  x.fillRect(0,0,c.width,c.height);
  const g = x.createLinearGradient(0,0,c.width,0);
  g.addColorStop(0,'#ff5b2e');
  g.addColorStop(.5,'#ffd166');
  g.addColorStop(1,'#8a5cff');
  x.strokeStyle = g;
  x.lineWidth = 18;
  x.strokeRect(40,40,c.width-80,c.height-80);
  x.fillStyle = '#fff';
  x.font = '800 58px Syne, Arial';
  x.textAlign = 'center';
  x.fillText('Certificate of Achievement',c.width/2,170);
  x.font = '26px JetBrains Mono, monospace';
  x.fillStyle = '#bdb6d7';
  x.fillText('This certifies that',c.width/2,250);
  x.font = '800 64px Syne, Arial';
  x.fillStyle = '#ffd166';
  x.fillText(name,c.width/2,340);
  x.font = '26px JetBrains Mono, monospace';
  x.fillStyle = '#fff';
  x.fillText(`completed beginner ${data[lang].name} learning practice`,c.width/2,410);
  x.fillStyle = '#bdb6d7';
  x.fillText(`Score: ${score} · Srijon StudyHub X · ${new Date().toLocaleDateString()}`,c.width/2,500);
  x.font = '800 34px Syne, Arial';
  x.fillStyle = '#ff5b2e';
  x.fillText('Created by Srijon Debnath',c.width/2,590);
}
$('makeCertificate').onclick = cert;
$('downloadCertificate').onclick = () => { const a=document.createElement('a'); a.download='srijon-studyhub-certificate.png'; a.href=$('certCanvas').toDataURL(); a.click(); };

function addMsg(t,c){ $('chatLog').innerHTML += `<div class="msg ${c}">${t}</div>`; $('chatLog').scrollTop = 9999; }

$('askBot').onclick = async () => {

  const raw = $('chatText').value.trim();

  if(!raw) return;

  addMsg(raw,'me');

  $('chatText').value = '';

  addMsg('AI is thinking...','bot');

  try {

    const response = await fetch(
      "/api/ai-tutor",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          message: raw,

          language: lang,

          code: $('codeEditor').value

        })
      }
    );

    const data = await response.json();

    const msgs =
      document.querySelectorAll('.msg.bot');

    msgs[msgs.length - 1].innerText =
      data.reply;

  } catch(err) {

    const msgs =
      document.querySelectorAll('.msg.bot');

    msgs[msgs.length - 1].innerText =
      "AI server connection failed.";

  }

};

const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting) e.target.classList.add('show'); }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(e => io.observe(e));

const dragon = $('dragon');
document.addEventListener('mousemove', e => {
  dragon.style.left = e.clientX + 'px';
  dragon.style.top = e.clientY + 'px';
  if(innerWidth < 700) return;
  const f = document.createElement('span');
  f.textContent = '🔥';
  f.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;z-index:98;pointer-events:none;animation:fire .75s forwards`;
  document.body.appendChild(f);
  setTimeout(()=>f.remove(),760);
});

const canvas = $('space'), ctx = canvas.getContext('2d');
let pts = [];
function size(){
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  pts = Array.from({length:90},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,v:Math.random()*1+.25,r:Math.random()*2+1}));
}
size(); addEventListener('resize',size);
function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--a');
  pts.forEach(p => { p.y += p.v; if(p.y > canvas.height) p.y = 0; ctx.globalAlpha = .55; ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill(); });
  requestAnimationFrame(draw);
}
draw();

if(location.hash.startsWith('#code=')){
  try{ $('codeEditor').value = decodeURIComponent(escape(atob(location.hash.slice(6)))); }catch(e){}
}

cert();
render();
renderLeaderboard();
