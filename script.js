(() => {
  const inputA = document.getElementById("input-a");
  const inputB = document.getElementById("input-b");
  const presetBtns = document.querySelectorAll(".preset-btn[data-a]");
  const randomBtn = document.getElementById("random-btn");

  const judgmentBadge = document.getElementById("judgment-badge");
  const judgmentText = document.getElementById("judgment-text");

  const origAEl = document.getElementById("orig-a");
  const origBEl = document.getElementById("orig-b");
  const origAnswerEl = document.getElementById("orig-answer");
  const origNoteEl = document.getElementById("orig-note");

  const bridgeArrow = document.getElementById("bridge-arrow");
  const arrowLabel = document.getElementById("arrow-label");
  const cardReversed = document.getElementById("card-reversed");
  const reverseTag = document.getElementById("reverse-tag");
  const revLeftEl = document.getElementById("rev-left");
  const revRightEl = document.getElementById("rev-right");
  const ruleHintEl = document.getElementById("rule-hint");
  const revIntermediateEl = document.getElementById("rev-intermediate");

  const minusCheckbox = document.getElementById("minus-checkbox");
  const attachedMinusEl = document.getElementById("attached-minus");
  const finalNumberEl = document.getElementById("final-number");
  const finalAnswerBadge = document.getElementById("final-answer");

  function cleanNum(n) {
    if (!Number.isFinite(n)) return 0;
    return Math.round(n * 1e9) / 1e9;
  }

  function formatDisplay(n) {
    const val = cleanNum(n);
    if (val < 0) {
      return `−${Math.abs(val)}`;
    }
    return String(val);
  }

  function getInputs() {
    const a = parseFloat(inputA.value);
    const b = parseFloat(inputB.value);
    return {
      a: Number.isFinite(a) ? cleanNum(a) : 0,
      b: Number.isFinite(b) ? cleanNum(b) : 0,
    };
  }

  function updateFinalBadge(absDiff) {
    const isChecked = minusCheckbox.checked;
    finalNumberEl.textContent = String(absDiff);

    if (isChecked && absDiff !== 0) {
      attachedMinusEl.classList.remove("is-off");
      finalAnswerBadge.classList.remove("no-minus");
    } else {
      attachedMinusEl.classList.add("is-off");
      finalAnswerBadge.classList.add("no-minus");
    }
  }

  function renderAll(resetCheckbox = true) {
    const { a, b } = getInputs();
    const diff = cleanNum(a - b);
    const isNegative = a < b;

    origAEl.textContent = formatDisplay(a);
    origBEl.textContent = formatDisplay(b);
    origAnswerEl.textContent = formatDisplay(diff);

    if (isNegative) {
      const reversedDiff = cleanNum(b - a);

      judgmentBadge.className = "judgment-badge is-negative";
      judgmentText.textContent = `${formatDisplay(a)} < ${formatDisplay(b)} なので、答えはマイナスになる！（逆にして計算しよう）`;

      origNoteEl.innerHTML = "小さい数から大きい数を引くので、<br />そのままでは計算しにくい";

      cardReversed.classList.remove("is-disabled");
      bridgeArrow.style.opacity = "1";
      arrowLabel.textContent = "逆にする！";
      reverseTag.textContent = "逆";

      revLeftEl.textContent = formatDisplay(b);
      revLeftEl.className = "num-chip chip-b";
      revRightEl.textContent = formatDisplay(a);
      revRightEl.className = "num-chip chip-a";

      ruleHintEl.textContent = `${formatDisplay(a)} − ${formatDisplay(b)} → ${formatDisplay(b)} − ${formatDisplay(a)} にする`;
      revIntermediateEl.textContent = formatDisplay(reversedDiff);

      minusCheckbox.disabled = false;
      if (resetCheckbox) {
        minusCheckbox.checked = true;
      }
      updateFinalBadge(reversedDiff);
    } else {
      judgmentBadge.className = "judgment-badge is-non-negative";
      judgmentText.textContent = `${formatDisplay(a)} ≥ ${formatDisplay(b)} なので、ひっくり返さずそのまま計算できる！`;

      origNoteEl.innerHTML = "大きい数から小さい数を引くので、<br />そのまま引き算できます";

      cardReversed.classList.add("is-disabled");
      bridgeArrow.style.opacity = "0.35";
      arrowLabel.textContent = "そのままOK";
      reverseTag.textContent = "逆にする必要なし";

      revLeftEl.textContent = formatDisplay(a);
      revLeftEl.className = "num-chip chip-a";
      revRightEl.textContent = formatDisplay(b);
      revRightEl.className = "num-chip chip-b";

      ruleHintEl.textContent = "a ≥ b のときはそのまま計算";
      revIntermediateEl.textContent = formatDisplay(diff);

      minusCheckbox.checked = false;
      minusCheckbox.disabled = true;
      updateFinalBadge(diff);
    }
  }

  function syncPresetActiveState() {
    const curA = inputA.value.trim();
    const curB = inputB.value.trim();
    presetBtns.forEach((btn) => {
      if (btn.dataset.a === curA && btn.dataset.b === curB) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  inputA.addEventListener("input", () => {
    syncPresetActiveState();
    renderAll(true);
  });

  inputB.addEventListener("input", () => {
    syncPresetActiveState();
    renderAll(true);
  });

  minusCheckbox.addEventListener("change", () => {
    const { a, b } = getInputs();
    const reversedDiff = cleanNum(Math.abs(b - a));
    updateFinalBadge(reversedDiff);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      inputA.value = btn.dataset.a;
      inputB.value = btn.dataset.b;
      syncPresetActiveState();
      renderAll(true);
    });
  });

  randomBtn.addEventListener("click", () => {
    const a = Math.floor(Math.random() * 70) + 10;
    const extra = Math.floor(Math.random() * 70) + 15;
    const b = a + extra;
    inputA.value = a;
    inputB.value = b;
    syncPresetActiveState();
    renderAll(true);
  });

  renderAll(true);
})();
