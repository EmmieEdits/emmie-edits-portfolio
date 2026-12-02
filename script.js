const header=document.querySelector('.site-header');
const menu=document.querySelector('.menu');
menu?.addEventListener('click',()=>header.classList.toggle('mobile-open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>header.classList.remove('mobile-open')));

const filters=document.querySelectorAll('.filter');
const cards=document.querySelectorAll('.work-card');
filters.forEach(btn=>{
  btn.addEventListener('click',()=>{
    filters.forEach(b=>b.classList.remove('active')); btn.classList.add('active');
    const f=btn.dataset.filter;
    cards.forEach(card=>card.style.display=(f==='all'||card.dataset.cat===f)?'block':'none');
  });
});

document.getElementById('contactForm')?.addEventListener('submit', e=>{
  e.preventDefault();
  const f=new FormData(e.currentTarget);
  const subject=encodeURIComponent(`Emmie_Edits project inquiry — ${f.get('type')}`);
  const body=encodeURIComponent(`Name: ${f.get('name')}\nEmail: ${f.get('email')}\nProject type: ${f.get('type')}\n\nProject details:\n${f.get('message')}`);
  window.location.href=`mailto:emmiestevenart@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById('formNote').textContent='Opening your email app to send the project brief…';
});
document.getElementById('year').textContent=new Date().getFullYear();
