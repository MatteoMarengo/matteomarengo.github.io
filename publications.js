const filters = document.querySelector('.filters');
const papers = document.querySelectorAll('.paper');

function filterByRole(role) {
  let count = 0;
  for (const paper of papers) {
    paper.hidden = role !== 'all' && paper.dataset.role !== role;
    if (!paper.hidden) count++;
  }
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(role === button.dataset.filter));
  }
  filters.querySelector('.count').textContent = count + (count === 1 ? ' work' : ' works');
}

filters.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button) filterByRole(button.dataset.filter);
});
filterByRole('all');
filters.hidden = false;
