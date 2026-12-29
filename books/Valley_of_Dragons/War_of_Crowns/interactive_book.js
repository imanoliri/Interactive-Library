function safeStorageGet(key, fallback = null) {
    try {
        const val = window.localStorage ? window.localStorage.getItem(key) : null;
        return val === null ? fallback : val;
    } catch (_e) {
        return fallback;
    }
}

function safeStorageSet(key, value) {
    try {
        if (window.localStorage) window.localStorage.setItem(key, value);
    } catch (_e) {}
}

function isEmbeddedFrame() {
    try {
        return window.self !== window.top;
    } catch (_e) {
        return true;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('tab-select')
    if (select) {
        select.addEventListener('change', e => {
            const idx = parseInt(e.target.value, 10)
            if (!Number.isNaN(idx)) showTab(idx)
        })
        
        // Restore progress
        const savedProgress = safeStorageGet('reading_progress');
        let progressObj = {};
        try {
            progressObj = savedProgress ? JSON.parse(savedProgress) : {};
        } catch (_e) {
            progressObj = {};
        }
        const currentPath = window.location.pathname;
        const savedVal = progressObj[currentPath];
        
        // Handle both old (number) and new ({index, title}) formats
        let lastIdx = 0;
        if (typeof savedVal === 'number') {
            lastIdx = savedVal;
        } else if (savedVal && typeof savedVal.index === 'number') {
            lastIdx = savedVal.index;
        }
        
        showTab(lastIdx);
    }
    loadEmbeddedStoryBeats();
    updateProgressBar();
    window.addEventListener('scroll', updateProgressBar);
})

// Ensure the visible tab matches the dropdown when returning via browser "back" button
window.addEventListener('pageshow', (event) => {
    const select = document.getElementById('tab-select');
    if (select) {
        const currentIdx = parseInt(select.value, 10);
        if (!Number.isNaN(currentIdx)) {
            showTab(currentIdx);
        }
    }
});

function showTab(index) {
    const tabs = document.querySelectorAll('.tab')
    tabs.forEach((tab, i) => {
        tab.style.display = i === index ? 'block' : 'none'
    })

    // keep dropdown in sync
    const select = document.getElementById('tab-select')
    let chapterTitle = `Chapter ${index + 1}`;
    if (select) {
        if (select.value !== String(index)) {
            select.value = String(index)
        }
        chapterTitle = select.options[index].text;
    }

    // Toggle navigation buttons
    const prevBtns = document.querySelectorAll('.prev-chap');
    const nextBtns = document.querySelectorAll('.next-chap');

    prevBtns.forEach(btn => {
        btn.style.visibility = index === 0 ? 'hidden' : 'visible';
    });

    nextBtns.forEach(btn => {
        btn.style.visibility = index === tabs.length - 1 ? 'hidden' : 'visible';
    });

    // Save Progress
    const currentPath = window.location.pathname;
    const savedProgress = safeStorageGet('reading_progress');
    let progressObj = {};
    try {
        progressObj = savedProgress ? JSON.parse(savedProgress) : {};
    } catch (_e) {
        progressObj = {};
    }
    
    // Save both index and title for better display on hub, plus timestamp for recency
    progressObj[currentPath] = {
        index: index,
        title: chapterTitle,
        ts: Date.now()
    };
    safeStorageSet('reading_progress', JSON.stringify(progressObj));
    
    updateProgressBar();
}

function updateProgressBar() {
    const bar = document.getElementById('readingProgressBar');
    if (!bar) return;
    
    const tabs = document.querySelectorAll('.tab');
    const currentIndex = parseInt(document.getElementById('tab-select')?.value || 0, 10);
    
    // Percentage based on chapters
    const chapterPercent = ((currentIndex + 1) / tabs.length) * 100;
    
    // Smooth width update
    bar.style.width = `${chapterPercent}%`;
}

