const { NotificationFactory, EmailNotification, PushNotification, InAppNotification } = require('../../src/domain/notifications/NotificationFactory');

describe('NotificationFactory', () => {
  it('creates EmailNotification for type "email"', () => {
    const n = NotificationFactory.create('email', { to: 'a@b.com', subject: 'Hi', body: 'Hello' });
    expect(n).toBeInstanceOf(EmailNotification);
    expect(n.type).toBe('email');
  });

  it('creates PushNotification for type "push"', () => {
    const n = NotificationFactory.create('push', { userId: 'u1', title: 'T', message: 'M' });
    expect(n).toBeInstanceOf(PushNotification);
  });

  it('creates InAppNotification for type "in-app"', () => {
    const n = NotificationFactory.create('in-app', { userId: 'u1', message: 'M' });
    expect(n).toBeInstanceOf(InAppNotification);
  });

  it('throws on unknown type', () => {
    expect(() => NotificationFactory.create('sms', {})).toThrow('Unknown notification type: sms');
  });
});
