if ('ResizeObserver' in window && CSS.supports('-webkit-line-clamp', '3')) {
  const commentObserver = new ResizeObserver(entries => {
    for (const { target: comment } of entries) {
      const button = comment.nextElementSibling;
      if (!comment.clientWidth || button.getAttribute('aria-expanded') === 'true') continue;

      button.hidden = comment.scrollHeight <= comment.clientHeight;
    }
  });

  document.querySelectorAll('#dtMaterial .game-comment').forEach(comment => {
    const button = comment.nextElementSibling;
    comment.classList.add('game-comment-preview');
    commentObserver.observe(comment);

    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'false';
      comment.classList.toggle('game-comment-preview', !expanded);
      button.setAttribute('aria-expanded', String(expanded));
      button.textContent = expanded ? 'read less' : 'read more...';
    });
  });
}