function navChapter(direction) {
    const select = document.getElementById('tab-select');
    if (!select) return;

    const currentIndex = parseInt(select.value, 10);
    const newIndex = currentIndex + direction;

    const tabs = document.querySelectorAll('.tab');
    if (newIndex >= 0 && newIndex < tabs.length) {
        showTab(newIndex);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function isPoemDialogOpen(dlg) {
    return Boolean(dlg && (dlg.open || dlg.classList.contains('is-inline-open')));
}

function closePoemDialog(dlg) {
    if (!dlg) return;
    if (dlg.classList.contains('is-inline-open')) {
        dlg.classList.remove('is-inline-open');
        dlg.removeAttribute('open');
    } else if (dlg.open && typeof dlg.close === 'function') {
        dlg.close();
    } else {
        dlg.removeAttribute('open');
    }
}

async function openPoem(url) {
    const dlg = document.getElementById('poemDialog')
    const box = document.getElementById('poemContent')
    if (!dlg || !box) return

    // Fetch as text (since your poem.html is just text)
    const txt = await fetch(url, { cache: 'no-store' }).then(r => r.text())

    // If it's plain text: show with line breaks preserved.
    // If you actually store real HTML in poem.html, replace the next line with: box.innerHTML = txt;
    box.innerHTML = txt

    if (isEmbeddedFrame() || typeof dlg.showModal !== 'function') {
        dlg.classList.add('is-inline-open')
        dlg.setAttribute('open', '')
        if (typeof dlg.scrollIntoView === 'function') {
            dlg.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
        }
        return
    }

    dlg.showModal()

    // Optional: click outside to close
    dlg.addEventListener(
        'click',
        e => {
            const rect = dlg.getBoundingClientRect()
            const inDialog =
                e.clientX >= rect.left &&
                e.clientX <= rect.right &&
                e.clientY >= rect.top &&
                e.clientY <= rect.bottom
            if (!inDialog) closePoemDialog(dlg)
        },
        { once: true }
    )
}

// Wire up any poem buttons on the page
document.addEventListener('click', e => {
    const btn = e.target.closest('.poem-btn')
    if (!btn) return
    const url = btn.getAttribute('data-poem') // e.g., "poem.html" or "./contents/poem.html"
    openPoem(url)
})


const poemCloseBtn = document.querySelector('.poem-close');
if (poemCloseBtn) {
    poemCloseBtn.addEventListener('click', () => {
        const dlg = document.getElementById('poemDialog');
        closePoemDialog(dlg);
    });
}

// Play/Pause toggle
const playBtn = document.getElementById('songPlayPause')
const modalPlayBtn = document.getElementById('modalSongPlayPause')
const songSrc = playBtn ? playBtn.getAttribute('data-song') : ''
const songAudio = songSrc ? new Audio(songSrc) : null

function updatePlayPauseBtns(isPlaying) {
    const textMain = isPlaying ? '⏸️ Pause' : '▶️ Play'
    const textModal = isPlaying ? '⏸️' : '▶️'
    const aria = isPlaying ? 'Pause' : 'Play'
    if (playBtn) {
        playBtn.textContent = textMain
        playBtn.setAttribute('aria-label', aria)
    }
    if (modalPlayBtn) {
        modalPlayBtn.textContent = textModal
        modalPlayBtn.setAttribute('aria-label', aria)
    }
}

function playSong() {
    if (!songAudio) return
    if (songAudio.paused) {
        try {
            songAudio.play()
            updatePlayPauseBtns(true)
            console.log('Play')
        } catch (err) {
            console.error(err)
        }
    } else {
        songAudio.pause()
        updatePlayPauseBtns(false)
        console.log('Pause')
    }
}

if (songAudio) {
    songAudio.addEventListener('ended', () => {
        updatePlayPauseBtns(false)
    })
}

// Volume
const volSlider = document.getElementById('songVolume')
const modalVolSlider = document.getElementById('modalSongVolume')

function adjustVolume(volValue) {
    if (!songAudio) return
    const value = typeof volValue !== 'undefined' ? volValue : (volSlider ? volSlider.value : 0.8)
    songAudio.volume = value
    safeStorageSet('songVol', value)

    if (volSlider && volSlider.value !== value) volSlider.value = value
    if (modalVolSlider && modalVolSlider.value !== value) modalVolSlider.value = value
}

// Spacebar toggles play/pause while modal open
const poemDialogEl = document.getElementById('poemDialog');
if (poemDialogEl) {
    poemDialogEl.addEventListener('keydown', e => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
        if (e.code === 'Space' && playBtn) {
            e.preventDefault()
            playBtn.click()
        }
    })
}


// Click on images to show them full screen
const modal = document.getElementById("fullscreenImgModal");
const modalImg = document.getElementById("modalImg");

let modalUiTimeout = null;
let lastAwakenTime = 0;
let isHoveringUi = false;
let isReviewUiPinned = false;
const VALID_STORY_MODES = ['summary', 'beats', 'passage'];
let isStoryBarVisible = safeStorageGet('reader_story_bar_visible') !== '0';
const _savedStoryViewMode = safeStorageGet('reader_story_view_mode');
let storyViewMode = VALID_STORY_MODES.includes(_savedStoryViewMode)
    ? _savedStoryViewMode
    : 'summary';
let storyBeatsMap = {};

function _normAssetKey(src) {
    return String(src || '').trim().replace(/^\.\//, '').replace(/\.png$/i, '.jpg');
}

function loadEmbeddedStoryBeats() {
    storyBeatsMap = {};
    const el = document.getElementById('storyBeatsData');
    if (el && el.textContent) {
        try {
            const data = JSON.parse(el.textContent);
            if (data && Array.isArray(data.plates)) {
                data.plates.forEach((plate) => {
                    const key = _normAssetKey(plate.asset_src);
                    if (key) storyBeatsMap[key] = plate;
                });
            }
            return;
        } catch (_err) {
            // Fall through gracefully
        }
    }
    if (document.body && document.body.getAttribute('data-has-story-beats') === '1') {
        fetch('story_beats.json', { cache: 'no-store' })
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
                if (!data || !Array.isArray(data.plates)) return;
                data.plates.forEach((plate) => {
                    const key = _normAssetKey(plate.asset_src);
                    if (key) storyBeatsMap[key] = plate;
                });
                if (modal && modal.style.display === 'flex') {
                    renderStoryBar(currentImgIndex);
                }
            })
            .catch(() => {});
    }
}

