const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    function addTask() {
      const taskText = taskInput.value.trim();
      if (!taskText) return;

      const li = document.createElement('li');

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.onchange = () => {
        span.classList.toggle('done', checkbox.checked);
      };

      const span = document.createElement('span');
      span.textContent = taskText;
      span.className = 'task-text';

      const deleteBtn = document.createElement('button');
      deleteBtn.innerHTML = '✖';
      deleteBtn.className = 'delete-btn';
      deleteBtn.onclick = () => li.remove();

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(deleteBtn);

      taskList.appendChild(li);
      taskInput.value = '';
    }

    taskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addTask();
    });