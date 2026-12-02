const nav=document.querySelector('nav');const menu=document.querySelector('.menu');const theme=document.querySelector('#theme');
if(localStorage.getItem('portfolio-theme')==='light')document.body.classList.add('light');
theme.addEventListener('click',()=>{document.body.classList.toggle('light');localStorage.setItem('portfolio-theme',document.body.classList.contains('light')?'light':'dark');});
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'✕':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';}));
document.querySelector('#year').textContent=new Date().getFullYear();
// Replace each project card href="#" with the matching public GitHub repository URL.
