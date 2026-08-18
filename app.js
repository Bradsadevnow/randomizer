// Sound Effects Synthesizer using Web Audio API
class SoundEffects {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playDraw() {
    this.init();
    if (!this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playReset() {
    this.init();
    if (!this.ctx) return;
    
    const now = this.ctx.currentTime;
    const notes = [300, 450];
    
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gain.gain.setValueAtTime(0.1, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.08 + 0.2);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.2);
    });
  }

  playCompletion() {
    this.init();
    if (!this.ctx) return;
    
    const now = this.ctx.currentTime;
    const melody = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    melody.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq - 10, now + idx * 0.1);
      osc.frequency.exponentialRampToValueAtTime(freq, now + idx * 0.1 + 0.05);
      
      gain.gain.setValueAtTime(0.08, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.005, now + idx * 0.1 + 0.25);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.25);
    });
  }

  playSonicDrowning() {
    this.init();
    if (!this.ctx) return;
    
    const now = this.ctx.currentTime;
    
    // Iconic Sonic the Hedgehog drowning 8-bit chiptune sequence (accelerating tempo)
    const sequence = [
      // Phrase 1 - Low warning
      { f: 174.61, t: 0.00, d: 0.12 },
      { f: 207.65, t: 0.12, d: 0.12 },
      { f: 233.08, t: 0.24, d: 0.12 },
      { f: 261.63, t: 0.36, d: 0.12 },

      { f: 174.61, t: 0.50, d: 0.12 },
      { f: 207.65, t: 0.62, d: 0.12 },
      { f: 233.08, t: 0.74, d: 0.12 },
      { f: 261.63, t: 0.86, d: 0.12 },

      // Phrase 2 - Mid panic (faster)
      { f: 349.23, t: 1.02, d: 0.09 },
      { f: 415.30, t: 1.11, d: 0.09 },
      { f: 466.16, t: 1.20, d: 0.09 },
      { f: 523.25, t: 1.29, d: 0.09 },

      { f: 349.23, t: 1.40, d: 0.09 },
      { f: 415.30, t: 1.49, d: 0.09 },
      { f: 466.16, t: 1.58, d: 0.09 },
      { f: 523.25, t: 1.67, d: 0.09 },

      // Phrase 3 - High frenzy (super fast)
      { f: 698.46, t: 1.80, d: 0.06 },
      { f: 830.61, t: 1.86, d: 0.06 },
      { f: 932.33, t: 1.92, d: 0.06 },
      { f: 1046.5, t: 1.98, d: 0.06 },

      { f: 698.46, t: 2.05, d: 0.06 },
      { f: 830.61, t: 2.11, d: 0.06 },
      { f: 932.33, t: 2.17, d: 0.06 },
      { f: 1046.5, t: 2.23, d: 0.06 },

      // Phrase 4 - Climax frenzy
      { f: 1396.9, t: 2.31, d: 0.05 },
      { f: 1661.2, t: 2.36, d: 0.05 },
      { f: 1864.6, t: 2.41, d: 0.05 },
      { f: 2093.0, t: 2.46, d: 0.05 }
    ];

    // Synthesize 8-bit retro square waves
    sequence.forEach(n => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      
      gain.gain.setValueAtTime(0.09, now + n.t);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d);
    });

    // Final Drowning Gasp / Pitch Drop ("GULP!")
    const dropOsc = this.ctx.createOscillator();
    const dropGain = this.ctx.createGain();
    
    dropOsc.type = 'sawtooth';
    dropOsc.frequency.setValueAtTime(750, now + 2.55);
    dropOsc.frequency.exponentialRampToValueAtTime(60, now + 3.05);
    
    dropGain.gain.setValueAtTime(0.18, now + 2.55);
    dropGain.gain.exponentialRampToValueAtTime(0.001, now + 3.05);
    
    dropOsc.connect(dropGain);
    dropGain.connect(this.ctx.destination);
    
    dropOsc.start(now + 2.55);
    dropOsc.stop(now + 3.05);
  }

  playTimerEnd() {
    this.playSonicDrowning();
  }
}

const sounds = new SoundEffects();

