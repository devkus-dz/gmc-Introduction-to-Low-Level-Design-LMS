// Defines how we search or notify members.
export class TitleSearchStrategy {
  execute(books, query) {
    return books.filter(book => book.title.toLowerCase().includes(query.toLowerCase()));
  }
}

export class AuthorSearchStrategy {
  execute(books, query) {
    return books.filter(book => book.author.toLowerCase().includes(query.toLowerCase()));
  }
}