function _isStoryExpanded() {
    return isStoryBarVisible && storyViewMode !== 'summary';
}

function resetModalHideTimeout() {
    if (modal.classList.contains('hide-ui')) {
        lastAwakenTime = Date.now();
    }
    modal.classList.remove('hide-ui');

    if (modalUiTimeout) {
        clearTimeout(modalUiTimeout);
    }

    if (isHoveringUi || isReviewUiPinned || _isStoryExpanded()) return;

    modalUiTimeout = setTimeout(() => {
        if (!isHoveringUi && !isReviewUiPinned && !_isStoryExpanded()) {
            modal.classList.add('hide-ui');
        }
    }, 2800);
}

// Ensure hovered controls block the hide timeout
const uiSelectors = [
    '.slideshow-controls',
    '.modal-song-banner',
    '.modal-top-left',
    '.modal-story-bar',
    '#modalClose',
    '.modal-chap-nav',
    '.modal-nav-btn'
];

const uiElements = document.querySelectorAll(uiSelectors.join(', '));

uiElements.forEach(el => {
    el.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') {
            isHoveringUi = true;
            resetModalHideTimeout();
        }
    });
    el.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') {
            isHoveringUi = false;
            resetModalHideTimeout();
        }
    });
});

modal.addEventListener('mousemove', resetModalHideTimeout);
modal.addEventListener('click', resetModalHideTimeout);
modal.addEventListener('touchstart', resetModalHideTimeout, { passive: true });

const modalInfo = document.getElementById("modalInfo");
const modalStoryToggleBtn = document.getElementById("modalStoryToggleBtn");
const modalStoryBar = document.getElementById("modalStoryBar");
const prevBtn = document.getElementById("modalPrev");
const nextBtn = document.getElementById("modalNext");
const prevChapBtn = document.getElementById("modalPrevChap");
const nextChapBtn = document.getElementById("modalNextChap");

const images = Array.from(document.querySelectorAll("img")).filter(img => img.id !== "modalImg");
let currentImgIndex = 0;

function resizeModalImg() {
    if (!modalImg || !modalImg.naturalWidth) return;
    const intrinsicRatio = modalImg.naturalWidth / modalImg.naturalHeight;
    let reservedVertical = 0;
    if (modal && modal.classList.contains('has-story-bar')) {
        const barHeight = (modalStoryBar && !modalStoryBar.hidden && modalStoryBar.offsetHeight)
            ? modalStoryBar.offsetHeight
            : (modal.classList.contains('is-story-expanded') ? 220 : 120);
        const modalStyle = window.getComputedStyle(modal);
        const padTop = parseFloat(modalStyle.paddingTop) || 0;
        const padBottom = parseFloat(modalStyle.paddingBottom) || 0;
        reservedVertical = padTop + padBottom + barHeight + 24;
    }
    const maxHeightPx = reservedVertical
        ? Math.max(180, window.innerHeight - reservedVertical)
        : Math.round(window.innerHeight * 0.95);
    const maxWidthPx = Math.round(window.innerWidth * 0.95);
    const windowRatio = maxWidthPx / maxHeightPx;

    // Tightly fit the image inside available bounds to maintain the precise click box
    if (intrinsicRatio > windowRatio) {
        modalImg.style.width = `${maxWidthPx}px`;
        modalImg.style.height = 'auto';
        modalImg.style.maxHeight = `${maxHeightPx}px`;
    } else {
        modalImg.style.width = 'auto';
        modalImg.style.height = `${maxHeightPx}px`;
        modalImg.style.maxHeight = `${maxHeightPx}px`;
    }
}

if (modalImg) {
    modalImg.addEventListener('load', resizeModalImg);
    window.addEventListener('resize', resizeModalImg);
    window.addEventListener('orientationchange', () => setTimeout(resizeModalImg, 120));
}

