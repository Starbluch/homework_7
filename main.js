const langBtn = document.getElementById('langBtn');
const login = document.getElementById('login');
const email = document.getElementById('email');
const password = document.getElementById('password');
const form = document.getElementById('form');
const err = document.getElementById('error');
const welcome = document.getElementById('welcome');

const texts = {
  ua: {
    title:'Реєстрація', login:'Логін', email:'Email', pass:'Пароль',
    register:'Зареєструватися', welcome:'Вітаємо, ', lang:'EN'
  },
  en: {
    title:'Registration', login:'Login', email:'Email', pass:'Password',
    register:'Register', welcome:'Welcome, ', lang:'UA'
  }
};

let lang = localStorage.getItem('lang') || 'ua';
applyLang(lang);

langBtn.onclick = () => {
  lang = lang === 'ua' ? 'en' : 'ua';
  localStorage.setItem('lang', lang);
  applyLang(lang);
};

function applyLang(l){
  const t=texts[l];
  title.textContent=t.title;
  loginLabel.firstChild.textContent=t.login;
  emailLabel.firstChild.textContent=t.email;
  passLabel.firstChild.textContent=t.pass;
  regBtn.textContent=t.register;
  langBtn.textContent=t.lang;
}

function setCookie(name,val,days){
  const d=new Date();
  d.setTime(d.getTime()+days*24*60*60*1000);
  document.cookie=`${name}=${val};expires=${d.toUTCString()};path=/`;
}
function getCookie(name){
  return document.cookie.split('; ').find(row=>row.startsWith(name+'='))?.split('=')[1];
}
function deleteAllCookies(){
  document.cookie.split(';').forEach(c=>{
    document.cookie = c.replace(/^ +/, '')
      .replace(/=.*/, '=;expires='+new Date().toUTCString()+';path=/');
  });
}

const savedLogin=getCookie('login');
if(savedLogin) showWelcome(savedLogin);

form.onsubmit=e=>{
  e.preventDefault();
  err.textContent='';
  if(!/\S+@\S+\.\S+/.test(email.value)){
    err.textContent='Невірний email';return;
  }
  if(password.value.length<8){
    err.textContent='Пароль має бути ≥8 символів';return;
  }
  setCookie('login', login.value.trim(), 7);
  showWelcome(login.value.trim());
  form.reset();
};

function showWelcome(name){
  welcome.textContent=texts[lang].welcome + name;
}

clearBtn.onclick=()=>{
  localStorage.clear();
  deleteAllCookies();
  welcome.textContent='Guest';
  lang='ua';
  applyLang(lang);
};