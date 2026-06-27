class AlertHandler {

  static async accept(page) {

    page.on(
      'dialog',

      async dialog => {
        await dialog.accept();
      }

    );

  }

  static async dismiss(page) {

    page.on(
      'dialog',

      async dialog => {
        await dialog.dismiss();
      }

    );

  }

}

module.exports =
AlertHandler;