// Default Question Presets
const PRESETS = {
  podcast: [
    "Is there still a third in there?",
    "Neither of you are getting monetized right now?",
    "Wait, does it count when you say questions?",
    "Hold on, to what, me?",
    "How would I get in your mouth?",
    "If I started a sentence with the word whorehouse... could you please give me an example of a sentence starting with the word whorehouse that would sound like a question that in fact is not a question, please go ahead?",
    "How much do I have to raise my voice? Is there an octave change? What's the register here? What's the sense on it?",
    "What about us, are you still not the producer?",
    "You're saying an improv podcast, you would say maybe there would be different characters that would be doing different things?",
    "What are the timeout ground rules? Is the chat in timeout too?",
    "Did I say a question in the question?",
    "Can we make another question timeout?",
    "How do you make a poll in the chat?",
    "What did I sing at karaoke?",
    "Who wants to sing with me this song?",
    "Where's karaoke?",
    "Are we still playing Dead Cells?",
    "Was there games on it too, bro? Did you get a good market value?",
    "Can we see some of this here?",
    "What the fuck are you even talking about, bro?",
    "Was that too over the top?",
    "Do we all have to type the food ideas in the stream because she said she was going to watch the replay of us?",
    "How in the fuck am I going to know as a 9-year-old child that I need to take this canary over to this pond? And where the fuck did this frog...",
    "Was that King's Quest V you're referencing?",
    "Are you going to answer any of your questions, Jay? Are you going to tell them to me, or am I going to read them myself?",
    "Can I take a screenshot?",
    "Do we have a headset close by?",
    "Want to talk about the tilts real quick?",
    "You want to play? What if I just don't go through the tutorial and just be bad at the game for a couple days?",
    "Have you heard the term salt before?",
    "Who bought TNT from Turner if AOL merged?",
    "Hey Mike Tyson, can you punch me in the face? Can you hold your fist out like this and I'll shoot right into it? Why did you think this was a good idea?",
    "Why do half of your chats involve taking your clothes off?",
    "Was that still with Edge in the Judgment Day?",
    "Hey Jay, why didn't that angle work, bro?",
    "You a Vince Russo fan, Bradley?",
    "Do you all know who Scott Norton is? Do you know what Scott Norton is?",
    "Who are they friends with in the storyline?",
    "Can you please tell me the significance of the Heavyweight Belt versus the Intercontinental Belt, and why the Intercontinental Champion is looked at as a pussy little pansy bitch? And further, could you please explore why the same person can hold both belts simultaneously sometimes—wouldn't there be some kind of weight class separation between the two?",
    "Where would you rank the leg drop in terms of both delivery of pain and explosiveness, and do you feel that there are any moves in professional wrestling more pathetic than the Hulk Hogan leg drop?",
    "If you've got compressed vertebrae, does that mean that you did it really well or you did it really fuck?",
    "Why in the blue fuck can I give you an elbow to the forehead, but I can't give you a knee to the nose?",
    "Why isn't a crappy poop barred, but a whoopy crap is barred?",
    "So you're telling me that I can fucking smash pose and bring in my face, but I can't close-hand slobber-knocker someone in the face?",
    "Why would Chris Jericho pick a fight with Brock Lesnar?",
    "What was the David Arquette wrestling movie?",
    "Guess what happened to the Road Dog Jesse James? What would have made that angle better?",
    "How far into Ric Flair's career do you feel that he should have quit? And do you feel that he should have kept going as long as he did, or maybe he should have quit a third, fourth, or fifth time?",
    "If you had to give a total Mount Rushmore, can you give me an 80s, 90s, 2000s, and 2010s figure?",
    "Can you please write with no other explanation other than the names your top five wrestling mouthpieces in no numerical order?",
    "Can you please list the top five wrestlers that can cut a promo—not counting one-off promos, but consistent amazing promos?",
    "Do you not know my lord and savior Maxwell Jacob Friedman?",
    "Does NWO Sting get bumped up? How does NWO Sting feel about that?"
],
  icebreakers: [
    "If you could only eat one meal for the rest of your life, what would it be?",
    "What's the most unusual place you've ever visited?",
    "What was your very first job, and what did you learn from it?",
    "If you could have dinner with any historical figure, who would it be?",
    "What is your absolute favorite movie of all time and why?",
    "If you could instantly speak any language fluently, which one would you choose?",
    "What is the best piece of advice you've ever received?",
    "If you won the lottery tomorrow, what is the first thing you would buy?",
    "What's a hobby you've always wanted to try but never did?",
    "What is your go-to karaoke song?"
  ],
  deep: [
    "What does success mean to you personally?",
    "What is a belief you held for a long time that you recently changed your mind about?",
    "What are you most grateful for in your life right now?",
    "What is a fear you've overcome, and how did you do it?",
    "If you could change one thing about the way you were raised, what would it be?",
    "What do you think is the most important quality for a lasting friendship?",
    "What is a dream you've put on hold, and what's stopping you from pursuing it?",
    "What was the most challenging period of your life, and how did it shape you?",
    "What is something you wish more people understood about you?",
    "If you had one year left to live, what would you change about how you live today?"
  ],
  funny: [
    "Would you rather have your skin turn bright blue when wet, or sneeze confetti when angry?",
    "Would you rather always have to speak in rhymes or always have to sing instead of speaking?",
    "What is the most ridiculous fashion trend you've ever participated in?",
    "Would you rather have a permanently itchy spot that moves, or always feel like you have a pebble in your shoe?",
    "If you were a superhero whose power was based on your biggest flaw, what would your name and power be?",
    "Would you rather fight one horse-sized duck or a hundred duck-sized horses?",
    "What is the weirdest food combination that you secretly enjoy?",
    "Would you rather always be 10 minutes late or 20 minutes early?",
    "If you were a ghost, who or what would you haunt just for fun?",
    "Would you rather have to announce every time you go to the bathroom, or never be allowed to wash your favorite shirt?"
  ],
  stream: [
    "What's the most absurd reason chat has ever called for a timeout?",
    "If chat voted 100% on a terrible choice in a game, would you obey or betray them?",
    "What is your absolute worst livestream technical nightmare that actually happened?",
    "What topic could instantly ignite a 500-message debate in your chat?",
    "If you had to let chat rename your channel for a month, what name would win?",
    "What's the most unhinged hot take you've ever delivered live on mic?",
    "Which emote best describes your current life situation?",
    "If your stream crashed right now, what would your opening excuse be when you reconnected?",
    "What's the longest stream you've ever done, and at what hour did you lose your sanity?",
    "If your stream had a final boss battle, who or what would it be?"
  ],
  gaming: [
    "What is the single most frustrating video game level or boss you've ever beaten?",
    "If you could live inside any video game world for a week without dying, which one?",
    "What game from your childhood holds up 100% today?",
    "What's a hugely popular video game that you secretly think is overrated?",
    "What gaming accomplishment are you unnaturally proud of?",
    "If you had to speedrun one retro game live on stream, which game would you pick?",
    "What is your all-time favorite video game soundtrack?",
    "What video game character would be the worst roommate imaginable?",
    "Have you ever broken a controller, keyboard, or headset in gaming rage?",
    "If you could instantly remaster one retro game with modern visuals, what would it be?"
  ]
};

