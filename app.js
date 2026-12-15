const classes = [
  { name: 'Computer Science', teacher: 'Prof. Meera Rao', time: '10:30 AM', icon: '⌘', color: '#317bb1', bg: '#e4f2fa' },
  { name: 'Mathematics II', teacher: 'Dr. R. Kumar', time: '12:00 PM', icon: '∑', color: '#b4783c', bg: '#fff0df' },
  { name: 'Digital Systems', teacher: 'Prof. S. Iyer', time: '02:15 PM', icon: '▦', color: '#589679', bg: '#e6f5ec' }
];

const tasks = [
  { id: 't1', title: 'Algorithms practice set', course: 'Computer Science · Problem solving', due: 'Due today', soon: true },
  { id: 't2', title: 'Linear algebra worksheet', course: 'Mathematics II · Chapter 4', due: 'Due tomorrow', soon: true },
  { id: 't3', title: 'Logic gates lab report', course: 'Digital Systems · Lab 03', due: 'Due Friday', soon: false },
  { id: 't4', title: 'Reading: data structures', course: 'Computer Science · Unit 2', due: 'Due next week', soon: false }
];

const $ = id => document.getElementById(id);
const savedTasks = new Set(JSON.parse(localStorage.getItem('cloudclass-completed') || '[]'));

function renderClasses() {
  $('classList').innerHTML = classes.map(item => `
    <div class="class-row">
      <span class="subject-icon" style="--subject-color:${item.color};--subject-bg:${item.bg}">${item.icon}</span>
      <span class="class-info"><b>${item.name}</b><small>${item.teacher}</small></span>
      <span class="class-time">${item.time}</span>
    </div>
  `).join('');
}

function renderTasks() {
  const completed = tasks.filter(task => savedTasks.has(task.id)).length;
  $('taskSummary').textContent = `${completed} of ${tasks.length} completed`;

  $('assignmentList').innerHTML = tasks.map(task => `
    <div class="assignment-row">
      <input class="task-check" type="checkbox" data-task="${task.id}" aria-label="Mark ${task.title} complete" ${savedTasks.has(task.id) ? 'checked' : ''}>
      <span class="task-info"><b>${task.title}</b><small>${task.course}</small></span>
      <span class="due ${task.soon && !savedTasks.has(task.id) ? 'soon' : ''}">${task.due}</span>
      <span class="status ${savedTasks.has(task.id) ? 'done' : ''}">${savedTasks.has(task.id) ? 'Completed' : 'To do'}</span>
    </div>
  `).join('');
}

$('assignmentList').addEventListener('change', event => {
  const checkbox = event.target.closest('[data-task]');
  if (!checkbox) return;

  checkbox.checked
    ? savedTasks.add(checkbox.dataset.task)
    : savedTasks.delete(checkbox.dataset.task);

  localStorage.setItem('cloudclass-completed', JSON.stringify([...savedTasks]));
  renderTasks();
});

const dialog = $('loginDialog');

$('openLogin').onclick = $('heroLogin').onclick = () => dialog.showModal();
$('closeLogin').onclick = () => dialog.close();

dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

$('loginForm').addEventListener('submit', event => {
  event.preventDefault();
  const email = $('email').value;

  localStorage.setItem('cloudclass-user', email);
  $('loginMessage').textContent =
    `Demo login active on this device for ${email}. Real account access needs a secure backend.`;
  $('loginMessage').style.color = '#26835e';

  setTimeout(() => dialog.close(), 1800);
});

const menu = $('menuToggle');

menu.addEventListener('click', () => {
  document.querySelector('#nav').classList.toggle('open');
});

document.querySelectorAll('#nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('#nav').classList.remove('open');
  });
});

renderClasses();
renderTasks();