function getChapterIndexForImage(imgIndex) {
    if (imgIndex < 0 || imgIndex >= images.length) return -1;
    const parentTab = images[imgIndex].closest('.tab');
    if (!parentTab) return -1;
    const tabs = Array.from(document.querySelectorAll('.tab'));
    return tabs.indexOf(parentTab);
}

function updateModalImage(index) {
    if (index < 0 || index >= images.length) return;

    if (typeof hideGameUI === 'function') hideGameUI();

    // Set actual image
    modalImg.src = images[index].src;
    resizeModalImg();

    // Determine the chapter info
    if (modalInfo) {
        const tabIndex = getChapterIndexForImage(index);
        if (tabIndex !== -1) {
            const selectOptions = document.getElementById('tab-select').options;
            const chapterName = selectOptions[tabIndex] ? selectOptions[tabIndex].text : "Unknown Chapter";
            modalInfo.textContent = `${chapterName} (Image ${index + 1} of ${images.length})`;
        } else {
            modalInfo.textContent = `Image ${index + 1} of ${images.length}`;
        }
    }

    // Toggle Modal Chapter skip buttons visibility
    if (prevChapBtn && nextChapBtn) {
        const currentChapIndex = getChapterIndexForImage(index);

        let hasPrevChapImg = false;
        for (let i = index - 1; i >= 0; i--) {
            if (getChapterIndexForImage(i) < currentChapIndex) {
                hasPrevChapImg = true;
                break;
            }
        }

        let hasNextChapImg = false;
        for (let i = index + 1; i < images.length; i++) {
            if (getChapterIndexForImage(i) > currentChapIndex) {
                hasNextChapImg = true;
                break;
            }
        }

        prevChapBtn.style.visibility = hasPrevChapImg ? "visible" : "hidden";
        nextChapBtn.style.visibility = hasNextChapImg ? "visible" : "hidden";
    }

    // Sync the background DOM silently to exactly where we are
    const targetImg = images[index];
    const parentTab = targetImg.closest('.tab');
    if (parentTab) {
        const tabs = Array.from(document.querySelectorAll('.tab'));
        const tabIndex = tabs.indexOf(parentTab);
        if (tabIndex !== -1) {
            showTab(tabIndex);
        }
    }
    // Small delay to ensure display: block on the tab is processed before scrolling
    setTimeout(() => {
        targetImg.scrollIntoView({ behavior: 'instant', block: 'center' });
    }, 50);

    // Game Integration: check if image is an enemy
    const fightBtn = document.getElementById('fightEnemyBtn');
    if (fightBtn && window.enemyMetadata) {
        const imgSrc = images[index].getAttribute('src');
        if (window.enemyMetadata[imgSrc]) {
            fightBtn.style.display = 'block';
            fightBtn.classList.add('start-animation');
            const newEnemy = window.enemyMetadata[imgSrc];
            if (!window.currentEnemy || window.currentEnemy.name !== newEnemy.name) {
                window.currentEnemy = newEnemy;
                window.enemyState = {
                    lives: newEnemy.lives || 1,
                    usedMagics: []
                };
            }

            // Reset strength to default (Medium)
            updateStrengthFromSlider(2);
            if (document.getElementById('strengthSlider')) {
                document.getElementById('strengthSlider').value = 2;
            }
        } else {
            fightBtn.style.display = 'none';
        }
    }

    if (typeof resetSlideshowTimer === 'function') resetSlideshowTimer();
    renderStoryBar(index);
    document.dispatchEvent(new CustomEvent('interactivebook:modalchange', {
        detail: getCurrentImageMeta()
    }));
}

function _domEl(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (typeof text === 'string') node.textContent = text;
    return node;
}

function getProseBetweenImages(imgIndex) {
    const img = images[imgIndex];
    if (!img) return [];
    const tab = img.closest('.tab');
    if (!tab) return [];
    const nodes = Array.from(tab.querySelectorAll('p, img, figure.wip-scene-card'));
    const targetPos = nodes.indexOf(img);
    if (targetPos === -1) return [];
    let groupStart = targetPos;
    while (
        groupStart > 0 &&
        (nodes[groupStart - 1].tagName === 'IMG' || nodes[groupStart - 1].classList.contains('wip-scene-card'))
    ) {
        groupStart--;
    }
    let startPos = 0;
    for (let i = groupStart - 1; i >= 0; i--) {
        if (nodes[i].tagName === 'IMG' || nodes[i].classList.contains('wip-scene-card')) {
            startPos = i + 1;
            break;
        }
    }
    const paras = [];
    for (let i = startPos; i < groupStart; i++) {
        if (nodes[i].tagName === 'P') {
            const txt = (nodes[i].textContent || '').trim();
            if (txt) paras.push(txt);
        }
    }
    return paras;
}

