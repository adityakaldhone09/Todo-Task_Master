/**
 * Task Service Layer
 * Abstracts data access (currently LocalStorage, easily swappable with REST/GraphQL API)
 */
import { PRIORITIES, STORAGE_KEYS, DEFAULT_CATEGORIES } from '../utils/constants';
import { getSampleTasks } from '../utils/taskUtils';

const validPriorities = Object.values(PRIORITIES);

function normalizeTask(task) {
  if (
    !task ||
    typeof task !== 'object' ||
    Array.isArray(task) ||
    typeof task.id !== 'string' ||
    !task.id.trim() ||
    typeof task.title !== 'string' ||
    !task.title.trim()
  ) {
    return null;
  }

  return {
    ...task,
    completed: task.completed === true,
    description: typeof task.description === 'string' ? task.description : '',
    priority: validPriorities.includes(task.priority) ? task.priority : PRIORITIES.MEDIUM,
    category: typeof task.category === 'string' ? task.category : 'personal',
    tags: Array.isArray(task.tags) ? task.tags.filter((tag) => typeof tag === 'string') : [],
    dueDate: typeof task.dueDate === 'string' ? task.dueDate : '',
    dueTime: typeof task.dueTime === 'string' ? task.dueTime : '',
    reminder: task.reminder === true,
    createdAt: typeof task.createdAt === 'string' ? task.createdAt : '',
    updatedAt: typeof task.updatedAt === 'string' ? task.updatedAt : '',
  };
}

function normalizeCategory(category) {
  if (
    !category ||
    typeof category !== 'object' ||
    Array.isArray(category) ||
    typeof category.id !== 'string' ||
    !category.id.trim() ||
    typeof category.name !== 'string' ||
    !category.name.trim()
  ) {
    return null;
  }

  return {
    ...category,
    icon: typeof category.icon === 'string' ? category.icon : 'Folder',
    color: typeof category.color === 'string' ? category.color : '#64748b',
    bgColor: typeof category.bgColor === 'string' ? category.bgColor : '',
  };
}

export const taskService = {
  /**
   * Fetch all tasks from persistent storage
   */
  async getTasks() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TASKS);
      if (!data) {
        // First run: seed with realistic sample tasks
        const initialTasks = getSampleTasks();
        this.saveTasks(initialTasks);
        return initialTasks;
      }
      const parsed = JSON.parse(data);
      if (!Array.isArray(parsed)) {
        console.warn('Malformed tasks data in LocalStorage, resetting to default');
        const initialTasks = getSampleTasks();
        this.saveTasks(initialTasks);
        return initialTasks;
      }
      const tasks = parsed.map(normalizeTask).filter(Boolean);
      if (tasks.length !== parsed.length) {
        console.warn('Invalid tasks in LocalStorage were ignored');
        this.saveTasks(tasks);
      }
      return tasks;
    } catch (error) {
      console.error('Failed to read tasks from storage:', error);
      const initialTasks = getSampleTasks();
      this.saveTasks(initialTasks);
      return initialTasks;
    }
  },

  /**
   * Persist tasks to storage
   */
  async saveTasks(tasks) {
    try {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error('Failed to save tasks to storage:', error);
      return false;
    }
  },

  /**
   * Fetch categories from storage
   */
  async getCategories() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      if (!data) {
        this.saveCategories(DEFAULT_CATEGORIES);
        return DEFAULT_CATEGORIES;
      }
      const parsed = JSON.parse(data);
      if (!Array.isArray(parsed)) {
        console.warn('Malformed categories data in LocalStorage, resetting to defaults');
        this.saveCategories(DEFAULT_CATEGORIES);
        return DEFAULT_CATEGORIES;
      }
      const categories = parsed.map(normalizeCategory).filter(Boolean);
      if (categories.length === 0) {
        this.saveCategories(DEFAULT_CATEGORIES);
        return DEFAULT_CATEGORIES;
      }
      if (categories.length !== parsed.length) {
        console.warn('Invalid categories in LocalStorage were ignored');
        this.saveCategories(categories);
      }
      return categories;
    } catch (error) {
      console.error('Failed to read categories from storage:', error);
      this.saveCategories(DEFAULT_CATEGORIES);
      return DEFAULT_CATEGORIES;
    }
  },

  /**
   * Persist categories to storage
   */
  async saveCategories(categories) {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
      return true;
    } catch (error) {
      console.error('Failed to save categories to storage:', error);
      return false;
    }
  },

  /**
   * Fetch theme preference
   */
  getTheme() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme === 'dark' || savedTheme === 'light') {
        return savedTheme;
      }
      // Respect system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefersDark ? 'dark' : 'light';
    } catch (error) {
      console.error('Failed to read theme preference:', error);
      return 'light';
    }
  },

  /**
   * Persist theme preference
   */
  saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
      console.error('Failed to save theme:', error);
    }
  },
};
