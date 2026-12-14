const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
  }));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

const filterButtons=[...document.querySelectorAll('.project-filter .filter')];
const projectCards=[...document.querySelectorAll('.project-grid .project-card')];

filterButtons.forEach(button=>{
  const key=button.dataset.filter;
  const count=key==='all'
    ? projectCards.length
    : projectCards.filter(card=>card.dataset.group===key).length;
  if(!button.querySelector('.filter-count')){
    const badge=document.createElement('span');
    badge.className='filter-count';
    badge.textContent=count;
    button.appendChild(badge);
  }
  button.setAttribute('aria-pressed',button.classList.contains('active')?'true':'false');
});

function showProjectCategory(category,clickedButton){
  filterButtons.forEach(button=>{
    const active=button===clickedButton;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',active?'true':'false');
  });
  projectCards.forEach((card,index)=>{
    const visible=category==='all'||card.dataset.group===category;
    card.hidden=!visible;
    card.classList.remove('is-entering');
    if(visible){
      // Restart the small reveal animation for the newly shown category.
      void card.offsetWidth;
      card.classList.add('is-entering');
      card.style.animationDelay=`${Math.min(index%9,8)*25}ms`;
    }else{
      card.style.animationDelay='0ms';
    }
  });
  const grid=document.getElementById('projectGrid');
  if(grid) grid.setAttribute('aria-label',`${category==='all'?'All':category==='website'?'Website':'Landing page'} projects`);
}
filterButtons.forEach(button=>{
  button.addEventListener('click',()=>{
    showProjectCategory(button.dataset.filter,button);
  });
});
// Ensure the initial state matches the selected "All projects" control.
const initiallyActive=filterButtons.find(button=>button.classList.contains('active'));
if(initiallyActive) showProjectCategory(initiallyActive.dataset.filter,initiallyActive);

// Smooth section navigation without showing # in the URL
document.addEventListener("click", function (event) {
    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

    const sectionId = link.getAttribute("href").substring(1);
    const section = document.getElementById(sectionId);

    if (!section) return;

    event.preventDefault();

    // Scroll to the selected section
    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    // Remove hash from browser address bar
    history.replaceState(
        null,
        document.title,
        window.location.pathname + window.location.search
    );
});
