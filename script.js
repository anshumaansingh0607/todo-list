const dateInput = document.getElementById('date');
const eventInput = document.getElementById('event');
const addEventBtn = document.getElementById('addEvent');
const eventList = document.getElementById('eventList');
const selectedDateText = document.getElementById('selectedDate');

let events = JSON.parse(localStorage.getItem('events')) || {};

function renderEvents(date) {
  eventList.innerHTML = '';
  selectedDateText.textContent = date || '[None]';
  if (date && events[date]) {
    events[date].forEach((event, index) => {
      const li = document.createElement('li');
      li.textContent = event;
      const delBtn = document.createElement('button');
      delBtn.textContent = 'Delete';
      delBtn.onclick = () => deleteEvent(date, index);
      li.appendChild(delBtn);
      eventList.appendChild(li);
    });
  }
}

function deleteEvent(date, index) {
  events[date].splice(index, 1);
  if (events[date].length === 0) {
    delete events[date];
  }
  localStorage.setItem('events', JSON.stringify(events));
  renderEvents(date);
}

addEventBtn.addEventListener('click', () => {
  const date = dateInput.value;
  const eventText = eventInput.value.trim();
  if (!date || !eventText) {
    alert('Please enter a date and event.');
    return;
  }

  if (!events[date]) {
    events[date] = [];
  }
  events[date].push(eventText);
  localStorage.setItem('events', JSON.stringify(events));
  eventInput.value = '';
  renderEvents(date);
});

dateInput.addEventListener('change', () => {
  renderEvents(dateInput.value);
});

// Show today’s events on load
const today = new Date().toISOString().split('T')[0];
dateInput.value = today;
renderEvents(today);
