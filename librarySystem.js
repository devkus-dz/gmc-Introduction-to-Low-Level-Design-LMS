// The engine that connects everything.
export class LibraryManager {
  #books = [];
  #members = [];
  #notificationService;
  #searchStrategy;

  constructor(notificationService, searchStrategy) {
    // Error Handling: Ensure dependencies are provided
    if (!notificationService) throw new Error("NotificationService is required.");
    this.#notificationService = notificationService;
    this.#searchStrategy = searchStrategy || new TitleSearchStrategy();
  }

  setSearchStrategy(strategy) {
    this.#searchStrategy = strategy;
  }

  addBook(book) { this.#books.push(book); }
  
  registerMember(member) {
    this.#members.push(member);
    this.#notificationService.subscribe(member);
  }

  findBooks(query) {
    return this.#searchStrategy.execute(this.#books, query);
  }

  borrow(memberId, bookId) {
    const book = this.#books.find(b => b.id === bookId);
    if (!book) throw new Error("Book not found.");
    if (book.isBorrowed) throw new Error("Book is already out.");

    book.isBorrowed = true;
    console.log(`Book ${bookId} issued to member ${memberId}`);
  }

  triggerOverdueAlert(memberId, bookTitle) {
    this.#notificationService.notify(memberId, `The book "${bookTitle}" is overdue!`);
  }
}