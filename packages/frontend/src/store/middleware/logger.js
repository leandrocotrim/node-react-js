/**
 * PATTERN: Middleware (Behavioral) in Redux.
 * Logs every dispatched action + state diff to console in development.
 * This is the same Chain of Responsibility pattern as Express middleware —
 * each middleware calls next() to pass control forward.
 */
export const loggerMiddleware = (store) => (next) => (action) => {
  if (process.env.NODE_ENV === 'development') {
    console.group(`[Redux] ${action.type}`);
    console.log('Payload:', action.payload);
    console.log('Prev state:', store.getState());
    const result = next(action);
    console.log('Next state:', store.getState());
    console.groupEnd();
    return result;
  }
  return next(action);
};