// Application State
let state = {
  questions: [...PRESETS.podcast],
  remaining: [...PRESETS.podcast],
  asked: [],
  currentQuestion: null
};

// Elements
const questionCard = document.getElementById('question-card');
const questionText = document.getElementById('question-text');
const cardIndexBadge = document.getElementById('card-index-badge');
const drawBtn = document.getElementById('draw-btn');
const resetBtn = document.getElementById('reset-btn');
const progressText = document.getElementById('progress-text');
const progressBarFill = document.getElementById('progress-bar-fill');
const historyList = document.getElementById('history-list');
const historyCountBadge = document.getElementById('history-count');
const themeToggle = document.getElementById('theme-toggle');

// Modal Elements
const manageBtn = document.getElementById('manage-questions-btn');
const modal = document.getElementById('settings-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-settings-btn');
const saveModalBtn = document.getElementById('save-settings-btn');
const clearAllBtn = document.getElementById('clear-all-btn');
const questionsInput = document.getElementById('questions-input');
const questionsCountLabel = document.getElementById('questions-count-label');
const shareLinkInput = document.getElementById('share-link-input');
const copyShareLinkBtn = document.getElementById('copy-share-link-btn');
const presetButtons = document.querySelectorAll('.preset-btn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// Base64 Safe Encoding Helper for Unicode
function safeBtoa(str) {
  try {
    return btoa(encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function(match, p1) {
      return String.fromCharCode(parseInt(p1, 16));
    }));
  } catch (e) {
    console.error("Base64 encoding failed", e);
    return "";
  }
}