function getStoryBeatForImage(imgIndex) {
    const img = images[imgIndex];
    if (!img) {
        return { title: '', location: '', characters: [], summary: '', beats: [], proseExcerpt: [], hasAuthoredBeat: false };
    }
    const assetSrc = _normAssetKey(img.getAttribute('data-asset-src') || img.getAttribute('src') || '');
    const authored = storyBeatsMap[assetSrc] || null;
    const alt = (img.getAttribute('alt') || '').trim();
    const proseExcerpt = getProseBetweenImages(imgIndex);
    const tabIdx = getChapterIndexForImage(imgIndex);
    const select = document.getElementById('tab-select');
    const chapterTitle = (tabIdx !== -1 && select && select.options && select.options[tabIdx])
        ? select.options[tabIdx].text
        : '';

    const title = (authored && authored.title) ? authored.title : (alt || chapterTitle || `Illustration ${imgIndex + 1}`);
    const location = (authored && authored.location) ? authored.location : '';
    const characters = (authored && Array.isArray(authored.characters)) ? authored.characters : [];
    const summary = (authored && authored.summary)
        ? authored.summary
        : (alt || (proseExcerpt.length ? proseExcerpt[proseExcerpt.length - 1] : ''));
    const beats = (authored && Array.isArray(authored.beats) && authored.beats.length)
        ? authored.beats
        : (alt ? [alt] : (proseExcerpt.length ? [proseExcerpt[proseExcerpt.length - 1]] : []));

    return {
        title,
        location,
        characters,
        summary,
        beats,
        proseExcerpt,
        chapterTitle,
        hasAuthoredBeat: Boolean(authored),
    };
}

function renderStoryBar(imgIndex) {
    if (!modal) return;
    const beat = getStoryBeatForImage(imgIndex);
    const hasContent = Boolean(beat.title || beat.summary || beat.beats.length || beat.proseExcerpt.length);
    const visible = isStoryBarVisible && hasContent;
    const expanded = visible && storyViewMode !== 'summary';

    modal.classList.toggle('has-story-bar', visible);
    modal.classList.toggle('is-story-expanded', expanded);

    if (modalStoryToggleBtn) {
        modalStoryToggleBtn.setAttribute('aria-pressed', isStoryBarVisible ? 'true' : 'false');
        modalStoryToggleBtn.classList.toggle('is-active', isStoryBarVisible);
        modalStoryToggleBtn.textContent = isStoryBarVisible ? 'ⓘ Info: On' : 'ⓘ Info: Off';
    }

    if (!modalStoryBar) return;
    modalStoryBar.textContent = '';
    if (!visible) {
        modalStoryBar.hidden = true;
        return;
    }

    modalStoryBar.hidden = false;
    const head = _domEl('div', 'story-bar-head');
    const titleWrap = _domEl('div', 'story-bar-title-wrap');
    titleWrap.appendChild(_domEl('strong', 'story-bar-title', beat.title));

    if (beat.location || beat.characters.length) {
        const metaLine = _domEl('div', 'story-bar-meta-line');
        if (beat.location) {
            metaLine.appendChild(_domEl('span', 'story-meta-place', `📍 ${beat.location}`));
        }
        if (beat.location && beat.characters.length) {
            metaLine.appendChild(_domEl('span', 'story-meta-sep', '·'));
        }
        if (beat.characters.length) {
            metaLine.appendChild(_domEl('span', 'story-meta-chars', beat.characters.join(', ')));
        }
        titleWrap.appendChild(metaLine);
    }

    const selector = _domEl('div', 'story-mode-selector');
    selector.setAttribute('role', 'group');
    selector.setAttribute('aria-label', 'Story detail level');
    const modes = [
        { id: 'summary', label: 'Summary', disabled: false },
        { id: 'beats', label: 'Beats', disabled: false },
        { id: 'passage', label: 'Passage', disabled: beat.proseExcerpt.length === 0 },
    ];
    modes.forEach((m) => {
        const btn = _domEl('button', `story-mode-btn${storyViewMode === m.id ? ' is-active' : ''}`, m.label);
        btn.type = 'button';
        btn.setAttribute('data-story-mode', m.id);
        btn.setAttribute('aria-pressed', storyViewMode === m.id ? 'true' : 'false');
        if (m.disabled) btn.disabled = true;
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setStoryViewMode(m.id);
        });
        selector.appendChild(btn);
    });

    head.appendChild(titleWrap);
    head.appendChild(selector);
    modalStoryBar.appendChild(head);

    const body = _domEl('div', 'story-bar-body');
    if (storyViewMode === 'beats' && beat.beats.length) {
        const list = _domEl('ul', 'story-bar-beats');
        beat.beats.forEach((b) => list.appendChild(_domEl('li', '', b)));
        body.appendChild(list);
    } else if (storyViewMode === 'passage' && beat.proseExcerpt.length) {
        const passageBox = _domEl('div', 'story-bar-passage');
        beat.proseExcerpt.forEach((txt) => passageBox.appendChild(_domEl('p', '', txt)));
        body.appendChild(passageBox);
    } else if (beat.summary) {
        body.appendChild(_domEl('p', 'story-bar-summary', beat.summary));
    }
    modalStoryBar.appendChild(body);
    resizeModalImg();
}

