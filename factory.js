// Handles the creation of complex objects like Members and Books.
class User {
  constructor(id, name) {
    this.id = id;
    this.name = name;
  }
  update(message) {
    console.log(`[Email to ${this.name}]: ${message}`);
  }
}

export class Book {
  constructor(id, title, author) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.isBorrowed = false;
  }
}

export class EntityFactory {
  static createMember(id, name) {
    if (!id || !name) throw new Error("Member requires an ID and Name.");
    return new User(id, name);
  }
}