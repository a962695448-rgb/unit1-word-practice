(() => {
  "use strict";

  const words = [
    { word: "where", ipa: "/weə(r)/", meaning: "在哪里；到哪里", page: 4, tip: "嘴唇先收圆发 /w/，再轻轻滑向 /eə/。", aliases: ["where"] },
    { word: "from", ipa: "/frɒm/", meaning: "来自；从……来", page: 4, tip: "上牙轻碰下唇，轻轻送气发 /f/。", aliases: ["from"] },
    { word: "about", ipa: "/əˈbaʊt/", meaning: "关于；大约", page: 4, tip: "重音在第二部分 /baʊt/，要读得更清楚。", aliases: ["about"] },
    { word: "today", ipa: "/təˈdeɪ/", meaning: "今天", page: 5, tip: "重音在 /deɪ/，后半部分和 day 一样。", aliases: ["today"] },
    { word: "teacher", ipa: "/ˈtiːtʃə(r)/", meaning: "教师", page: 5, tip: "先读 teach，再轻轻加上 /ə/。", aliases: ["teacher"] },
    { word: "student", ipa: "/ˈstjuːdnt/", meaning: "学生", page: 5, tip: "开头 /stj/ 要连起来，不要拆得太开。", aliases: ["student"] },
    { word: "after", ipa: "/ˈɑːftə(r)/", meaning: "在……后面", page: 7, tip: "第一个音节重读，读成 AF-ter。", aliases: ["after"] },
    { word: "who", ipa: "/huː/", meaning: "谁；什么人", page: 7, tip: "字母 w 不发音，直接读 /huː/。", aliases: ["who"] },
    { word: "girl", ipa: "/ɡɜːl/", meaning: "女孩", page: 7, tip: "中间的 /ɜː/ 稍微拉长，结尾轻轻发 /l/。", aliases: ["girl"] },
    { word: "neighbour", ipa: "/ˈneɪbə(r)/", meaning: "邻居", page: 7, tip: "重音在第一个音节，读成 NEIGH-bour。", aliases: ["neighbour", "neighbor"] },
    { word: "boy", ipa: "/bɔɪ/", meaning: "男孩", page: 8, tip: "从 /ɔ/ 自然滑向 /ɪ/，中间不要停。", aliases: ["boy"] },
    { word: "woman", ipa: "/ˈwʊmən/", meaning: "成年女子；妇女", page: 8, tip: "注意开头是 /wʊ/，不要读成 man。", aliases: ["woman"] },
    { word: "man", ipa: "/mæn/", meaning: "成年男子；男人", page: 8, tip: "嘴巴张开，清楚地发短音 /æ/。", aliases: ["man"] },
    { word: "Mr", speak: "Mister", ipa: "/ˈmɪstə(r)/", meaning: "先生", page: 8, tip: "Mr 要完整读作 Mister。", aliases: ["mister", "mr"] },
    { word: "classmate", ipa: "/ˈklɑːsmeɪt/", meaning: "同班同学", page: 9, tip: "class 和 mate 连起来，重音在 class。", aliases: ["classmate", "class mate"] },
    { word: "he", ipa: "/hiː/", meaning: "他", page: 9, tip: "结尾的 /iː/ 要稍微拉长。", aliases: ["he"] },
    { word: "also", ipa: "/ˈɔːlsəʊ/", meaning: "也", page: 9, tip: "重音在开头，读成 AL-so。", aliases: ["also"] },
    { word: "English", ipa: "/ˈɪŋɡlɪʃ/", meaning: "英语的；英语", page: 9, tip: "开头是 /ɪŋ/，结尾是短促的 /ɪʃ/。", aliases: ["english"] },
    { word: "she", ipa: "/ʃiː/", meaning: "她", page: 9, tip: "先发安静的 /ʃ/，再拉长 /iː/。", aliases: ["she"] },
    { word: "very", ipa: "/ˈveri/", meaning: "很；非常；十分", page: 9, tip: "上牙轻碰下唇并振动声带，发 /v/。", aliases: ["very"] },
    { word: "UK", speak: "U K", ipa: "/ˌjuː ˈkeɪ/", meaning: "英国", page: 4, tip: "两个字母分开读，重音在 K。", aliases: ["uk", "u k", "the uk", "united kingdom", "you kay"] },
    { word: "China", ipa: "/ˈtʃaɪnə/", meaning: "中国", page: 4, tip: "重音在第一个音节，读成 CHI-na。", aliases: ["china"] },
    { word: "Canada", ipa: "/ˈkænədə/", meaning: "加拿大", page: 5, tip: "重音在第一个音节，读成 CA-na-da。", aliases: ["canada"] },
    { word: "USA", speak: "U S A", ipa: "/ˌjuː es ˈeɪ/", meaning: "美国", page: 5, tip: "三个字母一个一个读，重音在最后的 A。", aliases: ["usa", "u s a", "the usa", "united states", "united states of america", "you essay"] }
  ];

  const storageKey = "unit-one-pronunciation-progress-v2";
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const state = {
    currentIndex: 0,
    recognition: null,
    recognitionTimer: null,
    isListening: false,
    voices: [],
    progress: loadProgress()
  };

  const elements = {
    wordList: document.querySelector("#wordList"),
    currentWord: document.querySelector("#currentWord"),
    phonetic: document.querySelector("#phonetic"),
    meaning: document.querySelector("#meaning"),
    pronunciationTip: document.querySelector("#pronunciationTip"),
    wordPosition: document.querySelector("#wordPosition"),
    pageTag: document.querySelector("#pageTag"),
    wordPlayButton: document.querySelector("#wordPlayButton"),
    normalSpeedButton: document.querySelector("#normalSpeedButton"),
    slowSpeedButton: document.querySelector("#slowSpeedButton"),
    recordButton: document.querySelector("#recordButton"),
    recordLabel: document.querySelector("#recordLabel"),
    statusLine: document.querySelector("#statusLine"),
    scorePanel: document.querySelector("#scorePanel"),
    scoreBadge: document.querySelector("#scoreBadge"),
    scoreValue: document.querySelector("#scoreValue"),
    scoreTitle: document.querySelector("#scoreTitle"),
    heardText: document.querySelector("#heardText"),
    scoreFeedback: document.querySelector("#scoreFeedback"),
    fallbackPanel: document.querySelector("#fallbackPanel"),
    previousButton: document.querySelector("#previousButton"),
    nextButton: document.querySelector("#nextButton"),
    masteredCount: document.querySelector("#masteredCount"),
    averageScore: document.querySelector("#averageScore"),
    attemptCount: document.querySelector("#attemptCount"),
    progressRing: document.querySelector("#progressRing"),
    resetButton: document.querySelector("#resetButton"),
    infoButton: document.querySelector("#infoButton"),
    infoDialog: document.querySelector("#infoDialog"),
    shareButton: document.querySelector("#shareButton"),
    toast: document.querySelector("#toast")
  };

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state.progress));
    } catch {
      showToast("当前浏览器无法保存成绩，本次练习仍可继续。");
    }
  }

  function refreshVoices() {
    if ("speechSynthesis" in window) state.voices = window.speechSynthesis.getVoices();
  }

  function chooseEnglishVoice() {
    const preferredNames = ["Daniel", "Serena", "Sonia", "Google UK English", "Microsoft Sonia"];
    for (const preferredName of preferredNames) {
      const preferredVoice = state.voices.find((voice) =>
        voice.name.toLowerCase().includes(preferredName.toLowerCase())
      );
      if (preferredVoice) return preferredVoice;
    }
    return (
      state.voices.find((voice) => voice.lang.toLowerCase().startsWith("en-gb")) ||
      state.voices.find((voice) => voice.lang.toLowerCase().startsWith("en")) ||
      null
    );
  }

  function speakCurrentWord(rate = 0.88) {
    if (!("speechSynthesis" in window)) {
      showToast("这个浏览器不能播放发音，请换用最新版浏览器。");
      return;
    }

    stopRecognition();
    const currentItem = words[state.currentIndex];
    const utterance = new SpeechSynthesisUtterance(currentItem.speak || currentItem.word);
    const selectedVoice = chooseEnglishVoice();

    window.speechSynthesis.cancel();
    utterance.lang = "en-GB";
    utterance.rate = rate;
    utterance.pitch = 1.02;
    if (selectedVoice) utterance.voice = selectedVoice;
    elements.statusLine.textContent =
      rate < 0.8 ? "慢慢听，注意每一个音。" : "认真听，然后跟着读一遍。";
    window.speechSynthesis.speak(utterance);
  }

  function createWordButton(item, index) {
    const button = document.createElement("button");
    const indexBadge = document.createElement("span");
    const label = document.createElement("span");
    const wordLabel = document.createElement("strong");
    const meaningLabel = document.createElement("small");
    const scoreLabel = document.createElement("span");
    const progressRecord = state.progress[item.word.toLowerCase()];
    const bestScore = Number(progressRecord?.best) || 0;

    button.type = "button";
    button.className = "word-item";
    if (index === state.currentIndex) button.classList.add("active");
    if (bestScore >= 80) button.classList.add("mastered");
    button.setAttribute("aria-label", item.word + "，" + item.meaning + "，点击播放发音");
    if (index === state.currentIndex) button.setAttribute("aria-current", "true");

    indexBadge.className = "word-index";
    indexBadge.textContent = bestScore >= 80 ? "✓" : String(index + 1).padStart(2, "0");
    label.className = "word-label";
    wordLabel.textContent = item.word;
    meaningLabel.textContent = item.meaning;
    label.append(wordLabel, meaningLabel);
    scoreLabel.className = bestScore ? "word-score" : "word-score unscored";
    scoreLabel.textContent = bestScore ? bestScore + "分" : "未读";
    button.append(indexBadge, label, scoreLabel);
    button.addEventListener("click", () => selectWord(index, true));
    return button;
  }

  function renderWordList() {
    const fragment = document.createDocumentFragment();
    words.forEach((item, index) => fragment.append(createWordButton(item, index)));
    elements.wordList.replaceChildren(fragment);
  }

  function renderCurrentWord() {
    const currentItem = words[state.currentIndex];
    elements.currentWord.textContent = currentItem.word;
    elements.phonetic.textContent = currentItem.ipa;
    elements.meaning.textContent = currentItem.meaning;
    elements.pronunciationTip.textContent = currentItem.tip;
    elements.wordPosition.textContent =
      "第 " + (state.currentIndex + 1) + " 个 / 共 " + words.length + " 个";
    elements.pageTag.textContent = "课本 P." + currentItem.page;
    elements.previousButton.disabled = state.currentIndex === 0;
    elements.nextButton.firstChild.textContent =
      state.currentIndex === words.length - 1 ? "回到第一个" : "下一个";
    elements.scorePanel.hidden = true;
    elements.statusLine.textContent = "先听两遍，再大声读出来。";
    renderWordList();
    renderStatistics();
  }

  function selectWord(index, shouldSpeak) {
    stopRecognition();
    state.currentIndex = Math.max(0, Math.min(words.length - 1, index));
    renderCurrentWord();
    if (shouldSpeak) window.setTimeout(() => speakCurrentWord(0.88), 80);
    if (window.innerWidth <= 760) {
      document.querySelector(".practice-card").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function normalizeText(value) {
    return String(value).toLowerCase().normalize("NFKD").replace(/[^a-z]/g, "");
  }

  function calculateEditDistance(firstValue, secondValue) {
    const rowCount = firstValue.length + 1;
    const columnCount = secondValue.length + 1;
    const matrix = Array.from({ length: rowCount }, () => new Array(columnCount).fill(0));
    for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) matrix[rowIndex][0] = rowIndex;
    for (let columnIndex = 0; columnIndex < columnCount; columnIndex += 1) {
      matrix[0][columnIndex] = columnIndex;
    }
    for (let rowIndex = 1; rowIndex < rowCount; rowIndex += 1) {
      for (let columnIndex = 1; columnIndex < columnCount; columnIndex += 1) {
        const replacementCost =
          firstValue[rowIndex - 1] === secondValue[columnIndex - 1] ? 0 : 1;
        matrix[rowIndex][columnIndex] = Math.min(
          matrix[rowIndex - 1][columnIndex] + 1,
          matrix[rowIndex][columnIndex - 1] + 1,
          matrix[rowIndex - 1][columnIndex - 1] + replacementCost
        );
      }
    }
    return matrix[firstValue.length][secondValue.length];
  }

  function calculateSimilarity(firstValue, secondValue) {
    const normalizedFirst = normalizeText(firstValue);
    const normalizedSecond = normalizeText(secondValue);
    const longestLength = Math.max(normalizedFirst.length, normalizedSecond.length);
    if (!longestLength) return 1;
    return 1 - calculateEditDistance(normalizedFirst, normalizedSecond) / longestLength;
  }

  function scoreAlternatives(alternatives, item) {
    let bestMatch = {
      transcript: alternatives[0]?.transcript || "",
      similarity: 0,
      confidence: 0,
      isExact: false
    };

    alternatives.forEach((alternative) => {
      item.aliases.forEach((alias) => {
        const similarity = calculateSimilarity(alternative.transcript, alias);
        const isExact = normalizeText(alternative.transcript) === normalizeText(alias);
        if (
          isExact ||
          similarity > bestMatch.similarity ||
          (similarity === bestMatch.similarity && alternative.confidence > bestMatch.confidence)
        ) {
          bestMatch = {
            transcript: alternative.transcript,
            similarity,
            confidence: Number(alternative.confidence) || 0,
            isExact
          };
        }
      });
    });

    let score;
    if (bestMatch.isExact) {
      score = bestMatch.confidence > 0 ? Math.round(91 + bestMatch.confidence * 9) : 95;
    } else {
      const confidenceBonus = (bestMatch.confidence || 0.3) * 9;
      score = Math.round(12 + bestMatch.similarity * 79 + confidenceBonus);
      if (bestMatch.similarity < 0.35) score = Math.min(score, 43);
    }
    return {
      score: Math.max(0, Math.min(100, score)),
      transcript: bestMatch.transcript || "没有听清"
    };
  }

  function getFeedback(score) {
    if (score >= 95) return { title: "发音小明星", message: "读得又清楚又自然，可以进入下一个单词了。", color: "#11724e" };
    if (score >= 85) return { title: "读得很棒", message: "已经非常接近满分，再读一次试试看。", color: "#11724e" };
    if (score >= 70) return { title: "进步很明显", message: "再听一次慢速发音，注意重音后重新读一遍。", color: "#1756c9" };
    if (score >= 50) return { title: "继续加油", message: "把单词拆开慢慢读，再连起来试一次。", color: "#96500a" };
    return { title: "没关系，再来一次", message: "先安静听两遍，然后靠近麦克风，大声、清楚地读。", color: "#a92f35" };
  }

  function showScore(score, transcript) {
    const currentItem = words[state.currentIndex];
    const progressKey = currentItem.word.toLowerCase();
    const previousRecord = state.progress[progressKey] || { best: 0, tries: 0 };
    const feedback = getFeedback(score);
    state.progress[progressKey] = {
      best: Math.max(Number(previousRecord.best) || 0, score),
      last: score,
      tries: (Number(previousRecord.tries) || 0) + 1
    };
    saveProgress();
    elements.scoreValue.textContent = score;
    elements.scoreBadge.style.setProperty("--score", score);
    elements.scoreBadge.style.setProperty("--score-color", feedback.color);
    elements.scoreTitle.textContent = feedback.title;
    elements.heardText.textContent = transcript;
    elements.scoreFeedback.textContent = feedback.message;
    elements.scorePanel.hidden = false;
    elements.statusLine.textContent = "本次跟读评分完成。";
    renderWordList();
    renderStatistics();
    if (score >= 90) celebrate();
  }

  function resetRecordButton() {
    state.isListening = false;
    elements.recordButton.classList.remove("listening");
    elements.recordLabel.textContent = "点一下，开始跟读";
  }

  function stopRecognition() {
    window.clearTimeout(state.recognitionTimer);
    state.recognitionTimer = null;
    if (state.recognition && state.isListening) {
      try {
        state.recognition.abort();
      } catch {
        resetRecordButton();
      }
    }
    resetRecordButton();
  }

  function startRecognition() {
    if (!SpeechRecognition) {
      elements.fallbackPanel.hidden = false;
      showToast("当前浏览器暂不支持自动评分。");
      return;
    }
    if (!window.isSecureContext) {
      showToast("麦克风评分需要 HTTPS 安全网址。");
      return;
    }
    if (state.isListening) {
      stopRecognition();
      return;
    }

    window.speechSynthesis?.cancel();
    let receivedResult = false;
    state.recognition = new SpeechRecognition();
    state.recognition.lang = "en-GB";
    state.recognition.continuous = false;
    state.recognition.interimResults = false;
    state.recognition.maxAlternatives = 5;

    state.recognition.onstart = () => {
      state.isListening = true;
      elements.recordButton.classList.add("listening");
      elements.recordLabel.textContent = "正在听，请读单词";
      elements.statusLine.textContent = "请大声读：" + words[state.currentIndex].word;
      elements.scorePanel.hidden = true;
      state.recognitionTimer = window.setTimeout(() => state.recognition?.stop(), 8000);
    };

    state.recognition.onresult = (event) => {
      receivedResult = true;
      const alternatives = [];
      for (let resultIndex = 0; resultIndex < event.results[0].length; resultIndex += 1) {
        alternatives.push({
          transcript: event.results[0][resultIndex].transcript,
          confidence: event.results[0][resultIndex].confidence
        });
      }
      const result = scoreAlternatives(alternatives, words[state.currentIndex]);
      showScore(result.score, result.transcript);
    };

    state.recognition.onerror = (event) => {
      receivedResult = true;
      const errorMessages = {
        "not-allowed": "麦克风权限没有打开，请在浏览器设置中允许麦克风。",
        "service-not-allowed": "浏览器不允许语音识别，请检查网站权限。",
        "audio-capture": "没有找到麦克风，请检查设备设置。",
        "no-speech": "没有听到声音，请靠近麦克风再试一次。",
        network: "语音识别需要网络，请检查网络后再试。",
        aborted: "本次跟读已经停止。"
      };
      elements.statusLine.textContent = errorMessages[event.error] || "暂时没有听清，请再试一次。";
    };

    state.recognition.onend = () => {
      window.clearTimeout(state.recognitionTimer);
      state.recognitionTimer = null;
      resetRecordButton();
      if (!receivedResult) elements.statusLine.textContent = "没有听清，请靠近麦克风再读一次。";
    };

    try {
      state.recognition.start();
    } catch {
      elements.statusLine.textContent = "麦克风正在忙，请等一下再试。";
    }
  }

  function renderStatistics() {
    const records = Object.values(state.progress);
    const masteredTotal = records.filter((record) => Number(record.best) >= 80).length;
    const scoredRecords = records.filter((record) => Number(record.best) > 0);
    const averageBest = scoredRecords.length
      ? Math.round(scoredRecords.reduce((total, record) => total + Number(record.best), 0) / scoredRecords.length)
      : 0;
    const totalAttempts = records.reduce((total, record) => total + (Number(record.tries) || 0), 0);
    elements.masteredCount.textContent = masteredTotal;
    elements.averageScore.textContent = averageBest;
    elements.attemptCount.textContent = totalAttempts + " 次";
    elements.progressRing.style.setProperty("--progress", (masteredTotal / words.length) * 100);
  }

  function celebrate() {
    const colors = ["#1756c9", "#ffc84a", "#11724e", "#df4a52"];
    for (let starIndex = 0; starIndex < 24; starIndex += 1) {
      const star = document.createElement("span");
      star.className = "celebration-star";
      star.style.left = Math.random() * 100 + "vw";
      star.style.background = colors[Math.floor(Math.random() * colors.length)];
      star.style.animationDelay = Math.random() * 0.35 + "s";
      document.body.append(star);
      window.setTimeout(() => star.remove(), 2300);
    }
  }

  let toastTimer = null;
  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add("show");
    toastTimer = window.setTimeout(() => elements.toast.classList.remove("show"), 3000);
  }

  async function sharePage() {
    const shareData = {
      title: "Unit 1 发音训练营",
      text: "一起来练习 Unit 1 英语单词发音。",
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("网址已经复制，可以发到手机上打开。");
    } catch {
      showToast("请复制浏览器地址栏中的网址。");
    }
  }

  elements.wordPlayButton.addEventListener("click", () => speakCurrentWord(0.88));
  elements.normalSpeedButton.addEventListener("click", () => speakCurrentWord(0.88));
  elements.slowSpeedButton.addEventListener("click", () => speakCurrentWord(0.66));
  elements.recordButton.addEventListener("click", startRecognition);
  elements.previousButton.addEventListener("click", () => selectWord(state.currentIndex - 1, false));
  elements.nextButton.addEventListener("click", () => {
    const nextIndex = state.currentIndex === words.length - 1 ? 0 : state.currentIndex + 1;
    selectWord(nextIndex, false);
  });
  elements.infoButton.addEventListener("click", () => elements.infoDialog.showModal());
  elements.shareButton.addEventListener("click", sharePage);
  elements.resetButton.addEventListener("click", () => {
    if (!window.confirm("确定要清空所有单词的成绩和跟读次数吗？")) return;
    state.progress = {};
    saveProgress();
    renderCurrentWord();
    showToast("成绩已清空，可以重新闯关。");
  });

  refreshVoices();
  if ("speechSynthesis" in window) {
    window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
  }
  if (!SpeechRecognition || !window.isSecureContext) {
    elements.fallbackPanel.hidden = false;
  }
  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js"));
  }
  renderCurrentWord();
})();
