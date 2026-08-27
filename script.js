document.querySelectorAll('.links a').forEach(link=>{
  link.addEventListener('click',()=>document.querySelector('.links').classList.remove('open'));
});
