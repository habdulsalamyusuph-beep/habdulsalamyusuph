// Tab switching
document.querySelectorAll('.tab').forEach(tab=>{
  tab.addEventListener('click',()=>{
    document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.buyform').forEach(f=>f.classList.remove('active'));
    document.getElementById(tab.dataset.target).classList.add('active');
  });
});