function safeAtob(str) {
  try {
    return decodeURIComponent(Array.prototype.map.call(atob(str), function(c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
  } catch (e) {
    console.error("Base64 decoding failed", e);
    return "";
  }
}

// Generate shareable URL
function updateShareLink() {
  const text = questionsInput.value.trim();
  if (!text) {
    shareLinkInput.value = "";
    return;
  }
  const encoded = safeBtoa(text);
  const shareUrl = `${window.location.origin}${window.location.pathname}?q=${encoded}`;
  shareLinkInput.value = shareUrl;
}

// Initialize Application state from URL or LocalStorage
function initData() {
  const urlParams = new URLSearchParams(window.location.search);
  const sharedData = urlParams.get('q');
  
  if (sharedData) {
    const decodedText = safeAtob(sharedData);
    if (decodedText) {
      const qs = decodedText.split('\n').map(q => q.trim()).filter(q => q.length > 0);
      if (qs.length > 0) {
        state.questions = qs;
        state.remaining = [...qs];
        state.asked = [];
        state.currentQuestion = null;
        saveToLocalStorage();
        
        // Remove param from URL without refreshing to keep it clean
        const newUrl = window.location.pathname;
        window.history.replaceState({}, document.title, newUrl);
        showToast("Shared questions loaded successfully!");
        return;
      }
    }
  }

  // Fallback to localStorage
  const savedState = localStorage.getItem('echo_randomizer_state');
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      if (parsed.questions && parsed.questions.length > 0) {
        state = parsed;
        if (!Array.isArray(state.remaining) || (state.remaining.length === 0 && state.asked.length === 0)) {
          state.remaining = [...state.questions];
        }
        if (!Array.isArray(state.asked)) state.asked = [];
        return;
      }
    } catch (e) {
      console.error("Failed to parse saved state", e);
    }
  }

  // Fallback to default preset
  state.questions = [...PRESETS.podcast];
  state.remaining = [...PRESETS.podcast];
  state.asked = [];
  state.currentQuestion = null;
  saveToLocalStorage();
}

function saveToLocalStorage() {
  localStorage.setItem('echo_randomizer_state', JSON.stringify(state));
}

// Render UI Elements
function updateUI() {
  // Update progress
  const total = state.questions.length;
  const remCount = state.remaining.length;
  const askedCount = state.asked.length;
  
  progressText.textContent = `${remCount} / ${total} remaining`;
  
  const percentage = total > 0 ? (askedCount / total) * 100 : 0;
  progressBarFill.style.width = `${percentage}%`;

  // Draw Button Text / State
  if (total === 0) {
    drawBtn.innerHTML = `<span class="btn-text">Add Questions</span><div class="btn-glow"></div>`;
    drawBtn.classList.remove('finished');
  } else if (remCount === 0) {
    drawBtn.innerHTML = `<span class="btn-text">Session Finished 🎉</span><div class="btn-glow"></div>`;
    drawBtn.classList.add('finished');
  } else {
    drawBtn.innerHTML = `<span class="btn-text">Draw Question</span><div class="btn-glow"></div>`;
    drawBtn.classList.remove('finished');
  }

  // Reset scroll position on question display change
  const questionScrollContainer = document.querySelector('.question-scroll-container');
  if (questionScrollContainer) {
    questionScrollContainer.scrollTop = 0;
  }

  // Update current display card
  if (state.currentQuestion) {
    questionText.textContent = state.currentQuestion;
    const currentIdx = state.asked.indexOf(state.currentQuestion) + 1;
    cardIndexBadge.textContent = `Question ${currentIdx} of ${total}`;
    questionCard.classList.remove('empty-state');
  } else {
    if (total === 0) {
      questionText.innerHTML = `No questions loaded in deck.<br><button id="card-load-default-btn" class="action-btn primary small" style="margin-top:1.2rem; cursor:pointer;">Load Default Questions 🎲</button>`;
      cardIndexBadge.textContent = "Empty list";
      questionCard.classList.add('empty-state');
    } else if (remCount === 0) {
      questionText.textContent = "All questions drawn! Click Reset to shuffle and start again.";
      cardIndexBadge.textContent = "Finished";
    } else {
      questionText.textContent = "Press \"Draw Question\" to start your session!";
      cardIndexBadge.textContent = `0 of ${total}`;
    }
  }

  // Render History
  historyCountBadge.textContent = askedCount;
  if (state.asked.length === 0) {
    historyList.innerHTML = `<li class="empty-history">No questions asked yet in this session.</li>`;
  } else {
    historyList.innerHTML = '';
    // Show history in reverse order (most recent first)
    [...state.asked].reverse().forEach((q, idx) => {
      const actualNumber = askedCount - idx;
      const li = document.createElement('li');
      li.className = 'history-item';
      li.innerHTML = `
        <span class="history-item-number">#${actualNumber}</span>
        <span class="history-item-text"></span>
      `;
      // Use textContent to prevent XSS from custom questions
      li.querySelector('.history-item-text').textContent = q;
      historyList.appendChild(li);
    });
  }
}

// Question Timer Logic (Equal probability for 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6 minutes)
const TIMER_DURATIONS = [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6];
let timerInterval = null;
let timerSecondsRemaining = 0;
let timerInitialMinutes = 0;
let isTimerPaused = false;

function startQuestionTimer() {
  stopQuestionTimer(false);
  
  // Pick duration with equal probability
  timerInitialMinutes = TIMER_DURATIONS[Math.floor(Math.random() * TIMER_DURATIONS.length)];
  timerSecondsRemaining = Math.round(timerInitialMinutes * 60);
  isTimerPaused = false;
  
  updateTimerUI();
  
  timerInterval = setInterval(() => {
    if (!isTimerPaused) {
      timerSecondsRemaining--;
      updateTimerUI();
      
      if (timerSecondsRemaining <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        sounds.playTimerEnd();
        showToast(`⏰ Time's up! (${timerInitialMinutes} min limit reached)`);
        document.dispatchEvent(new CustomEvent('echo:timerend'));
      }
    }
  }, 1000);
}

function stopQuestionTimer(resetState = true) {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (resetState) {
    timerSecondsRemaining = 0;
    timerInitialMinutes = 0;
    isTimerPaused = false;
    updateTimerUI();
  }
}

function toggleTimerPause() {
  if (!timerInterval && timerSecondsRemaining <= 0) return;
  isTimerPaused = !isTimerPaused;
  updateTimerUI();
  document.dispatchEvent(new CustomEvent('echo:timerpause', { detail: { paused: isTimerPaused } }));
}

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateTimerUI() {
  const timerWidget = document.getElementById('timer-widget');
  const timerDisplay = document.getElementById('timer-display');
  
  if (!timerWidget || !timerDisplay) return;
  
  if (timerSecondsRemaining > 0) {
    timerDisplay.textContent = formatTime(timerSecondsRemaining);
    timerWidget.className = "timer-widget active";
    if (timerSecondsRemaining <= 30) {
      timerWidget.classList.add('warning');
    }
  } else if (timerInitialMinutes > 0 && timerSecondsRemaining === 0) {
    timerDisplay.textContent = "00:00";
    timerWidget.className = "timer-widget time-up";
  } else {
    timerDisplay.textContent = "--:--";
    timerWidget.className = "timer-widget idle";
  }
  
  if (isTimerPaused) {
    timerWidget.classList.add('paused');
  }
}

// Action: Draw Question
function drawQuestion() {
  if (state.questions.length === 0) {
    state.questions = [...PRESETS.podcast];
    state.remaining = [...PRESETS.podcast];
    state.asked = [];
    state.currentQuestion = null;
    saveToLocalStorage();
  }

  if (state.remaining.length === 0) {
    // If finished, reset
    resetSession();
    return;
  }

  sounds.playDraw();
  
  // Start flip animation
  questionCard.classList.add('flipping');
  
  setTimeout(() => {
    // Pick random index
    const randIdx = Math.floor(Math.random() * state.remaining.length);
    const chosen = state.remaining.splice(randIdx, 1)[0];
    
    state.asked.push(chosen);
    state.currentQuestion = chosen;
    
    // Save state
    saveToLocalStorage();
    
    // Update the layout mid-flip
    updateUI();
    
    // Reset and start randomized timer for new question
    startQuestionTimer();

    // Notify the chaos layer (rarity, complications, achievements, telemetry)
    document.dispatchEvent(new CustomEvent('echo:draw', {
      detail: {
        question: chosen,
        drawn: state.asked.length,
        total: state.questions.length,
        remaining: state.remaining.length
      }
    }));

    // If session just completed, trigger celebration sound and confetti
    if (state.remaining.length === 0) {
      setTimeout(() => {
        sounds.playCompletion();
        triggerConfetti();
      }, 300);
    }
  }, 300);

  setTimeout(() => {
    questionCard.classList.remove('flipping');
  }, 600);
}

// Action: Reset Session
function resetSession() {
  if (state.questions.length === 0) return;
  sounds.playReset();

  const askedBefore = state.asked.length;
  document.dispatchEvent(new CustomEvent('echo:reset', { detail: { askedBefore } }));

  state.remaining = [...state.questions];
  state.asked = [];
  state.currentQuestion = null;
  
  saveToLocalStorage();
  updateUI();
  stopQuestionTimer(true);
  showToast("Session reset! All questions returned to the deck.");
}

// Show Toast Alert
function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// Theme handling
function initTheme() {
  const savedTheme = localStorage.getItem('echo_theme') || 'dark';
  document.body.className = `${savedTheme}-theme`;
}

themeToggle.addEventListener('click', () => {
  if (document.body.classList.contains('dark-theme')) {
    document.body.className = 'light-theme';
    localStorage.setItem('echo_theme', 'light');
  } else {
    document.body.className = 'dark-theme';
    localStorage.setItem('echo_theme', 'dark');
  }
  document.dispatchEvent(new CustomEvent('echo:theme'));
});

// Modal Actions
manageBtn.addEventListener('click', () => {
  questionsInput.value = state.questions.join('\n');
  questionsCountLabel.textContent = state.questions.length;
  updateShareLink();
  modal.classList.add('open');
  document.dispatchEvent(new CustomEvent('echo:configure'));
});

function closeModal() {
  modal.classList.remove('open');
}

closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

questionsInput.addEventListener('input', () => {
  const text = questionsInput.value.trim();
  const count = text ? text.split('\n').filter(q => q.trim().length > 0).length : 0;
  questionsCountLabel.textContent = count;
  updateShareLink();
});

saveModalBtn.addEventListener('click', () => {
  const text = questionsInput.value.trim();
  const qs = text.split('\n').map(q => q.trim()).filter(q => q.length > 0);
  
  state.questions = qs;
  state.remaining = [...qs];
  state.asked = [];
  state.currentQuestion = null;
  
  saveToLocalStorage();
  updateUI();
  closeModal();
  sounds.playReset();
  showToast("Configuration saved!");
});

clearAllBtn.addEventListener('click', () => {
  if (confirm("Are you sure you want to clear all questions?")) {
    questionsInput.value = '';
    questionsCountLabel.textContent = 0;
    updateShareLink();
  }
});

// Load Presets
presetButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const type = e.target.getAttribute('data-preset');
    const preset = PRESETS[type];
    if (preset) {
      questionsInput.value = preset.join('\n');
      questionsCountLabel.textContent = preset.length;
      updateShareLink();
      sounds.playDraw();
    }
  });
});