function setStoryViewMode(mode) {
    const normalized = VALID_STORY_MODES.includes(mode) ? mode : 'summary';
    storyViewMode = normalized;
    isStoryBarVisible = true;
    safeStorageSet('reader_story_view_mode', normalized);
    safeStorageSet('reader_story_bar_visible', '1');
    if (normalized !== 'summary' && slideshowIntervalId) {
        toggleSlideshow();
    }
    renderStoryBar(currentImgIndex);
    resizeModalImg();
    resetModalHideTimeout();
}

function toggleStoryBar(forceVisible) {
    const next = typeof forceVisible === 'boolean' ? forceVisible : !isStoryBarVisible;
    isStoryBarVisible = next;
    safeStorageSet('reader_story_bar_visible', next ? '1' : '0');
    renderStoryBar(currentImgIndex);
    resizeModalImg();
    resetModalHideTimeout();
}

if (modalStoryToggleBtn) {
    modalStoryToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleStoryBar();
    });
}

function getCurrentChapterMeta() {
    const select = document.getElementById('tab-select');
    const idx = select ? parseInt(select.value, 10) : 0;
    const chapterIndex = Number.isNaN(idx) ? 0 : idx;
    const chapterTitle = (select && select.options && select.options[chapterIndex])
        ? select.options[chapterIndex].text
        : `Chapter ${chapterIndex + 1}`;
    return { chapterIndex, chapterTitle };
}

function getCurrentImageMeta() {
    const img = images[currentImgIndex] || null;
    if (!img) return null;
    const tabIdx = getChapterIndexForImage(currentImgIndex);
    const select = document.getElementById('tab-select');
    const chapterTitle = (tabIdx !== -1 && select && select.options && select.options[tabIdx])
        ? select.options[tabIdx].text
        : getCurrentChapterMeta().chapterTitle;
    const assetSrc = img.getAttribute('data-asset-src') || img.getAttribute('src') || '';
    return {
        index: currentImgIndex,
        total: images.length,
        assetSrc,
        alt: img.getAttribute('alt') || '',
        chapterIndex: tabIdx !== -1 ? tabIdx : getCurrentChapterMeta().chapterIndex,
        chapterTitle,
    };
}

