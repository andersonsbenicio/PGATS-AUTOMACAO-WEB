// modal.spec.js
import ModalPage from "../support/pageObjects/modalPage.js";

describe("Modal Tests", () => {
  beforeEach(() => {
    cy.visit("https://devfinance-agilizei.netlify.app/");
  });

  it("Verify that clicking the button opens the modal for creating a new transaction", () => {
    ModalPage.openModal();
    ModalPage.isModalVisible();
  });
});