// Copy Share Link
copyShareLinkBtn.addEventListener('click', () => {
  if (!shareLinkInput.value) return;
  navigator.clipboard.writeText(shareLinkInput.value)
    .then(() => {
      showToast("Shareable link copied to clipboard!");
    })
    .catch(err => {
      console.error("Could not copy link", err);
      showToast("Failed to copy link. Please manually select and copy.");
    });
});

// Card History Inspection Modal
const cardInspectModal = document.getElementById('card-inspect-modal');
const closeInspectModalBtn = document.getElementById('close-inspect-modal-btn');
const restoreInspectCardBtn = document.getElementById('restore-inspect-card-btn');
let inspectedQuestion = null;

function openInspectModal(question, number) {
  inspectedQuestion = question;
  document.getElementById('inspect-number').textContent = `Question #${number}`;
  document.getElementById('inspect-question-text').textContent = question;
  if (cardInspectModal) cardInspectModal.classList.add('open');
}

function closeInspectModal() {
  if (cardInspectModal) cardInspectModal.classList.remove('open');
}

if (closeInspectModalBtn) closeInspectModalBtn.addEventListener('click', closeInspectModal);
if (restoreInspectCardBtn) {
  restoreInspectCardBtn.addEventListener('click', () => {
    if (inspectedQuestion) {
      state.currentQuestion = inspectedQuestion;
      updateUI();
      closeInspectModal();
      showToast(`Restored Question #${state.asked.indexOf(inspectedQuestion) + 1} to screen!`);
    }
  });
}

