// Dữ liệu mẫu chuẩn 100% theo ảnh đề bài
const defaultTodos = [
  { id: 1, title: 'Xin việc ở Google', completed: true },
  { id: 2, title: 'Mua biệt thự', completed: true },
  { id: 3, title: 'Cưới vợ', completed: false },
  { id: 4, title: 'Mua xe hơi', completed: false },
  { id: 5, title: 'Sinh con', completed: false },
  { id: 6, title: 'Đi du lịch vòng quanh thế giới', completed: false }
];

// Khởi tạo dữ liệu từ Local Storage
let todos = JSON.parse(localStorage.getItem('todos'));
if (!todos || todos.length === 0) {
  todos = defaultTodos;
  saveToLocalStorage();
}

// DOM Elements
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// 1. READ: Hiển thị danh sách
function renderTodos() {
  todoList.innerHTML = '';

  todos.forEach((todo) => {
    const li = document.createElement('li');
    li.textContent = todo.title;

    if (todo.completed) {
      li.classList.add('checked');
    }

    // UPDATE: Bấm chuột trái 1 lần để chuyển trạng thái (Hoàn thành / Chưa hoàn thành)
    li.addEventListener('click', function () {
      toggleComplete(todo.id);
    });

    // UPDATE: Nhấp đúp chuột (Double Click) để sửa tên công việc
    li.addEventListener('dblclick', function (e) {
      e.stopPropagation();
      editTodoTitle(todo.id, todo.title);
    });

    // DELETE: Nút dấu Xóa (x) bên phải
    const closeSpan = document.createElement('span');
    closeSpan.textContent = '\u00D7';
    closeSpan.className = 'close-btn';
    closeSpan.addEventListener('click', function (e) {
      e.stopPropagation(); // Tránh bị dính sự kiện click dòng
      deleteTodo(todo.id);
    });

    li.appendChild(closeSpan);
    todoList.appendChild(li);
  });
}

// 2. CREATE: Thêm mới công việc
todoForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const title = todoInput.value.trim();

  if (!title) {
    alert('Vui lòng nhập tên công việc!');
    return;
  }

  const newTodo = {
    id: Date.now(),
    title: title,
    completed: false
  };

  todos.push(newTodo);
  saveToLocalStorage();
  renderTodos();
  todoInput.value = '';
});

// 3. UPDATE: Đổi trạng thái hoàn thành
function toggleComplete(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }
    return todo;
  });

  saveToLocalStorage();
  renderTodos();
}

// 3. UPDATE: Đổi nội dung công việc
function editTodoTitle(id, currentTitle) {
  const newTitle = prompt('Chỉnh sửa công việc:', currentTitle);
  if (newTitle !== null && newTitle.trim() !== '') {
    todos = todos.map(todo => {
      if (todo.id === id) {
        return { ...todo, title: newTitle.trim() };
      }
      return todo;
    });

    saveToLocalStorage();
    renderTodos();
  }
}

// 4. DELETE: Xóa công việc
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveToLocalStorage();
  renderTodos();
}

// Khởi chạy khi tải trang
renderTodos();