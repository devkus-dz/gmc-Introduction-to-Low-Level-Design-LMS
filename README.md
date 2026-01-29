## 📚 Library Management System

This project is a Library Management System implemented in Node.js using ES6 Modules. The architecture is designed around the principles of Loose Coupling, High Cohesion, and Dependency Injection, ensuring the system is easy to test and extend.

## 🏗️ System Architecture

The system uses a Modular Layered Architecture. Instead of one large file, the logic is split into specific responsibilities (Subsystems). We use Dependency Injection to pass services (like the Observer or Strategy) into the main system, making it highly flexible.

## 📂 File Structure & Roles

| File             | Pattern/Role     | Description                                                                                                                                                               |
| ---------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| factory.js       | Factory Pattern  | Centralizes the creation of Book and Member objects. It ensures data validation occurs before an object is instantiated.                                                  |
| observer.j       | Observer Pattern | Manages the subscription and notification logic. It allows the library to alert members about overdue books without being tightly coupled to their communication methods. |
| strategy.js      | Strategy Pattern | Contains interchangeable algorithms for searching the catalog (e.g., search by Title vs. search by Author).                                                               |
| librarySystem.js | Core Manager     | The central Brain of the project. It uses Dependency Injection to receive the observer and strategy modules and coordinates borrowing/returning logic.                    |
| index.js         | Entry Point      | The main execution script. It initializes the patterns, injects them into the system, and simulates a real-world library workflow.                                        |

## 🛠️ Design Patterns Overview

### 1. Strategy Pattern

Used for the Search Engine. By encapsulating search logic into strategies, we can add new ways to find books (e.g., by Genre or ISBN) simply by adding a new class in strategy.js without modifying the librarySystem.js.

### 2. Observer Pattern

Used for the Notification Subsystem. Members "subscribe" to the library. When a book is overdue, the library triggers a broadcast. This keeps the library logic separate from the notification delivery logic.

### 3. Factory Pattern

Used for Object Creation. Instead of calling new Book() throughout the code, we use the Factory. This provides a single point of failure and a single location to update if the structure of a Book or Member changes.

## 🚦 How to Run

The project is configured for ES6 Modules.

```bash
npm start
```
