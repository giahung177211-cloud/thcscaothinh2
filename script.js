// Toggle chatbot
const toggleBtn = document.querySelector('.chat-toggle');
const chatWindow = document.querySelector('.chat-window');
const closeBtn = document.querySelector('.chat-close');
const sendBtn = document.querySelector('.send');
const input = document.querySelector('.chat-input input');
const log = document.querySelector('.chat-log');
const chips = document.querySelectorAll('.chip');

function appendMessage(text, role='user'){
  const div = document.createElement('div');
  div.className = `msg ${role}`;
  div.style.padding = '8px';
  div.style.border = '1px solid #e5e7eb';
  div.style.borderRadius = '10px';
  div.style.background = role === 'user' ? '#f8fafc' : '#fff';
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

toggleBtn?.addEventListener('click', ()=>{
  chatWindow.hidden = !chatWindow.hidden;
});

closeBtn?.addEventListener('click', ()=>{
  chatWindow.hidden = true;
});

chips.forEach(chip=>{
  chip.addEventListener('click', ()=>{
    appendMessage(chip.textContent, 'user');
    setTimeout(()=>{
      appendMessage('Cảm ơn bạn! Nhà trường sẽ cập nhật thông tin chi tiết tại mục Tuyển sinh và Thông báo.', 'bot');
    }, 400);
  });
});

sendBtn?.addEventListener('click', ()=>{
  const text = input.value.trim();
  if(!text) return;
  appendMessage(text, 'user');
  input.value = '';
  setTimeout(()=>{
    appendMessage('Câu hỏi của bạn đã được ghi nhận. Vui lòng theo dõi mục Tin tức/Thông báo để xem cập nhật mới nhất.', 'bot');
  }, 500);
});
