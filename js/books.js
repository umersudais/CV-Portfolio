
const bookList = document.getElementById("book-list");

async function loadBooks() {
    if (!bookList) return;

    bookList.textContent = "Loading book recommendations...";

    try {
        const response = await fetch(
            "https://openlibrary.org/search.json?subject=computer_science&limit=6&fields=title,author_name,first_publish_year,cover_i"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch books.");
        }

        const data = await response.json();

        bookList.innerHTML = "";

        if (!data.docs || data.docs.length === 0) {
            bookList.textContent = "No books found.";
            return;
        }

        data.docs.forEach(function (book) {
            const card = document.createElement("article");
            card.className = "book-card";

            if (book.cover_i) {
                const cover = document.createElement("img");
                cover.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
                cover.alt = `Cover of ${book.title || "book"}`;
                cover.loading = "lazy";
                card.appendChild(cover);
            }

            const title = document.createElement("h3");
            title.textContent = book.title || "Unknown Title";
            card.appendChild(title);

            const author = document.createElement("p");
            author.textContent = "Author: " +
                (book.author_name ? book.author_name.slice(0, 2).join(", ") : "Unknown");
            card.appendChild(author);

            const year = document.createElement("p");
            year.textContent = "Published: " +
                (book.first_publish_year || "Not available");
            card.appendChild(year);

            bookList.appendChild(card);
        });

    } catch (error) {
        bookList.textContent =
            "Unable to load books. Please check your internet connection and try again.";

        console.error("Book API Error:", error);
    }
}

loadBooks();
