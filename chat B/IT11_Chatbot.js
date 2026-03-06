let userName = "";
let favoriteCourse = "";
let messageCount = 0;

function setDateBadge() {
  const badge = document.getElementById('dateBadge');
  if (badge) {
    const now = new Date();
    badge.textContent = now.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' });
  }
}

const schedule = {
  monday: [{ subject: "Quantitative Method", time: "2:15 PM – 5:15 PM", lecturer: "Johnson Ahiadome" }],
  tuesday: [{ subject: "Computer Hardware", time: "2:15 PM – 5:15 PM", lecturer: "Mr. Edem Welfred" }],
  wednesday: [
    { subject: "Intro to Total Quality Management", time: "7:30 AM – 10:30 AM", lecturer: "Ebenezer Asiedu" },
    { subject: "Economics for Business", time: "11:00 AM – 2:00 PM", lecturer: "Mr. Farouk A. Hannan" }
  ],
  thursday: [],
  friday: [
    { subject: "Database Management System I", time: "11:00 AM – 2:00 PM", lecturer: "Richard Ahiable" },
    { subject: "Economics for Business", time: "2:15 PM – 5:15 PM", lecturer: "Barbara Mensah" }
  ]
};

const dayEmojis = { monday:"📘", tuesday:"📗", wednesday:"📙", thursday:"📔", friday:"📕" };

const jokes = [
  "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
  "Why was the computer cold? It left its Windows open. 🪟",
  "I'd tell you a joke about UDP… but you might not get it. 📡"
];

const motivations = [
  "Keep going! Every lecture you attend is a step toward your IT career. 🚀",
  "You're doing great. IT isn't easy but you're handling it! 💪",
  "Remember: the best error message is the one you understand. Learn from them! 🧠"
];

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function buildTimetableHTML(day) {
  const slots = schedule[day];
  if (!slots || slots.length === 0) {
    return `<div class="timetable-card"><div class="t-day">${dayEmojis[day]||'📅'} ${cap(day)}</div><div style="color:var(--muted);font-size:13px;">No classes scheduled.</div></div>`;
  }
  const slotsHTML = slots.map(s => `
    <div class="t-slot">
      <span class="t-subject">${s.subject}</span>
      <span class="t-time">⏰ ${s.time}</span>
      <span class="t-lecturer">👤 ${s.lecturer}</span>
    </div>`).join('');
  return `<div class="timetable-card"><div class="t-day">${dayEmojis[day]||'📅'} ${cap(day)}</div>${slotsHTML}</div>`;
}

function buildFullSchedule() {
  return ['monday','tuesday','wednesday','thursday','friday'].map(d => buildTimetableHTML(d)).join('');
}