// Audio Settings & Routing Modal Logic
const audioModal = document.getElementById('audio-modal');
const audioSettingsBtn = document.getElementById('audio-settings-btn');
const closeAudioModalBtn = document.getElementById('close-audio-modal-btn');
const saveAudioBtn = document.getElementById('save-audio-btn');
const audioOutputSelect = document.getElementById('audio-output-select');
const masterVolumeInput = document.getElementById('master-volume');
const volumeLabel = document.getElementById('volume-label');
const testSoundBtn = document.getElementById('test-sound-btn');
const spacebarProtectionToggle = document.getElementById('spacebar-protection-toggle');

async function populateAudioDevices() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    const audioOutputs = devices.filter(d => d.kind === 'audiooutput');
    
    if (audioOutputSelect) {
      audioOutputSelect.innerHTML = `<option value="default">Default System Audio Output</option>`;
      audioOutputs.forEach(device => {
        const option = document.createElement('option');
        option.value = device.deviceId;
        option.textContent = device.label || `Audio Output ${audioOutputSelect.options.length}`;
        audioOutputSelect.appendChild(option);
      });
    }
  } catch (e) {
    console.warn("Could not enumerate audio devices:", e);
  }
}

if (audioSettingsBtn) {
  audioSettingsBtn.addEventListener('click', () => {
    populateAudioDevices();
    if (audioModal) audioModal.classList.add('open');
  });
}

