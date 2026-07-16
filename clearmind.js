/* =========================================================
   Flipkart AI-Compare — navigation & interaction logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const screens = document.querySelectorAll('.screen');

  /* ---------- core screen switcher ---------- */
  function goToScreen(id){
    screens.forEach(s => s.classList.remove('active'));
    const target = document.getElementById(`screen-${id}`);
    if(target) target.classList.add('active');

    // sync bottom-nav highlight across whichever screen is now visible
    document.querySelectorAll(`#screen-${id} .nav-item, #screen-${id} .nav-fab`)
      .forEach(el => {
        const isMatch = el.dataset.target === String(id);
        el.classList.toggle('active', isMatch);
      });

    // close any open bottom sheets when navigating away
    document.querySelectorAll('.comparing-sheet').forEach(sheet => sheet.classList.remove('open'));
  }

  /* ---------- bottom nav + back arrows ---------- */
  document.querySelectorAll('[data-target]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      goToScreen(el.dataset.target);
    });
  });

  document.querySelectorAll('[data-back]').forEach(el => {
    el.addEventListener('click', () => goToScreen(el.dataset.back));
  });

  /* ---------- Screen 1 → Screen 2 (open comparing sheet) ---------- */
  const btnOpenCompare = document.getElementById('btn-open-compare');
  const sheet1 = document.getElementById('comparing-sheet');
  const sheetClose = document.getElementById('sheet-close');

  btnOpenCompare.addEventListener('click', () => {
    sheet1.classList.add('open');
  });
  sheetClose.addEventListener('click', () => sheet1.classList.remove('open'));

  /* ---------- Screen 2 → Screen 3 (Add Product) ---------- */
  document.getElementById('btn-add-product').addEventListener('click', () => {
    sheet1.classList.remove('open');
    goToScreen(3);
  });

  /* Screen 1 sheet's own Compare Now (in case user compares w/ just one product still) */
  document.getElementById('btn-compare-now-1').addEventListener('click', () => {
    goToScreen(3);
  });

  /* ---------- Screen 3: picking a product opens the 2-product sheet ---------- */
  const sheet3 = document.getElementById('comparing-sheet-3');
  const popularCards = document.querySelectorAll('.popular-card');
  const pickBelowBtn = document.querySelector('.pick-below-btn');

  function selectSecondProduct(){
    // The full comparison experience (screens 4-7) is pre-built around
    // the Galaxy S24 Ultra vs iPhone 15 Pro Max pairing, so selecting
    // any card confirms that match-up and opens the compare sheet.
    sheet3.classList.add('open');
  }

  popularCards.forEach(card => {
    card.addEventListener('click', selectSecondProduct);
  });
  pickBelowBtn.addEventListener('click', selectSecondProduct);

  /* ---------- Screen 3 → Screen 4 (Compare Now) ---------- */
  document.getElementById('btn-compare-now-3').addEventListener('click', () => {
    goToScreen(4);
  });

  /* ---------- Screen 4: feature tabs (visual only) ---------- */
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('tab-active'));
      tab.classList.add('tab-active');
    });
  });

  /* ---------- Screen 5: AI chat interactions ---------- */
  const chatArea   = document.getElementById('chat-area');
  const chatInput  = document.getElementById('chat-input');
  const chatSend   = document.getElementById('chat-send');

  const canned = {
    'Which is better for gaming?': 'The Galaxy S24 Ultra edges ahead for gaming thanks to its larger 5000mAh battery and higher refresh-rate sustained performance, while the iPhone 15 Pro Max leads in raw single-core power from the A17 Pro chip.',
    'Which camera is better at night?': 'The iPhone 15 Pro Max is rated better for night photography by verified reviewers, with more natural colour tuning, though the S24 Ultra offers superior zoom range.',
    'Which has better battery life?': "The Galaxy S24 Ultra reports longer real-world battery life on average, largely due to its bigger 5000mAh cell versus the iPhone 15 Pro Max's 4441mAh."
  };

  function addMessage(text, fromUser){
    const wrap = document.createElement('div');
    wrap.className = 'chat-msg' + (fromUser ? ' user' : '');

    if(!fromUser){
      const avatar = document.createElement('span');
      avatar.className = 'chat-avatar';
      avatar.textContent = 'AI';
      wrap.appendChild(avatar);
    }

    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    const p = document.createElement('p');
    p.textContent = text;
    bubble.appendChild(p);

    if(!fromUser){
      const src = document.createElement('p');
      src.className = 'chat-source';
      src.textContent = 'Flipkart Review Intelligence';
      bubble.appendChild(src);
    }

    wrap.appendChild(bubble);
    chatArea.appendChild(wrap);
    chatArea.scrollTop = chatArea.scrollHeight;
  }

  function handleSend(text){
    const message = (text || chatInput.value).trim();
    if(!message) return;
    addMessage(message, true);
    chatInput.value = '';

    setTimeout(() => {
      const reply = canned[message] || "That's a great question — based on verified reviews, both phones perform well here, but the Galaxy S24 Ultra tends to lead on value while the iPhone 15 Pro Max leads on polish and finish.";
      addMessage(reply, false);
    }, 500);
  }

  chatSend.addEventListener('click', () => handleSend());
  chatInput.addEventListener('keydown', e => {
    if(e.key === 'Enter') handleSend();
  });
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => handleSend(chip.dataset.q));
  });

});