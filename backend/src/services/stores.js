import { Lead, Subscriber } from '../models/index.js';
import { createStore } from './store.js';

export const leads = createStore('leads', Lead);
export const subscribers = createStore('subscribers', Subscriber);
