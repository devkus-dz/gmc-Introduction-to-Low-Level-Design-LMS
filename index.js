import { LibraryManager } from './librarySystem.js';
import { NotificationService } from './observer.js';
import { TitleSearchStrategy, AuthorSearchStrategy } from './strategy.js';
import { EntityFactory, Book } from './factory.js';

try {
  // Initialize Services (The "Injectors")
  const notifier = new NotificationService();
  const searcher = new TitleSearchStrategy();

  // Initialize System with Dependency Injection
  const library = new LibraryManager(notifier, searcher);

  // Setup Data using Factory
  const member1 = EntityFactory.createMember("M1", "Karim");
  library.registerMember(member1);
  library.addBook(new Book("B1", "The Hobbit", "Tolkien"));
  library.addBook(new Book("B2", "Clean Code", "Robert Martin"));

  // Test Strategy Pattern
  console.log("Searching by Title (Default):", library.findBooks("Hobbit"));
  
  library.setSearchStrategy(new AuthorSearchStrategy());
  console.log("Searching by Author (Swapped):", library.findBooks("Robert"));

  // Test Observer Pattern
  library.borrow("M1", "B2");
  library.triggerOverdueAlert("M1", "Clean Code");

} catch (error) {
  console.error(`Critical Error: ${error.message}`);
}