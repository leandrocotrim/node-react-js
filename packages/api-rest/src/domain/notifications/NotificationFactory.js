/**
 * PATTERN: Factory (Creational)
 * Creates different notification types without exposing construction logic.
 * OCP: add a new type by adding a class + a case — no existing code changes.
 */

class EmailNotification {
  constructor({ to, subject, body }) {
    this.type = 'email';
    this.to = to;
    this.subject = subject;
    this.body = body;
  }

  send() {
    // In production: integrate with SendGrid/SES
    return Promise.resolve({ sent: true, type: this.type, to: this.to });
  }
}

class PushNotification {
  constructor({ userId, title, message }) {
    this.type = 'push';
    this.userId = userId;
    this.title = title;
    this.message = message;
  }

  send() {
    // In production: integrate with FCM/APNs
    return Promise.resolve({ sent: true, type: this.type, userId: this.userId });
  }
}

class InAppNotification {
  constructor({ userId, message }) {
    this.type = 'in-app';
    this.userId = userId;
    this.message = message;
  }

  send() {
    // In production: persist to DB, serve via subscription
    return Promise.resolve({ sent: true, type: this.type, userId: this.userId });
  }
}

class NotificationFactory {
  static create(type, payload) {
    const types = {
      email: () => new EmailNotification(payload),
      push: () => new PushNotification(payload),
      'in-app': () => new InAppNotification(payload),
    };
    const factory = types[type];
    if (!factory) throw new Error(`Unknown notification type: ${type}`);
    return factory();
  }
}

module.exports = { NotificationFactory, EmailNotification, PushNotification, InAppNotification };
