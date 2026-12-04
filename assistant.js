(() => {
  'use strict';
  const root = document.getElementById('demo7-assistant-root');
  if (!root || root.dataset.mounted) return;
  root.dataset.mounted = 'true';
  const I = {
    sparkle: '<path d="M12 2.8c1.2 5.1 4.1 8 9.2 9.2-5.1 1.2-8 4.1-9.2 9.2-1.2-5.1-4.1-8-9.2-9.2 5.1-1.2 8-4.1 9.2-9.2Z"/>',
    arrow: '<path d="m10 6 6 6-6 6"/>',
    note: '<path d="M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M14 3v5h5M8.5 12h7M8.5 16h7"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h2m4 0h2"/>'
  };
  const icon = (k, size = 18) => '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</svg>';
  root.innerHTML = `
    <section class="d7a-card" aria-labelledby="d7a-label">
      <header class="d7a-header">
        <span class="d7a-logo">${icon('sparkle', 20)}</span>
        <div class="d7a-heading"><h2 id="d7a-label">个人工作助手</h2><p>今天，只看重要的事</p></div>
        <span class="d7a-demo">示例</span>
      </header>
      <div class="d7a-list">
        <button class="d7a-row d7a-urgent" type="button" data-pa="quote">
          <span class="d7a-meta"><span class="d7a-dot"></span><span id="d7a-quote-state">待你处理</span><time datetime="15:00">15:00 前</time></span>
          <strong>客户正式报价还没确认</strong><span class="d7a-summary">目前只找到内部估算 V2</span>
          <span class="d7a-chevron">${icon('arrow', 16)}</span>
        </button>
        <button class="d7a-row d7a-meeting" type="button" data-pa="meeting">
          <span class="d7a-cal">${icon('calendar', 17)}</span>
          <span><strong>会前小抄</strong><span class="d7a-summary">15:00 客户联调会 · 2 个待确认点</span></span>
          <span class="d7a-chevron">${icon('arrow', 16)}</span>
        </button>
      </div>
      <footer class="d7a-footer"><button class="d7a-link" type="button" data-pa="history">${icon('note', 15)} 查看上周周报</button><span>周五 · 12 月 4 日</span></footer>
    </section>
    <dialog class="d7a-dialog" aria-labelledby="d7a-dialog-title">
      <div class="d7a-window">
        <div class="d7a-dialogbar"><span class="d7a-logo small">${icon('sparkle', 15)}</span><span>个人工作助手</span><button class="d7a-close" type="button" aria-label="关闭工作助手详情" data-pa="close">${icon('close', 18)}</button></div>
        <div class="d7a-content" id="d7a-content"></div>
      </div>
    </dialog>
  `;
  const dialog = root.querySelector('dialog');
  const content = root.querySelector('#d7a-content');
  let page = '';
  let draft = '';
  const initialDraft = '李工你好，今天 15:00 客户联调会前，麻烦确认正式报价是否已经可对外。如果还在审批，也请告诉我预计完成时间。现有表格为内部估算版，我先不对外发。谢谢！';
  const head = (kicker, title, summary) => '<p class="d7a-kicker">' + kicker + '</p><h3 id="d7a-dialog-title" tabindex="-1">' + title + '</h3><p class="d7a-description">' + summary + '</p>';
  const button = (op, s, style = 'secondary') => '<button type="button" class="d7a-action ' + style + '" data-pa="' + op + '">' + s + '</button>';
  const controls = (...actions) => '<div class="d7a-actions">' + actions.join('') + '</div>';
  const render = (next) => {
    page = next;
    switch (next) {
      case 'quote':
        content.innerHTML = head('待你处理 · 15:00 前', '先确认正式报价，再和客户开会', '上次承诺会前提供正式报价。目前看到的只有内部估算，正式版是否已发仍未核实。') +
          '<div class="d7a-info"><span>为什么现在提示</span><strong>15:00 有客户联调会 · 正式报价影响会上交付口径</strong></div>' +
          '<div class="d7a-info"><span>已核对</span><strong>项目群承诺原话、共享工作区报价表 V2</strong></div>' +
          controls(button('evidence', '查看依据'), button('draft', draft ? '查看跟进草稿' : '起草跟进消息', 'primary'));
        break;
      case 'evidence':
        content.innerHTML = head('报价确认 · 原文与版本', '这条提醒从哪里来？', '只有明确的承诺和确切的版本标签才触发提醒。单凭没看到文件，不能断言没有交付。') +
          '<div class="d7a-info"><span>项目群 · 12 月 3 日 17:42 · 李工</span><blockquote>“我明天下午 3 点客户联调会前补正式报价。”</blockquote></div>' +
          '<div class="d7a-info"><span>共享工作区 · 联调报价表 V2 · 第 18 行</span><blockquote>“仅内部估算，勿对外。”</blockquote><span>未找到已审批或已发送正式版的证据</span></div>' +
          controls(button('quote', '返回报价事项'), button('draft', '起草跟进消息', 'primary'));
        break;
      case 'draft':
        content.innerHTML = head('消息草稿 · 仅本页演示', '确认正式报价的进展', '收件人：李工 · 不会发送任何消息') +
          '<label class="d7a-field" for="d7a-draft">跟进内容</label><textarea id="d7a-draft" rows="5"></textarea>' +
          controls(button('quote', '返回报价事项'), button('save', '保存草稿', 'primary'));
        content.querySelector('textarea').value = draft || initialDraft;
        break;
      case 'saved':
        content.innerHTML = head('草稿保存在本次演示中', '已保存，未发送', '草稿供你检查。正式报价仍未核实，这条事项不会因此标成已完成。') +
          controls(button('draft', '继续编辑'), button('close', '回到桌面', 'primary'));
        break;
      case 'meeting':
        content.innerHTML = head('会前小抄 · 15:00–15:30', '客户联调会', '开会前只看三件事：上次决定、本次变化、今天要确认的事。') +
          '<div class="d7a-info"><span>上次决定</span><strong>先联调核心接口，正式报价单独确认。</strong></div>' +
          '<div class="d7a-info"><span>本次变化</span><strong>上周审阅版显示完成 8/10 项。本周进展表达到 10/10，仍待会上核对。</strong></div>' +
          '<div class="d7a-info"><span>今天要确认 · 2 件</span><strong>正式报价是否可对外；客户是否同意进入验收。</strong></div>' +
          controls(button('history', '打开上周审阅版'), button('quote', '处理报价事项', 'primary'));
        break;
      case 'history-fallback':
        content.innerHTML = head('每周项目周报 · 11 月 27 日', '已审阅 V2', '本次仍使用当时引用的资料版本。') +
          '<div class="d7a-info"><span>上周审阅备注 · 报价表 V2 第 18 行</span><strong>这张报价表只是内部估算，不能发给客户。</strong></div>' + controls(button('close', '回到桌面', 'primary'));
        break;
    }
    if (!dialog.open) dialog.showModal();
    content.querySelector('h3').focus({preventScroll: true});
  };
  const showHistory = () => {
    if (typeof window.Demo7Clip?.open !== 'function') return render('history-fallback');
    if (dialog.open) dialog.close();
    window.Demo7Clip.open('history');
  };
  root.addEventListener('click', (e) => {
    if (e.target === dialog) { dialog.close(); return; }
    const el = e.target.closest('[data-pa]');
    if (!el || !root.contains(el)) return;
    const task = el.dataset.pa;
    if (task === 'close') return dialog.close();
    if (task === 'history') return showHistory();
    if (task === 'save') {
      if (page !== 'draft') return;
      const newDraft = content.querySelector('textarea').value.trim();
      if (!newDraft) {
        const area = content.querySelector('textarea');
        area.setCustomValidity('请输入草稿内容');
        area.reportValidity();
        area.addEventListener('input', () => area.setCustomValidity(''), {once:true});
        return;
      }
      draft = newDraft;
      root.querySelector('#d7a-quote-state').textContent = '草稿已保存 · 未发送';
      return render('saved');
    }
    render(task);
  });
  window.Demo7Assistant = { open(mode = 'quote') { if (mode === 'history') return showHistory(); render(['quote','evidence','draft','meeting'].includes(mode) ? mode : 'quote'); } };
})();