function getBookSlug() {
    const attr = document.body ? (document.body.getAttribute('data-book-slug') || '') : '';
    if (attr) return attr;
    return window.location.pathname.replace(/^\/books\//, '').replace(/\/index\.html$/, '').replace(/\/$/, '');
}

window.InteractiveBookReader = {
    getCurrentImageMeta,
    getCurrentChapterMeta,
    getBookSlug,
    setStoryViewMode,
    toggleStoryBar,
    pauseModalAutoHide(pinned) {
        isReviewUiPinned = Boolean(pinned);
        resetModalHideTimeout();
    },
};

function startMainSlideshow() {
    // 1. Kick off music if it isn't playing
    if (songAudio && songAudio.paused) {
        playSong();
    }

    // 2. Open the modal explicitly on the very first image
    if (images.length > 0) {
        currentImgIndex = 0;
        lastAwakenTime = Date.now();
        updateModalImage(currentImgIndex);
        modal.style.display = "flex";
        resetModalHideTimeout();

        // 3. Force start the auto-advance interval if not active
        if (!slideshowIntervalId) {
            toggleSlideshow();
        }
    }
}

let slideshowIntervalId = null;
let slideshowIntervalSeconds = 12.0;

function changeSlideshowInterval(delta) {
    slideshowIntervalSeconds += delta;
    if (slideshowIntervalSeconds < 1.0) slideshowIntervalSeconds = 1.0; // min 1s
    if (slideshowIntervalSeconds > 60) slideshowIntervalSeconds = 60; // max 60s

    const display = document.getElementById('slideshowIntervalDisplay');
    if (display) {
        display.textContent = slideshowIntervalSeconds.toFixed(1) + 's';
    }

    // If currently running, restart the interval with the new time
    resetSlideshowTimer();
}

function resetSlideshowTimer() {
    if (slideshowIntervalId) {
        clearInterval(slideshowIntervalId);
        slideshowIntervalId = setInterval(() => {
            const nextArrow = document.getElementById("modalNext");
            if (nextArrow) nextArrow.click();
        }, slideshowIntervalSeconds * 1000);
    }
}

function toggleSlideshow() {
    const btn = document.getElementById('modalSlideshowBtn');
    if (slideshowIntervalId) {
        clearInterval(slideshowIntervalId);
        slideshowIntervalId = null;
        if (btn) {
            btn.textContent = '📽️';
            btn.title = 'Start Slideshow (Space)';
            btn.style.background = ''; // reset to CSS default
        }
    } else {
        slideshowIntervalId = setInterval(() => {
            const nextArrow = document.getElementById("modalNext");
            if (nextArrow) nextArrow.click();
        }, slideshowIntervalSeconds * 1000);

        if (btn) {
            btn.textContent = '⏹️';
            btn.title = 'Stop Slideshow (Space)';
            btn.style.background = 'rgba(217, 83, 79, 0.9)'; // Stand out red so user knows it is active
        }
    }
}

function syncAndCloseModal() {
    modal.style.display = "none";
    if (slideshowIntervalId) {
        // Auto-kill the background process so it doesn't leak memory and jump state around
        toggleSlideshow();
    }
    if (typeof hideGameUI === 'function') hideGameUI();
}

function _replaceMissingImgWithCard(img) {
    if (!img || !img.parentNode || img.dataset.wipFallbackApplied === '1') return;
    img.dataset.wipFallbackApplied = '1';
    const src = img.getAttribute('data-asset-src') || img.getAttribute('src') || '';
    const alt = img.getAttribute('alt') || 'Scene illustration not generated yet.';
    const fig = document.createElement('figure');
    fig.className = 'wip-scene-card';
    fig.setAttribute('data-asset-src', src);
    fig.setAttribute('data-asset-status', 'pending');
    fig.setAttribute('data-scene-alt', alt);

    const head = document.createElement('div');
    head.className = 'wip-scene-head';
    const badge = document.createElement('span');
    badge.className = 'wip-scene-badge';
    badge.textContent = 'Illustration pending';
    const code = document.createElement('code');
    code.className = 'wip-scene-file';
    code.textContent = src;
    head.appendChild(badge);
    head.appendChild(code);

    const cap = document.createElement('figcaption');
    cap.className = 'wip-scene-alt';
    cap.textContent = alt;

    fig.appendChild(head);
    fig.appendChild(cap);
    img.parentNode.replaceChild(fig, img);
    document.dispatchEvent(new CustomEvent('interactivebook:wipcard', { detail: { element: fig, assetSrc: src, alt } }));
}

images.forEach((img, index) => {
    img.addEventListener('error', () => {
        _replaceMissingImgWithCard(img);
    });
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
        _replaceMissingImgWithCard(img);
    }
    img.addEventListener("click", () => {
        if (img.dataset.wipFallbackApplied === '1') return;
        currentImgIndex = index;
        lastAwakenTime = Date.now();
        modal.style.display = "flex";
        resetModalHideTimeout();
        updateModalImage(currentImgIndex);
    });
});

if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex - 1 + images.length) % images.length;
        updateModalImage(currentImgIndex);
    });

    nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex + 1) % images.length;
        updateModalImage(currentImgIndex);
    });
}

if (prevChapBtn && nextChapBtn) {
    prevChapBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const currentChapIndex = getChapterIndexForImage(currentImgIndex);
        let targetImgIndex = -1;

        // Search backwards for the FIRST image of the PREVIOUS chapter
        for (let i = currentImgIndex - 1; i >= 0; i--) {
            const lookChapIndex = getChapterIndexForImage(i);
            if (lookChapIndex < currentChapIndex) {
                // Keep walking backward as long as it matches this previous chapter
                targetImgIndex = i;
                for (let j = i - 1; j >= 0; j--) {
                    if (getChapterIndexForImage(j) === lookChapIndex) {
                        targetImgIndex = j;
                    } else {
                        break;
                    }
                }
                break;
            }
        }

        if (targetImgIndex !== -1) {
            currentImgIndex = targetImgIndex;
            updateModalImage(currentImgIndex);
        }
    });

    nextChapBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const currentChapIndex = getChapterIndexForImage(currentImgIndex);
        let targetImgIndex = -1;

        // Search forwards for the FIRST image of the NEXT chapter
        for (let i = currentImgIndex + 1; i < images.length; i++) {
            if (getChapterIndexForImage(i) > currentChapIndex) {
                targetImgIndex = i;
                break;
            }
        }

        if (targetImgIndex !== -1) {
            currentImgIndex = targetImgIndex;
            updateModalImage(currentImgIndex);
        }
    });
}

