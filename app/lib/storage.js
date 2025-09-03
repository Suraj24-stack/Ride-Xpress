// Local storage utility functions with 24-hour expiration
const STORAGE_PREFIX = 'ridexpress_';
const EXPIRATION_TIME = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

/**
 * Save data to localStorage with expiration
 * @param {string} key - The key to store data under
 * @param {any} data - The data to store
 */
export const saveToStorage = (key, data) => {
  if (typeof window === 'undefined') return;
  
  try {
    const item = {
      data,
      timestamp: new Date().getTime(),
      expiration: new Date().getTime() + EXPIRATION_TIME
    };
    
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(item));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

/**
 * Get data from localStorage with expiration check
 * @param {string} key - The key to retrieve data from
 * @returns {any|null} - The stored data or null if not found/expired
 */
export const getFromStorage = (key) => {
  if (typeof window === 'undefined') return null;
  
  try {
    const item = localStorage.getItem(STORAGE_PREFIX + key);
    if (!item) return null;
    
    const parsedItem = JSON.parse(item);
    const now = new Date().getTime();
    
    // Check if item has expired
    if (now > parsedItem.expiration) {
      localStorage.removeItem(STORAGE_PREFIX + key);
      return null;
    }
    
    return parsedItem.data;
  } catch (error) {
    console.error('Error getting from localStorage:', error);
    // Remove corrupted data
    localStorage.removeItem(STORAGE_PREFIX + key);
    return null;
  }
};

/**
 * Remove data from localStorage
 * @param {string} key - The key to remove
 */
export const removeFromStorage = (key) => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_PREFIX + key);
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
};

/**
 * Clear all app data from localStorage
 */
export const clearAllStorage = () => {
  if (typeof window === 'undefined') return;
  
  try {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(STORAGE_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

/**
 * Check if storage is available
 * @returns {boolean} - Whether localStorage is available
 */
export const isStorageAvailable = () => {
  if (typeof window === 'undefined') return false;
  
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (error) {
    return false;
  }
};

/**
 * Get storage usage statistics
 * @returns {object} - Storage usage information
 */
export const getStorageStats = () => {
  if (typeof window === 'undefined') return null;
  
  try {
    let totalSize = 0;
    let itemCount = 0;
    
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(STORAGE_PREFIX)) {
        totalSize += localStorage.getItem(key).length;
        itemCount++;
      }
    });
    
    return {
      totalSize,
      itemCount,
      available: isStorageAvailable()
    };
  } catch (error) {
    console.error('Error getting storage stats:', error);
    return null;
  }
};

/**
 * Clean expired items from localStorage
 */
export const cleanExpiredItems = () => {
  if (typeof window === 'undefined') return;
  
  try {
    const keys = Object.keys(localStorage);
    const now = new Date().getTime();
    
    keys.forEach(key => {
      if (key.startsWith(STORAGE_PREFIX)) {
        try {
          const item = JSON.parse(localStorage.getItem(key));
          if (item.expiration && now > item.expiration) {
            localStorage.removeItem(key);
          }
        } catch (error) {
          // Remove corrupted items
          localStorage.removeItem(key);
        }
      }
    });
  } catch (error) {
    console.error('Error cleaning expired items:', error);
  }
};

// Auto-clean expired items on load
if (typeof window !== 'undefined') {
  cleanExpiredItems();
}