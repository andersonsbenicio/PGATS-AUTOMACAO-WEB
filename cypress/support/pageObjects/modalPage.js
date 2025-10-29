// modalPage.js
class ModalPage {
  get openButton() {
    return "a.button.new";
  }

  get modal() {
    return ".modal"; // Adjust the selector based on the actual modal class or ID
  }

  openModal() {
    cy.get(this.openButton).click();
  }

  isModalVisible() {
    cy.get(this.modal).should("be.visible");
  }

  closeModal() {
    cy.get(this.modal).find(".close-button").click(); // Adjust the selector based on the actual close button class or ID
  }
}

export default new ModalPage();
