const fs =
require('fs');

class DataParser {

  static read(file) {

    return JSON.parse(
      fs.readFileSync(
        file,
        'utf8'
      )
    );

  }

}

module.exports =
DataParser;