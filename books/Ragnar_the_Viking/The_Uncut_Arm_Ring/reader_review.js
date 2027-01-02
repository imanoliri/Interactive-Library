(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search || '');
  const reviewParam = params.get('review');
  if (reviewParam === '0') return;

  const host = (window.location.hostname || '').toLowerCase();
  const isNetlifyPreview = /^(?:deploy-preview-\d+--|[a-z0-9-]+--)[^.]+\.netlify\.app$/i.test(host);
  const isLocalDev = host === 'localhost' || host === '127.0.0.1' || host === '[::1]' || host === '::1';
  if (!isNetlifyPreview && !isLocalDev && reviewParam !== '1') {
    return;
  }

  const TAGS = [
    'character-lock',
    'lighting/style',
    'text-leak',
    'anatomy',
    'scene-mismatch',
    'regenerate',
  ];

  const prMatch = host.match(/^deploy-preview-(\d+)--/i);
  const detectedPr = params.get('pr') || (prMatch ? prMatch[1] : '');
  const prNumber = detectedPr && /^\d+$/.test(detectedPr) ? Number(detectedPr) : null;
  const repoSlug = (params.get('repo') || 'imanoliri/Interactive-Library').trim();
  const branchName = (params.get('branch') || '').trim();
  const projectHint = (params.get('project') || 'interactive-library').trim();
  const scopeKey = `${window.location.origin}::${prNumber ? 'pr-' + prNumber : 'local'}`;
  const STORAGE_KEY = `lifeos_review_feedback_v1::${scopeKey}`;

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k.startsWith('on') && typeof v === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else {
          node.setAttribute(k, String(v));
        }
      }
    }
    for (const child of children) {
      if (child === null || child === undefined || child === false) continue;
      if (typeof child === 'string') node.appendChild(document.createTextNode(child));
      else node.appendChild(child);
    }
    return node;
  }

  function loadQueue() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function saveQueue(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_err) {
      // Ignore storage quota errors cleanly
    }
  }

  function getReaderApi() {
    return window.InteractiveBookReader || null;
  }

  function getBookSlug() {
    const api = getReaderApi();
    if (api && typeof api.getBookSlug === 'function') {
      const slug = api.getBookSlug();
      if (slug) return slug;
    }
    const attr = document.body ? document.body.getAttribute('data-book-slug') : '';
    if (attr) return attr;
    return window.location.pathname
      .replace(/^\/books\//, '')
      .replace(/\/index\.html$/, '')
      .replace(/\/$/, '') || 'book';
  }

  function getCurrentChapter() {
    const api = getReaderApi();
    if (api && typeof api.getCurrentChapterMeta === 'function') {
      return api.getCurrentChapterMeta();
    }
    const select = document.getElementById('tab-select');
    const idx = select ? parseInt(select.value, 10) : 0;
    const chapterIndex = Number.isNaN(idx) ? 0 : idx;
    const chapterTitle = select && select.options && select.options[chapterIndex]
      ? select.options[chapterIndex].text
      : `Chapter ${chapterIndex + 1}`;
    return { chapterIndex, chapterTitle };
  }

  function buildPayload(items) {
    return {
      schema: 'lifeos-review-feedback/v1',
      project_hint: projectHint,
      repo: repoSlug,
      branch: branchName,
      pr_number: prNumber,
      preview_url: window.location.origin,
      exported_at: new Date().toISOString(),
      items: items.map((it) => ({
        client_id: it.client_id,
        book_slug: it.book_slug,
        chapter_index: it.chapter_index,
        chapter_title: it.chapter_title,
        target_type: it.target_type,
        target_ref: it.target_ref,
        excerpt: it.excerpt || '',
        tags: Array.isArray(it.tags) ? it.tags : [],
        note: it.note || '',
      })),
    };
  }

  function buildPrCommentMarkdown(items) {
    const payload = buildPayload(items);
    const lines = [
      `### Reader Review Feedback (${items.length} item${items.length === 1 ? '' : 's'})`,
      '',
      ...items.map((it, idx) => {
        const tags = (it.tags && it.tags.length) ? ` [${it.tags.join(', ')}]` : '';
        const where = [it.book_slug, it.chapter_title, it.target_ref].filter(Boolean).join(' · ');
        return `${idx + 1}. **${it.target_type}** (\`${where}\`)${tags}: ${it.note || it.excerpt || 'Needs review'}`;
      }),
      '',
      '```json lifeos-review-feedback',
      JSON.stringify(payload, null, 2),
      '```',
    ];
    return lines.join('\n');
  }

  let queue = loadQueue();
  let toastEl = null;
  let toastTimer = null;
  let fabCountEl = null;
  let modalPanelOpen = false;
  let modalDraftTags = new Set();
  let drawerOpen = false;
  let editingId = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
  }

  function upsertItem(draft) {
    const bookSlug = draft.book_slug || getBookSlug();
    const existingIdx = editingId
      ? queue.findIndex((it) => it.client_id === editingId)
      : queue.findIndex(
          (it) =>
            it.book_slug === bookSlug &&
            it.target_type === draft.target_type &&
            it.target_ref === draft.target_ref &&
            Number(it.chapter_index) === Number(draft.chapter_index)
        );
    const item = {
      client_id: (existingIdx >= 0 ? queue[existingIdx].client_id : null) || `fb-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      book_slug: bookSlug,
      chapter_index: Number(draft.chapter_index || 0),
      chapter_title: String(draft.chapter_title || ''),
      target_type: String(draft.target_type || 'image'),
      target_ref: String(draft.target_ref || ''),
      excerpt: String(draft.excerpt || '').slice(0, 180),
      tags: Array.isArray(draft.tags) ? draft.tags.slice(0, 10) : [],
      note: String(draft.note || '').trim().slice(0, 1200),
      updated_at: new Date().toISOString(),
    };
    if (existingIdx >= 0) {
      queue[existingIdx] = item;
    } else {
      queue.push(item);
    }
    editingId = null;
    saveQueue(queue);
    refreshAllUi();
    return item;
  }

  function deleteItem(clientId) {
    queue = queue.filter((it) => it.client_id !== clientId);
    saveQueue(queue);
    refreshAllUi();
  }

  function itemsForAsset(targetType, targetRef, chapterIndex) {
    const slug = getBookSlug();
    return queue.filter((it) => {
      if (it.book_slug !== slug || it.target_type !== targetType || it.target_ref !== targetRef) return false;
      if (chapterIndex !== undefined && chapterIndex !== null && targetType === 'paragraph') {
        return Number(it.chapter_index) === Number(chapterIndex);
      }
      return true;
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = el('textarea', { style: 'position:fixed;opacity:0' });
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }

  // ---- Inline / Quick Composer Overlay (used for inline images, WIP cards, paragraphs, poem, cover) ----
  let composerOverlay = null;
  let composerState = null;

  function closeComposer() {
    if (composerOverlay) composerOverlay.classList.remove('is-open');
    composerState = null;
    editingId = null;
  }

  function openComposer(opts) {
    const bookSlug = opts.book_slug || getBookSlug();
    const ch = opts.chapterIndex !== undefined
      ? { chapterIndex: opts.chapterIndex, chapterTitle: opts.chapterTitle || `Chapter ${Number(opts.chapterIndex) + 1}` }
      : getCurrentChapter();
    const existing = opts.existingItem || itemsForAsset(opts.target_type, opts.target_ref, ch.chapterIndex)[0] || null;
    editingId = existing ? existing.client_id : null;
    composerState = {
      book_slug: bookSlug,
      chapter_index: existing ? existing.chapter_index : ch.chapterIndex,
      chapter_title: existing ? existing.chapter_title : ch.chapterTitle,
      target_type: opts.target_type,
      target_ref: opts.target_ref,
      excerpt: opts.excerpt || (existing ? existing.excerpt : ''),
      tags: new Set((existing && existing.tags) || opts.defaultTags || []),
      note: existing ? existing.note : '',
    };
    renderComposer();
    if (composerOverlay) composerOverlay.classList.add('is-open');
  }

  function renderComposer() {
    if (!composerOverlay || !composerState) return;
    composerOverlay.textContent = '';
    const noteInput = el('textarea', {
      class: 'rr-textarea',
      rows: '3',
      placeholder: composerState.target_type === 'image' || composerState.target_type === 'cover'
        ? 'Describe visual fix, character lock, or regeneration prompt...'
        : 'Describe prose, pacing, or continuity adjustment...',
    });
    noteInput.value = composerState.note || '';

    const tagsWrap = el('div', { class: 'rr-tags' });
    if (composerState.target_type === 'image' || composerState.target_type === 'cover') {
      TAGS.forEach((tag) => {
        const active = composerState.tags.has(tag);
        const chip = el('button', {
          type: 'button',
          class: `rr-tag-chip ${active ? 'is-active' : ''}`,
          text: tag,
          onClick: () => {
            if (composerState.tags.has(tag)) composerState.tags.delete(tag);
            else composerState.tags.add(tag);
            chip.classList.toggle('is-active');
          },
        });
        tagsWrap.appendChild(chip);
      });
    }

    const panel = el(
      'div',
      { class: 'rr-panel rr-composer-card', role: 'dialog', 'aria-label': 'Leave Review Feedback' },
      el(
        'div',
        { class: 'rr-panel-head' },
        el('strong', { text: `Feedback · ${composerState.target_type}` }),
        el('button', { type: 'button', class: 'rr-icon-btn', text: '✕', onClick: closeComposer })
      ),
      el('div', { class: 'rr-meta-line', text: `${composerState.book_slug} · ${composerState.chapter_title} · ${composerState.target_ref}` }),
      composerState.excerpt ? el('blockquote', { class: 'rr-excerpt', text: composerState.excerpt }) : null,
      tagsWrap.childNodes.length ? tagsWrap : null,
      noteInput,
      el(
        'div',
        { class: 'rr-actions' },
        el('button', { type: 'button', class: 'rr-btn rr-btn-ghost', text: 'Cancel', onClick: closeComposer }),
        el('button', {
          type: 'button',
          class: 'rr-btn rr-btn-primary',
          text: editingId ? 'Update Note' : 'Add to Queue',
          onClick: () => {
            const noteText = noteInput.value.trim();
            if (!noteText && composerState.tags.size === 0) {
              showToast('Add a tag or feedback note first.');
              return;
            }
            upsertItem({
              ...composerState,
              tags: Array.from(composerState.tags),
              note: noteText,
            });
            closeComposer();
            showToast('Saved feedback to queue');
          },
        })
      )
    );
    composerOverlay.appendChild(panel);
    setTimeout(() => noteInput.focus(), 20);
  }

  // ---- Fullscreen Image Modal Integration (#fullscreenImgModal) ----
  let modalBarEl = null;
  let modalPanelEl = null;
  let modalToggleBtn = null;

  function renderModalPanel() {
    if (!modalPanelEl) return;
    modalPanelEl.textContent = '';
    if (!modalPanelOpen) {
      modalPanelEl.style.display = 'none';
      return;
    }
    const api = getReaderApi();
    const meta = api && typeof api.getCurrentImageMeta === 'function' ? api.getCurrentImageMeta() : null;
    if (!meta) {
      modalPanelEl.style.display = 'none';
      return;
    }
    const existing = itemsForAsset('image', meta.assetSrc, meta.chapterIndex)[0] || null;
    modalDraftTags = new Set(existing && existing.tags ? existing.tags : []);
    const noteInput = el('textarea', {
      class: 'rr-textarea',
      rows: '2',
      placeholder: 'Fix character lock, remove text, adjust lighting, or regenerate...',
    });
    noteInput.value = existing ? (existing.note || '') : '';

    const tagsWrap = el('div', { class: 'rr-tags' });
    TAGS.forEach((tag) => {
      const chip = el('button', {
        type: 'button',
        class: `rr-tag-chip ${modalDraftTags.has(tag) ? 'is-active' : ''}`,
        text: tag,
        onClick: () => {
          if (modalDraftTags.has(tag)) modalDraftTags.delete(tag);
          else modalDraftTags.add(tag);
          chip.classList.toggle('is-active');
        },
      });
      tagsWrap.appendChild(chip);
    });

    const closePanel = () => {
      modalPanelOpen = false;
      if (api && typeof api.pauseModalAutoHide === 'function') api.pauseModalAutoHide(false);
      renderModalPanel();
    };

    const card = el(
      'div',
      { class: 'rr-panel rr-modal-card' },
      el(
        'div',
        { class: 'rr-panel-head' },
        el('strong', { text: `Image Feedback · ${meta.assetSrc}` }),
        el('button', { type: 'button', class: 'rr-icon-btn', text: '✕', onClick: closePanel })
      ),
      tagsWrap,
      noteInput,
      el(
        'div',
        { class: 'rr-actions' },
        existing
          ? el('button', {
              type: 'button',
              class: 'rr-btn rr-btn-danger',
              text: 'Remove',
              onClick: () => {
                deleteItem(existing.client_id);
                closePanel();
                showToast('Removed image feedback');
              },
            })
          : null,
        el('button', { type: 'button', class: 'rr-btn rr-btn-ghost', text: 'Close', onClick: closePanel }),
        el('button', {
          type: 'button',
          class: 'rr-btn rr-btn-primary',
          text: existing ? 'Update' : 'Save Feedback',
          onClick: () => {
            const noteVal = noteInput.value.trim();
            if (!noteVal && modalDraftTags.size === 0) {
              showToast('Select a tag or enter a note');
              return;
            }
            editingId = existing ? existing.client_id : null;
            upsertItem({
              book_slug: getBookSlug(),
              chapter_index: meta.chapterIndex,
              chapter_title: meta.chapterTitle,
              target_type: 'image',
              target_ref: meta.assetSrc,
              excerpt: meta.alt || '',
              tags: Array.from(modalDraftTags),
              note: noteVal,
            });
            closePanel();
            showToast('Image feedback saved');
          },
        })
      )
    );
    modalPanelEl.appendChild(card);
    modalPanelEl.style.display = 'block';
    setTimeout(() => noteInput.focus(), 20);
  }

  function updateModalButtonBadge() {
    if (!modalToggleBtn) return;
    const api = getReaderApi();
    const meta = api && typeof api.getCurrentImageMeta === 'function' ? api.getCurrentImageMeta() : null;
    const count = meta ? itemsForAsset('image', meta.assetSrc, meta.chapterIndex).length : 0;
    modalToggleBtn.textContent = count > 0 ? `💬 Feedback (${count})` : '💬 Image Feedback';
    modalToggleBtn.classList.toggle('has-notes', count > 0);
  }

  function setupFullscreenModalHooks() {
    const modal = document.getElementById('fullscreenImgModal');
    if (!modal) return;
    modalBarEl = el('div', { id: 'rrModalBar', class: 'rr-modal-bar' });
    modalToggleBtn = el('button', {
      type: 'button',
      class: 'rr-modal-btn',
      text: '💬 Image Feedback',
      onClick: (ev) => {
        ev.stopPropagation();
        modalPanelOpen = !modalPanelOpen;
        const api = getReaderApi();
        if (api && typeof api.pauseModalAutoHide === 'function') {
          api.pauseModalAutoHide(modalPanelOpen);
        }
        renderModalPanel();
      },
    });
    modalBarEl.appendChild(modalToggleBtn);

    modalPanelEl = el('div', { class: 'rr-modal-panel-wrap' });
    modalPanelEl.style.display = 'none';
    modal.appendChild(modalBarEl);
    modal.appendChild(modalPanelEl);

    document.addEventListener('interactivebook:modalchange', () => {
      updateModalButtonBadge();
      if (modalPanelOpen) renderModalPanel();
    });
  }

  // ---- Inline Badges & WIP Placeholders & Paragraphs & Poem ----
  function refreshInlineBadges() {
    document.querySelectorAll('.rr-inline-badge').forEach((btn) => {
      const targetType = btn.getAttribute('data-rr-type') || 'image';
      const targetRef = btn.getAttribute('data-rr-ref') || '';
      const chIdx = btn.getAttribute('data-rr-ch');
      const cnt = itemsForAsset(targetType, targetRef, chIdx !== null ? Number(chIdx) : null).length;
      if (targetType === 'paragraph') {
        btn.textContent = cnt > 0 ? `💬 ${cnt}` : '💬';
      } else {
        btn.textContent = cnt > 0 ? `🎨 Note (${cnt})` : '🎨 Feedback';
      }
      btn.classList.toggle('has-notes', cnt > 0);
    });
  }

  function decorateChapterContent() {
    const tabs = Array.from(document.querySelectorAll('.tab'));
    const select = document.getElementById('tab-select');
    const getTabTitle = (idx) =>
      select && select.options && select.options[idx] ? select.options[idx].text : `Chapter ${idx + 1}`;

    tabs.forEach((tab, tabIndex) => {
      if (tab.querySelector('.contents-grid')) return;
      const chTitle = getTabTitle(tabIndex);

      // Decorate inline images
      tab.querySelectorAll('img').forEach((img) => {
        if (img.dataset.rrDecorated === '1') return;
        img.dataset.rrDecorated = '1';
        const src = img.getAttribute('data-asset-src') || img.getAttribute('src') || '';
        const row = el(
          'div',
          { class: 'rr-inline-asset-bar' },
          el('button', {
            type: 'button',
            class: 'rr-inline-badge rr-chip-btn',
            'data-rr-type': 'image',
            'data-rr-ref': src,
            'data-rr-ch': String(tabIndex),
            text: '🎨 Feedback',
            onClick: (ev) => {
              ev.stopPropagation();
              openComposer({
                target_type: 'image',
                target_ref: src,
                chapterIndex: tabIndex,
                chapterTitle: chTitle,
                excerpt: img.getAttribute('alt') || '',
              });
            },
          })
        );
        img.insertAdjacentElement('afterend', row);
      });

      // Decorate build-time WIP placeholders
      tab.querySelectorAll('.wip-scene-card').forEach((card) => decorateWipCard(card, tabIndex, chTitle));

      // Decorate paragraphs cleanly
      const paras = Array.from(tab.querySelectorAll('p'));
      paras.forEach((p, pIdx) => {
        if (p.dataset.rrDecorated === '1') return;
        const txt = (p.textContent || '').trim();
        if (!txt) return;
        p.dataset.rrDecorated = '1';
        p.classList.add('rr-para-wrap');
        const btn = el('button', {
          type: 'button',
          class: 'rr-inline-badge rr-para-btn',
          'data-rr-type': 'paragraph',
          'data-rr-ref': `p:${pIdx + 1}`,
          'data-rr-ch': String(tabIndex),
          title: 'Leave feedback on this paragraph',
          text: '💬',
          onClick: (ev) => {
            ev.stopPropagation();
            openComposer({
              target_type: 'paragraph',
              target_ref: `p:${pIdx + 1}`,
              chapterIndex: tabIndex,
              chapterTitle: chTitle,
              excerpt: txt.slice(0, 180),
            });
          },
        });
        p.appendChild(btn);
      });
    });

    // Listen for runtime image-error WIP cards
    document.addEventListener('interactivebook:wipcard', (ev) => {
      const card = ev.detail && ev.detail.element;
      if (!card) return;
      const tab = card.closest('.tab');
      const idx = tab ? tabs.indexOf(tab) : 0;
      decorateWipCard(card, Math.max(0, idx), getTabTitle(Math.max(0, idx)));
      refreshInlineBadges();
    });
  }

  function decorateWipCard(card, tabIndex, chTitle) {
    if (card.dataset.rrDecorated === '1') return;
    card.dataset.rrDecorated = '1';
    const src = card.getAttribute('data-asset-src') || 'images/pending.jpg';
    const alt = card.getAttribute('data-scene-alt') || '';
    const btn = el('button', {
      type: 'button',
      class: 'rr-inline-badge rr-wip-note-btn',
      'data-rr-type': 'image',
      'data-rr-ref': src,
      'data-rr-ch': String(tabIndex),
      text: '🎨 Add art direction note',
      onClick: () => {
        openComposer({
          target_type: 'image',
          target_ref: src,
          chapterIndex: tabIndex,
          chapterTitle: chTitle,
          excerpt: alt,
        });
      },
    });
    card.appendChild(btn);
  }

  function setupPoemHook() {
    const poemDlg = document.getElementById('poemDialog');
    if (!poemDlg) return;
    const btn = el('button', {
      type: 'button',
      class: 'rr-poem-feedback-btn',
      text: '💬 Poem Feedback',
      onClick: () => {
        poemDlg.close();
        openComposer({
          target_type: 'poem',
          target_ref: 'poem.html',
          chapterIndex: 0,
          chapterTitle: 'Poem',
          excerpt: (document.getElementById('poemContent')?.textContent || '').trim().slice(0, 180),
        });
      },
    });
    poemDlg.appendChild(btn);
  }

  // ---- Persistent Review Queue Drawer ----
  let drawerBackdrop = null;
  let clearArmed = false;

  function renderDrawer() {
    if (!drawerBackdrop) return;
    drawerBackdrop.textContent = '';
    drawerBackdrop.classList.toggle('is-open', drawerOpen);
    if (!drawerOpen) return;

    const listEl = el('div', { class: 'rr-queue-list' });
    if (queue.length === 0) {
      listEl.appendChild(
        el('div', {
          class: 'rr-empty',
          text: 'No feedback queued yet. Click any image, WIP scene card, paragraph, or poem to leave notes across chapters and books.',
        })
      );
    } else {
      queue.forEach((item) => {
        const tagNodes = (item.tags || []).map((t) => el('span', { class: 'rr-pill', text: t }));
        const card = el(
          'div',
          { class: 'rr-queue-item' },
          el(
            'div',
            { class: 'rr-queue-item-head' },
            el('span', { class: 'rr-type-pill', text: item.target_type }),
            el('span', { class: 'rr-ref-text', text: `${item.book_slug} · ${item.chapter_title || ('Ch ' + (item.chapter_index + 1))} · ${item.target_ref}` })
          ),
          tagNodes.length ? el('div', { class: 'rr-tags' }, ...tagNodes) : null,
          item.note ? el('div', { class: 'rr-item-note', text: item.note }) : null,
          !item.note && item.excerpt ? el('div', { class: 'rr-item-excerpt', text: item.excerpt }) : null,
          el(
            'div',
            { class: 'rr-item-actions' },
            el('button', {
              type: 'button',
              class: 'rr-mini-btn',
              text: 'Edit',
              onClick: () => {
                drawerOpen = false;
                renderDrawer();
                openComposer({
                  target_type: item.target_type,
                  target_ref: item.target_ref,
                  book_slug: item.book_slug,
                  chapterIndex: item.chapter_index,
                  chapterTitle: item.chapter_title,
                  excerpt: item.excerpt,
                  existingItem: item,
                });
              },
            }),
            el('button', {
              type: 'button',
              class: 'rr-mini-btn rr-mini-danger',
              text: 'Delete',
              onClick: () => deleteItem(item.client_id),
            })
          )
        );
        listEl.appendChild(card);
      });
    }

    const prInput = el('input', {
      type: 'number',
      min: '1',
      class: 'rr-pr-input',
      placeholder: 'PR #',
      value: prNumber ? String(prNumber) : '',
    });

    const drawer = el(
      'aside',
      { class: 'rr-drawer', role: 'dialog', 'aria-label': 'Reader Review Queue' },
      el(
        'div',
        { class: 'rr-panel-head' },
        el('strong', { text: `Reader Review Queue (${queue.length})` }),
        el('button', {
          type: 'button',
          class: 'rr-icon-btn',
          text: '✕',
          onClick: () => {
            drawerOpen = false;
            clearArmed = false;
            renderDrawer();
          },
        })
      ),
      el(
        'div',
        { class: 'rr-drawer-sub' },
        el('span', { text: prNumber ? `Preview PR #${prNumber} · ${repoSlug}` : `Local / Preview · ${repoSlug}` }),
        el('button', {
          type: 'button',
          class: 'rr-mini-btn',
          text: '📕 Cover Feedback',
          onClick: () => {
            drawerOpen = false;
            renderDrawer();
            openComposer({
              target_type: 'cover',
              target_ref: 'cover.jpg',
              chapterIndex: 0,
              chapterTitle: 'Cover',
            });
          },
        })
      ),
      listEl,
      el(
        'div',
        { class: 'rr-drawer-footer' },
        el(
          'div',
          { class: 'rr-export-row' },
          el('button', {
            type: 'button',
            class: 'rr-btn rr-btn-primary',
            disabled: queue.length === 0,
            text: 'Copy JSON (LifeOS)',
            onClick: async () => {
              const json = JSON.stringify(buildPayload(queue), null, 2);
              await copyText(json);
              showToast('Copied feedback JSON — paste in LifeOS');
            },
          }),
          el('button', {
            type: 'button',
            class: 'rr-btn rr-btn-ghost',
            disabled: queue.length === 0,
            text: 'Download JSON',
            onClick: () => {
              const blob = new Blob([JSON.stringify(buildPayload(queue), null, 2)], { type: 'application/json' });
              const a = document.createElement('a');
              a.href = URL.createObjectURL(blob);
              a.download = `review-feedback-${prNumber ? 'pr' + prNumber : 'preview'}.json`;
              a.click();
              URL.revokeObjectURL(a.href);
              showToast('Downloaded feedback JSON');
            },
          })
        ),
        el(
          'div',
          { class: 'rr-pr-row' },
          prInput,
          el('button', {
            type: 'button',
            class: 'rr-btn rr-btn-ghost',
            disabled: queue.length === 0,
            text: 'Copy & Open PR Comment ↗',
            onClick: async () => {
              const chosenPr = Number(prInput.value || prNumber || 0);
              const md = buildPrCommentMarkdown(queue);
              await copyText(md);
              if (chosenPr > 0 && /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/.test(repoSlug)) {
                window.open(`https://github.com/${repoSlug}/pull/${chosenPr}#issuecomment-new`, '_blank', 'noopener,noreferrer');
                showToast(`Copied PR comment & opened #${chosenPr}`);
              } else {
                showToast('Copied PR comment Markdown (enter PR # to open)');
              }
            },
          }),
          el('button', {
            type: 'button',
            class: `rr-btn ${clearArmed ? 'rr-btn-danger' : 'rr-btn-ghost'}`,
            disabled: queue.length === 0,
            text: clearArmed ? 'Confirm Clear?' : 'Clear',
            onClick: () => {
              if (!clearArmed) {
                clearArmed = true;
                renderDrawer();
                return;
              }
              queue = [];
              clearArmed = false;
              saveQueue(queue);
              refreshAllUi();
            },
          })
        )
      )
    );
    drawerBackdrop.appendChild(drawer);
  }

  function refreshAllUi() {
    if (fabCountEl) {
      fabCountEl.textContent = queue.length > 0 ? `💬 Review (${queue.length})` : '💬 Review Mode';
    }
    updateModalButtonBadge();
    refreshInlineBadges();
    if (drawerOpen) renderDrawer();
  }

  function init() {
    toastEl = el('div', { class: 'rr-toast', role: 'status', 'aria-live': 'polite' });
    document.body.appendChild(toastEl);

    composerOverlay = el('div', {
      class: 'rr-overlay',
      onClick: (ev) => {
        if (ev.target === composerOverlay) closeComposer();
      },
    });
    document.body.appendChild(composerOverlay);

    drawerBackdrop = el('div', {
      class: 'rr-overlay rr-drawer-backdrop',
      onClick: (ev) => {
        if (ev.target === drawerBackdrop) {
          drawerOpen = false;
          clearArmed = false;
          renderDrawer();
        }
      },
    });
    document.body.appendChild(drawerBackdrop);

    fabCountEl = el('button', {
      type: 'button',
      class: 'rr-fab',
      text: '💬 Review Mode',
      onClick: () => {
        drawerOpen = !drawerOpen;
        clearArmed = false;
        renderDrawer();
      },
    });
    document.body.appendChild(fabCountEl);

    setupFullscreenModalHooks();
    decorateChapterContent();
    setupPoemHook();
    refreshAllUi();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