if (closeAudioModalBtn) {
  closeAudioModalBtn.addEventListener('click', () => {
    if (audioModal) audioModal.classList.remove('open');
  });
}

if (saveAudioBtn) {
  saveAudioBtn.addEventListener('click', () => {
    if (audioModal) audioModal.classList.remove('open');
    showToast("Audio & Routing settings applied!");
  });
}

if (masterVolumeInput) {
  masterVolumeInput.addEventListener('input', (e) => {
    const val = e.target.value;
    if (volumeLabel) volumeLabel.textContent = `${val}%`;
    sounds.setVolume(val);
    document.dispatchEvent(new CustomEvent('echo:volume', { detail: { volume: val } }));
  });
}

if (audioOutputSelect) {
  audioOutputSelect.addEventListener('change', (e) => {
    const sinkId = e.target.value;
    sounds.setAudioSink(sinkId);
    document.dispatchEvent(new CustomEvent('echo:audiosink', { detail: { sinkId } }));
  });
}

if (testSoundBtn) {
  testSoundBtn.addEventListener('click', () => {
    sounds.playTestChime();
  });
}

// Custom Achievements Creator in Settings Modal
const customAchName = document.getElementById('custom-ach-name');
const customAchIcon = document.getElementById('custom-ach-icon');
const customAchDesc = document.getElementById('custom-ach-desc');
const addCustomAchBtn = document.getElementById('add-custom-ach-btn');

