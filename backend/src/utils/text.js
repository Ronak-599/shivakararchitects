export const EMAIL = /^\S+@\S+\.\S+$/;
// accept plain strings only, so query operators can't be injected
export const str = v => typeof v === 'string' ? v : '';
export const clip = (v, n = 5000) => str(v).trim().slice(0, n);
