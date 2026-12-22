// Read side for projects and news: MongoDB when connected, seed JSON otherwise.
import { dbOnline } from '../config/db.js';
import { Project, News } from '../models/index.js';
import { load } from './seedData.js';

const list = (Model, name) => dbOnline()
  ? Model.find({}, { _id: 0, __v: 0 }).sort({ order: 1 }).lean()
  : load(name);

export const listProjects = () => list(Project, 'projects');
export const listNews = () => list(News, 'news');
export const findProject = id => dbOnline()
  ? Project.findOne({ id }, { _id: 0, __v: 0 }).lean()
  : load('projects').find(p => p.id === id) || null;
