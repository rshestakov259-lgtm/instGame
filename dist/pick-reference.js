// Original Instagram links remain usable without JavaScript.
// ?from=7 - opened from mission «Настрой рабочую ленту под формат»: watch and like only, no pick button.
// ?from=8 or no parameter - opened from mission «Отбери сильный референс»: each card gets «Выбрать референсом».
(() => {
  const feedMode = new URLSearchParams(location.search).get('from') === '7';
  if (feedMode) {
    const back = document.querySelector('#backToMission');
    if (back) back.href = './#mission/7';
    const intro = document.querySelector('#collectionIntro');
    if (intro) intro.textContent = 'Открывай ролики, досматривай, лайкай и оставляй короткие комментарии. Тема ролика сейчас не важна — так ты учишь алгоритмы показывать тебе нужный формат. Посмотри 10–15 штук и возвращайся в миссию.';
    const note = document.querySelector('#collectionNote');
    if (note) {
      note.querySelector('strong').textContent = 'Как настроить ленту';
      note.querySelector('p').textContent = 'Смотри ролики до конца, ставь лайки и пиши короткие комментарии. Тема ролика сейчас не важна — алгоритмы считывают сам формат. Если автор удалил ролик, просто открой соседний номер.';
    }
  }
  for (const reel of document.querySelectorAll('.reel-links a')) {
    const number = reel.textContent.match(/\d+$/)[0];
    const code = new URL(reel.href).pathname.split('/')[2];
    const choice = document.createElement('div');
    choice.className = 'reel-choice';
    reel.replaceWith(choice);
    if (feedMode) { choice.append(reel); continue; }
    const use = document.createElement('a');
    use.className = 'use-reel';
    use.href = './?pick=' + number + '.' + code + '#mission/8';
    use.textContent = 'Выбрать референсом';
    use.setAttribute('aria-label', 'Выбрать Reel ' + number + ' референсом');
    choice.append(reel, use);
  }
})();
