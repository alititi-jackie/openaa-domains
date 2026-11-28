const field = document.querySelector('input[type=search]');
field?.addEventListener('input', () => {
  const query = field.value.trim().toLowerCase();
  const rows = [...document.querySelectorAll('.row')];
  for (const row of rows) row.hidden = !row.textContent.toLowerCase().includes(query);
  document.querySelector('#empty').hidden = rows.some(row => !row.hidden);
});
document.querySelector('#share')?.addEventListener('click',async () => {
  try {
    if (navigator.share) await navigator.share({title:document.title,url:location.href});
    else { await navigator.clipboard.writeText(location.href); document.querySelector('#share').textContent='链接已复制'; }
  } catch (error) { if(error.name!=='AbortError') prompt('复制页面链接', location.href); }
});