// Close modal on click anywhere, except the nav buttons
modal.addEventListener("click", (e) => {
    // Prevent immediate close if we just woke up the UI from hiding, or just opened the modal
    if (Date.now() - lastAwakenTime < 500) return;

    if (e.target !== prevBtn && e.target !== nextBtn &&
        e.target !== prevChapBtn && e.target !== nextChapBtn &&
        e.target !== modalImg &&
        e.target !== document.getElementById('fightEnemyBtn') &&
        !e.target.closest('.modal-song-banner') &&
        !e.target.closest('.modal-top-left') &&
        !e.target.closest('.modal-story-bar') &&
        !e.target.closest('.slideshow-controls') &&
        !e.target.closest('#gameUIContainer') &&
        !e.target.closest('#rrModalBar') &&
        !e.target.closest('.rr-panel') &&
        !e.target.closest('.rr-modal-btn') &&
        !e.target.closest('.rr-drawer') &&
        !e.target.closest('.rr-fab')) {
        syncAndCloseModal();
    }
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
    // Ignore key commands if user is interacting with an input or review panel
    if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.tagName === 'SELECT' ||
        e.target.isContentEditable ||
        (e.target.closest && e.target.closest('.rr-panel, .rr-drawer'))
    ) return;

    const isSlideshowOpen = modal.style.display === "flex";
    const poemDialog = document.getElementById('poemDialog');
    const isCombatOpen = document.getElementById('gameUIContainer') && document.getElementById('gameUIContainer').style.display !== 'none';

    // If combat is open, we disable most general book shortcuts to avoid collisions
    // Escape should still work to close everything
    if (isCombatOpen) {
        return;
    }

    const wakesUiKeys = ['s', 'o', 'p', 'b'];
    if (isSlideshowOpen && (wakesUiKeys.includes(e.key.toLowerCase()) || e.code === 'Space')) {
        resetModalHideTimeout();
    }

    if (e.key.toLowerCase() === "c") {
        const select = document.getElementById('tab-select');
        if (select) {
            e.preventDefault();
            if (select.size > 1) {
                select.size = 1;
                select.blur();
            } else {
                const optCount = select.querySelectorAll('option').length;
                select.size = Math.min(optCount, 10);
                select.focus();
            }
        }
    }

    if (e.key.toLowerCase() === "b") {
        const fightBtn = document.getElementById('fightEnemyBtn');
        if (fightBtn && fightBtn.style.display !== 'none') {
            e.preventDefault();
            fightBtn.click();
        }
    }

    if (e.key.toLowerCase() === "g") {
        const gameBtn = document.getElementById('playMiniGameBtn');
        if (gameBtn) {
            e.preventDefault();
            gameBtn.click();
        }
    }

    if (e.key.toLowerCase() === "p") {
        e.preventDefault();
        playSong();
    }

    if (e.key.toLowerCase() === "o") {
        e.preventDefault();
        if (isPoemDialogOpen(poemDialog)) {
            closePoemDialog(poemDialog);
        } else {
            const poemBtn = document.querySelector('.poem-btn');
            if (poemBtn) openPoem(poemBtn.getAttribute('data-poem'));
        }
    }

    if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (isSlideshowOpen) {
            syncAndCloseModal();
        } else {
            startMainSlideshow();
        }
    }

    if (e.code === "Space") {
        if (isSlideshowOpen && !isPoemDialogOpen(poemDialog)) {
            e.preventDefault();
            toggleSlideshow();
        }
    }

    if (e.key === "Tab") {
        e.preventDefault();
        if (isSlideshowOpen) resetModalHideTimeout();
        if (e.shiftKey) {
            if (isSlideshowOpen && prevChapBtn) {
                prevChapBtn.click();
            } else {
                navChapter(-1);
            }
        } else {
            if (isSlideshowOpen && nextChapBtn) {
                nextChapBtn.click();
            } else {
                navChapter(1);
            }
        }
    }

    if (isSlideshowOpen) {
        if (e.key.toLowerCase() === "i") {
            e.preventDefault();
            toggleStoryBar();
        } else if (e.key === "ArrowLeft") {
            resetModalHideTimeout();
            prevBtn.click();
        } else if (e.key === "ArrowRight") {
            resetModalHideTimeout();
            nextBtn.click();
        } else if (e.key === "Escape") {
            if (isStoryBarVisible && storyViewMode !== 'summary') {
                setStoryViewMode('summary');
            } else {
                syncAndCloseModal();
            }
        }
    }
});

