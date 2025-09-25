let books = JSON.parse(localStorage.getItem("books") || "[]");

function saveBooks() {
  localStorage.setItem("books", JSON.stringify(books));
}

function addBook() {
  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const category = document.getElementById("category").value.trim();

  if (!title) return alert("Kitap adı giriniz!");

  books.push({ title, author, category });
  saveBooks();
  renderBooks();

  document.getElementById("title").value = "";
  document.getElementById("author").value = "";
  document.getElementById("category").value = "";
}

function removeBook(i) {
  books.splice(i, 1);
  saveBooks();
  renderBooks();
}

function renderBooks() {
  const q = document.getElementById("search").value.toLowerCase();
  const list = document.getElementById("book-list");
  list.innerHTML = "";

  books
    .filter(b => 
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      (b.category||'').toLowerCase().includes(q)
    )
    .forEach((b, i) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span><b>${b.title}</b> – ${b.author || "?"} [${b.category || "Genel"}]</span>
        <button onclick="removeBook(${i})">Sil</button>
      `;
      list.appendChild(li);
    });
}

renderBooks();

// PWA service worker kaydı
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}