function getResponse(input) {
  const l = input.toLowerCase().trim();

  if (l.includes("my name is")) {
    userName = input.substring(l.indexOf("my name is") + 11).trim().split(/\s+/)[0];
    return `Nice to meet you, <strong>${userName}</strong>! 🎉 I'll remember that. How can I help with your schedule?`;
  }

  if (l.includes("my favorite course is") || l.includes("favorite course is")) {
    const idx = l.includes("my favorite course is") ? l.indexOf("my favorite course is") + 22 : l.indexOf("favorite course is") + 19;
    favoriteCourse = input.substring(idx).trim() || "Unknown";
    return `<strong>${favoriteCourse}</strong> — excellent taste! 🌟 That's a powerful subject in IT.`;
  }

  if (l.includes("favorite course")) {
    return favoriteCourse ? `Your favorite course is <strong>${favoriteCourse}</strong>. Great pick! 🎯` : "You haven't told me your favorite course yet. Tell me! 😊";
  }

  if (l.match(/^(hi|hello|hey|yo|sup|good morning|good afternoon|good evening)/)) {
    const greets = [
      `Hey${userName ? " " + userName : ""}! Great to see you. How can I help with your IT 11 schedule?`,
      `Hello${userName ? " " + userName : ""}! Ready to tackle your week? Ask me about any day's classes.`,
      `Hi${userName ? " " + userName : ""}! Your timetable is all loaded up. What do you need?`
    ];
    return greets[Math.floor(Math.random() * greets.length)];
  }

  if (l.includes("what is my name") || l.includes("what's my name") || l.match(/\bmy name\b/)) {
    return userName ? `Your name is <strong>${userName}</strong>. I remember! 🧠` : "You haven't told me your name yet. What is it?";
  }

  if (l.includes("full schedule") || l.includes("whole schedule") || l.includes("all classes") || l.includes("entire timetable") || l.includes("all days")) {
    return `Here's your complete IT 11 schedule:<br>${buildFullSchedule()}`;
  }

  if (l.includes("monday")) return `Here's your Monday schedule:${buildTimetableHTML('monday')}`;
  if (l.includes("tuesday")) return `Here's your Tuesday schedule:${buildTimetableHTML('tuesday')}`;
  if (l.includes("wednesday")) return `Here's your Wednesday schedule:${buildTimetableHTML('wednesday')}`;
  if (l.includes("thursday")) return `Here's your Thursday schedule:${buildTimetableHTML('thursday')}`;
  if (l.includes("friday")) return `Here's your Friday schedule:${buildTimetableHTML('friday')}`;

  if (l.includes("today") || l.includes("today's class")) {
    const wdays = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
    const today = wdays[new Date().getDay()];
    if (today === 'sunday' || today === 'saturday') return "It's the weekend! No classes today. Relax and recharge. 😎";
    return `Today is <strong>${cap(today)}</strong>. Here's what's on:${buildTimetableHTML(today)}`;
  }

  if (l.includes("tomorrow")) {
    const wdays = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
    const tmr = wdays[(new Date().getDay() + 1) % 7];
    if (tmr === 'sunday' || tmr === 'saturday') return "Tomorrow is the weekend! Enjoy it. 🌅";
    return `Tomorrow is <strong>${cap(tmr)}</strong>. Here's what's scheduled:${buildTimetableHTML(tmr)}`;
  }

  if (l.includes("quantitative") || l.includes("quant")) return `📘 <strong>Quantitative Method</strong><br>Monday, 2:15 PM – 5:15 PM with <em>Johnson Ahiadome</em>.`;
  if (l.includes("hardware") || l.includes("computer hardware")) return `📗 <strong>Computer Hardware</strong><br>Tuesday, 2:15 PM – 5:15 PM with <em>Mr. Edem Welfred</em>.`;
  if (l.includes("quality") || l.includes("tqm")) return `📙 <strong>Intro to Total Quality Management</strong><br>Wednesday, 7:30 AM – 10:30 AM with <em>Ebenezer Asiedu</em>.`;
  if (l.includes("economics")) return `📙 <strong>Economics for Business</strong><br>Wednesday 11AM–2PM (<em>Mr. Farouk A. Hannan</em>) &amp; Friday 2:15–5:15PM (<em>Barbara Mensah</em>).`;
  if (l.includes("database") || l.includes("dbms")) return `📕 <strong>Database Management System I</strong><br>Friday, 11:00 AM – 2:00 PM with <em>Richard Ahiable</em>.`;

  if (l.match(/how are you|how do you feel|how's it going/)) return "Running at 100%, all systems go! ⚡ Thanks for asking. How's your semester going?";
  if (l.match(/thank(s| you)|thx|ty/)) return "Anytime! That's what I'm here for. 😊 Is there anything else you need?";
  if (l.match(/joke|funny|laugh/)) return jokes[Math.floor(Math.random() * jokes.length)];
  if (l.match(/motivat|inspire|encourage|sad|stress|tired/)) return motivations[Math.floor(Math.random() * motivations.length)];
  if (l.match(/^(bye|goodbye|see you|cya|later)$/)) return `Goodbye${userName ? ", " + userName : ""}! Study hard and stay curious. 🚀`;
  if (l.match(/who are you|what are you|your name/)) return "I'm the <strong>IT 11 Timetable Assistant</strong> — your personal schedule companion. I know your full class timetable! 🎓";

  if (l.match(/how many class|number of class|class count/)) {
    let total = 0;
    Object.values(schedule).forEach(d => total += d.length);
    return `You have <strong>${total} classes</strong> scheduled across the week. 📚`;
  }

  const defaults = [
    "Interesting! Could you rephrase that? Try asking about a specific day or subject. 📅",
    "Hmm, I'm not sure about that. Ask me about Monday, Wednesday, Friday — or your full timetable!",
    "I'm best at timetable queries! Try: <em>'What's on Friday?'</em> or <em>'Show full schedule'</em>."
  ];
  return defaults[Math.floor(Math.random() * defaults.length)];
}

function addMessage(role, html) {
  const chatbox = document.getElementById('chatbox');
  const row = document.createElement('div');
  row.className = `msg-row ${role}`;
  
  const icon = document.createElement('div');
  icon.className = 'msg-icon';
  if (role === 'bot') {
    icon.innerHTML = '<img src="upsa.icon/OIP.webp" alt="UPSA" style="width:24px;height:24px;object-fit:cover;border-radius:50%;">';
  } else {
    icon.textContent = '👤';
  }
  
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  
  const label = document.createElement('div');
  label.className = 'label';
  label.textContent = role === 'bot' ? 'IT 11 Assistant' : (userName || 'You');
  
  const content = document.createElement('div');
  content.innerHTML = html;
  
  bubble.appendChild(label);
  bubble.appendChild(content);
  row.appendChild(icon);
  row.appendChild(bubble);
  chatbox.appendChild(row);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function showTyping() {
  const chatbox = document.getElementById('chatbox');
  const row = document.createElement('div');
  row.className = 'msg-row bot';
  row.id = 'typing-indicator';
  row.innerHTML = '<div class="msg-icon"><img src="upsa.icon/OIP.webp" alt="UPSA" style="width:24px;height:24px;object-fit:cover;border-radius:50%;"></div><div class="bubble typing"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>';
  chatbox.appendChild(row);
  chatbox.scrollTop = chatbox.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

function sendMessage() {
  const input = document.getElementById('userInput');
  const text = input.value.trim();
  if (!text) return;
  
  addMessage('user', text);
  input.value = '';
  showTyping();
  
  setTimeout(() => {
    removeTyping();
    addMessage('bot', getResponse(text));
    messageCount++;
  }, 800);
}

function sendQuick(text) {
  document.getElementById('userInput').value = text;
  sendMessage();
}

function clearChat() {
  location.reload();
}

document.addEventListener('DOMContentLoaded', () => {
  setDateBadge();
  
  document.getElementById('userInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  });

  setTimeout(() => {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
  }, 1000);
});
