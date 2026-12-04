(() => {
  const form = document.getElementById('agilityInquiryForm');
  if (!form) return;
  const draft = document.getElementById('agilityInquiryDraft');
  const text = document.getElementById('agilityInquiryText');
  const status = document.getElementById('agilityInquiryStatus');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const field = name => String(fields.get(name) || '').trim() || '相談して決めたい';
    text.value = `SPORTS×LINK 出張アジリティスクールの相談です。\n\n開催地域：${field('area')}\n予定人数：${field('people')}\n競技・年代：${field('sport')}\n希望日・相談内容：${field('message')}\n\n90分・1人1,500円＋出張料の案内を見ました。\n開催条件と交通費・会場費を含む総額のお見積もりをお願いします。`;
    document.getElementById('agilityEmail').href = 'mailto:syunta20050921@icloud.com?subject=' + encodeURIComponent('出張アジリティスクールの相談') + '&body=' + encodeURIComponent(text.value);
    draft.hidden = false;
    status.textContent = '相談文を作成しました。まだ送信されていません。';
    text.focus();
  });
  document.getElementById('agilityCopy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text.value);
      status.textContent = 'コピーしました。InstagramのDMなどへ貼り付けて送信してください。';
    } catch {
      text.focus(); text.select();
      status.textContent = '相談文を選択しました。コピーしてDMなどへ貼り付けてください。';
    }
  });
})();