if (addCustomAchBtn) {
  addCustomAchBtn.addEventListener('click', () => {
    const name = customAchName.value.trim();
    const icon = customAchIcon.value.trim() || '⭐';
    const desc = customAchDesc.value.trim();

    if (!name || !desc) {
      showToast("Please enter an achievement name and description!");
      return;
    }

    document.dispatchEvent(new CustomEvent('echo:add_custom_achievement', {
      detail: { name, icon, desc }
    }));

    customAchName.value = '';
    customAchDesc.value = '';
    showToast(`Custom Achievement "${name}" added!`);
  });
}

// Global delegated click for card preset load button
document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'card-load-default-btn') {
    state.questions = [...PRESETS.podcast];
    state.remaining = [...PRESETS.podcast];
    state.asked = [];
    state.currentQuestion = null;
    saveToLocalStorage();
    drawQuestion();
  }
});

// Spacebar Key listener for quick draw (with input focus protection)
let lastSpacePressTime = 0;
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.key === ' ') {
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.tagName === 'SELECT')) {
      return; // Do not draw if typing in a text field
    }
    
    // Spacebar hold protection
    if (spacebarProtectionToggle && spacebarProtectionToggle.checked) {
      const now = Date.now();
      if (now - lastSpacePressTime < 300) return; // Prevent double-trigger from spam holding
      lastSpacePressTime = now;
    }

    e.preventDefault();
    drawQuestion();
  }
});

// Event Listeners for controls
drawBtn.addEventListener('click', drawQuestion);
resetBtn.addEventListener('click', resetSession);

const timerToggleBtn = document.getElementById('timer-toggle-btn');
if (timerToggleBtn) {
  timerToggleBtn.addEventListener('click', toggleTimerPause);
}

// Dynamic Particles Background
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 0.3 - 0.15;
    this.speedY = Math.random() * 0.3 - 0.15;
    this.opacity = Math.random() * 0.5 + 0.1;
  }
  
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    
    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }
  
  draw() {
    const isDark = document.body.classList.contains('dark-theme');
    ctx.fillStyle = isDark ? `rgba(168, 85, 247, ${this.opacity})` : `rgba(124, 58, 237, ${this.opacity * 0.6})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const count = Math.min(Math.floor(window.innerWidth / 15), 80);
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

// Canvas Confetti Effect
let confettiParticles = [];
let confettiActive = false;

class Confetti {
  constructor(canvasWidth, canvasHeight) {
    this.x = Math.random() * canvasWidth;
    this.y = -10 - Math.random() * 20;
    this.size = Math.random() * 8 + 5;
    this.speedX = Math.random() * 4 - 2;
    this.speedY = Math.random() * 4 + 4;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 4 - 2;
    
    // Vibrant colors
    const colors = [
      '#a855f7', '#ec4899', '#6366f1', '#3b82f6', 
      '#10b981', '#f59e0b', '#ef4444'
    ];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }
  
  update(canvasWidth, canvasHeight, recycle) {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;

    // Only loop back to the top while the burst is still running, so that
    // once it stops the particles can actually fall off and be cleaned up.
    if (recycle && this.y > canvasHeight) {
      this.y = -10;
      this.x = Math.random() * canvasWidth;
    }
  }
  
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
  }
}

function triggerConfetti() {
  confettiParticles = [];
  const count = 100;
  for (let i = 0; i < count; i++) {
    confettiParticles.push(new Confetti(canvas.width, canvas.height));
  }
  confettiActive = true;
  
  // Run confetti animation for 4 seconds then fade out
  setTimeout(() => {
    confettiActive = false;
  }, 4000);
}

// Inject confetti into the regular draw loop
function originalAnimateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Draw background floating stars
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  
  // Draw confetti if active
  if (confettiParticles.length > 0) {
    // Iterate backwards so removing a particle doesn't skip the next one.
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.update(canvas.width, canvas.height, confettiActive);
      p.draw();

      // Once the burst is over, retire each particle as it leaves the screen
      if (!confettiActive && p.y > canvas.height + 20) {
        confettiParticles.splice(i, 1);
      }
    }
  }
  
  requestAnimationFrame(originalAnimateParticles);
}

// Initialize Page
resizeCanvas();
initParticles();
initTheme();
initData();
updateUI();
requestAnimationFrame(originalAnimateParticles);
