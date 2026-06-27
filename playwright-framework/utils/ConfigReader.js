const fs = require('fs');
const path = require('path');

class ConfigReader {

  static configPath = path.join(__dirname, '../config/config.json');

  static loadConfig() {
    try {
      const rawData = fs.readFileSync(this.configPath, 'utf-8');
      return JSON.parse(rawData);
    } catch (err) {
      console.error('[CONFIG ERROR] Failed to load config.json');
      throw err;
    }
  }

  static get(key) {
    const config = this.loadConfig();

    if (!config[key]) {
      console.warn(`[CONFIG WARN] Key not found: ${key}`);
      return null;
    }

    return config[key];
  }

}

module.exports = ConfigReader;