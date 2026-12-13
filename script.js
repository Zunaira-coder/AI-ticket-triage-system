function analyzeTicket() {
  const text = document.getElementById('ticketInput').value.toLowerCase().trim();
  if (!text) { alert('Please paste a ticket first!'); return; }

  let urgency = 'Low', urgencyClass = 'green', urgencyEmoji = '🟢';
  let sentiment = 'Neutral', sentimentClass = 'gray', sentimentEmoji = '😐';
  let category = 'General Request', catClass = 'blue';

  // URGENCY LOGIC
  if (text.includes('urgent') || text.includes('immediately') || text.includes('critical') || text.includes('failed twice') || text.includes('angry') || text.includes('asap')) {
    urgency = 'Critical'; urgencyClass = 'red'; urgencyEmoji = '🔴';
  } else if (text.includes('not working') || text.includes('error') || text.includes('payment') || text.includes('refund') || text.includes('cannot')) {
    urgency = 'High'; urgencyClass = 'orange'; urgencyEmoji = '🟠';
  } else if (text.includes('please') || text.includes('help') || text.includes('issue') || text.includes('problem')) {
    urgency = 'Medium'; urgencyClass = 'yellow'; urgencyEmoji = '🟡';
  }

  // SENTIMENT LOGIC
  if (text.includes('angry') || text.includes('bad') || text.includes('worst') || text.includes('frustrated') || text.includes('disappointed') || text.includes('failed')) {
    sentiment = 'Negative'; sentimentClass = 'red'; sentimentEmoji = '😡';
  } else if (text.includes('thank') || text.includes('great') || text.includes('love') || text.includes('awesome') || text.includes('happy')) {
    sentiment = 'Positive'; sentimentClass = 'green'; sentimentEmoji = '😊';
  }

  // CATEGORY LOGIC
  if (text.includes('payment') || text.includes('refund') || text.includes('billing') || text.includes('charged')) category = 'Billing';
  else if (text.includes('login') || text.includes('error') || text.includes('not working') || text.includes('bug') || text.includes('crash')) category = 'Technical';
  else if (text.includes('angry') || text.includes('complaint') || text.includes('worst')) category = 'Complaint';

  // SHOW BADGES
  document.getElementById('badges').innerHTML = `
    <span class="badge ${urgencyClass}">${urgencyEmoji} Urgency: ${urgency}</span>
    <span class="badge ${sentimentClass}">${sentimentEmoji} Sentiment: ${sentiment}</span>
    <span class="badge ${catClass}">📂 Category: ${category}</span>
  `;

  // AI DRAFT REPLY
  let reply = '';
  if (sentiment === 'Negative') reply += `Hi there,\n\nThank you for reaching out, and I sincerely apologize for the inconvenience you faced.\n\n`;
  else reply += `Hi there,\n\nThank you for contacting us! We appreciate you reaching out.\n\n`;

  reply += `I understand you are facing an issue related to ${category.toLowerCase()}. Your ticket has been marked as ${urgency} priority and our team is looking into it on priority basis.\n\n`;

  if (urgency === 'Critical' || urgency === 'High') reply += `We will update you within 2-4 hours with a solution.\n\n`;
  else reply += `We will get back to you within 24 hours.\n\n`;

  reply += `Thank you for your patience.\nBest regards,\nSupport Team`;

  document.getElementById('resultBox').querySelector('h2').innerText = 'AI Analysis Result';
  document.getElementById('resultBox').querySelector('.muted').innerText = 'Here is your smart triage:';
  document.getElementById('replyBox').innerText = reply;
  document.getElementById('copyBtn').style.display = 'block';
}

function loadExample() {
  document.getElementById('ticketInput').value = 'My payment failed twice, I am very angry. Please fix this urgently, I need a refund.';
}

function copyReply() {
  const text = document.getElementById('replyBox').innerText;
  navigator.clipboard.writeText(text);
  alert('Reply copied!');
}