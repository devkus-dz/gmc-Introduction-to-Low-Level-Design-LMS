// Handles the notification system for overdue books.
export class NotificationService {
  #observers = new Set();

  subscribe(member) {
    this.#observers.add(member);
  }

  unsubscribe(member) {
    this.#observers.delete(member);
  }

  notify(memberId, message) {
    for (let observer of this.#observers) {
      if (observer.id === memberId) {
        observer.update(message);
      }
    }
  }
}