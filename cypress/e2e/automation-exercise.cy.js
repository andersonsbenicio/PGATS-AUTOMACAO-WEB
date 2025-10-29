/// <reference types="cypress" />

/*
HOOKS / Ganchos
  before -> 1x antes de todos os testes
  beforeEach -> antes de cada teste
  after -> 1x depois de todos os testes
  afterEach -> depois de cada teste
*/

import userData from "../fixtures/example.json";
import { getRandomNumber, getRandonEmail } from "../support/helpers";
import { faker } from "@faker-js/faker";

describe("Automation Exercise", () => {
  beforeEach(() => {
    cy.viewport("iphone-xr");
    cy.visit("https://automationexercise.com");
    cy.get('a[href="/login"]').click();
  });

  it.only("Exemplos de Logs", () => {
    cy.log(`STEP 1 :: PGATS AUTOMACAO WEB CY LOG`);
    cy.log(`STEP 2 :: PGATS AUTOMACAO WEB CY LOG`);

    cy.log(`getRandoNumber: ${getRandomNumber}`);
    cy.log(`getRandoEmail: ${getRandonEmail}`);

    cy.log(`Nome do usuário: ${userData.name}`);
    cy.log(`Email do usuário: ${userData.email}`);

    cy.fixture("imagem-exemplo.png").as("imagem");

    // cy.get("elemento").selectFile("@imagem");

    console.log("PGATS AUTOMACAO WEB CONSOLE LOG");
  });

  it.only("Cadastrar usuário", () => {
    const timestamp = new Date().getTime();

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    cy.get('[data-qa="signup-name"]').type("QA Tester 33");
    cy.get('[data-qa="signup-email"]').type(
      `qa-tester-33-${timestamp}@teste.com`
    );
    cy.contains("button", "Signup").click();

    cy.get('input[type="radio"]').check("Mrs");
    cy.get("input#password").type("123456", { log: false });

    cy.get("select[data-qa=days]").select("20");
    cy.get("select[data-qa=months]").select("January");
    cy.get("select[data-qa=years]").select("1990");

    cy.get("input[type=checkbox]#newsletter").check();
    cy.get("input[type=checkbox]#optin").check();

    cy.get("input#first_name").type(firstName);
    cy.get("input#last_name").type(lastName);
    cy.get("input#company").type(`PGATS ${faker.company.name()}`);
    cy.get("input#address1").type(faker.location.streetAddress());
    cy.get("select#country").type("Canada");
    cy.get("input#state").type(faker.location.state());
    cy.get("input#city").type(faker.location.city());
    cy.get('[data-qa="zipcode"]').type(faker.location.zipCode());
    cy.get('[data-qa="mobile_number"]').type("111 222 333");

    //Act
    cy.get('[data-qa="create-account"]').click();

    //Assert
    cy.url().should("includes", "account_created");

    cy.contains("b", "Account Created!");

    // consulta ao banco ao api
  });

  it("Login de usuário com e-mail e senha corretos", () => {
    cy.get('[data-qa="login-email"]').type("qa-tester-1759530219181@test.com");
    cy.get('[data-qa="login-password"]').type("12345");

    cy.get('[data-qa="login-button"]').click();

    const nomeDoUsuario = "QA Tester";

    cy.get("i.fa-user").parent().should("contain", nomeDoUsuario);
    cy.get('a[href="/logout"]').should("be.visible");

    cy.get(":nth-child(10) > a")
      .should("be.visible")
      .and("have.text", `Logged in as ${nomeDoUsuario}`);

    cy.contains("b", nomeDoUsuario);
    cy.contains(`Logged in as ${nomeDoUsuario}`).should("be.visible");
    cy.contains(`Logged in as ${nomeDoUsuario}`).should("be.visible");
  });

  it("Login de usuário com e-mail e senha incorretos", () => {
    cy.get('[data-qa="login-email"]').type("qa-tester-1759530219181@test.com");
    cy.get('[data-qa="login-password"]').type("54321");

    cy.get('[data-qa="login-button"]').click();

    cy.get(".login-form > form > p").should(
      "contain",
      "Your email or password"
    );
  });

  it("Logout do Usuário", () => {
    cy.get('[data-qa="login-email"]').type("qa-tester-1759530219181@test.com");
    cy.get('[data-qa="login-password"]').type("12345");

    cy.get('[data-qa="login-button"]').click();
    cy.get("i.fa-user").parent().should("contain", "QA Tester");

    // Act
    cy.get('a[href="/logout"]').should("be.visible").click();

    // Assert
    cy.url().should("contain", "login");
    cy.contains("Login to your account");

    cy.get('a[href="/logout"]').should("not.exist");
    cy.get('a[href="/login"]').should("contain", "Signup / Login");
  });

  it("Cadastrar Usuário com e-mail existente no sistema", () => {
    cy.get('[data-qa="signup-name"]').type("QA Tester");
    cy.get('[data-qa="signup-email"]').type("qa-tester-1759530219181@test.com");

    cy.contains("button", "Signup").click();

    cy.get(".signup-form > form > p").should(
      "contain",
      "Email Address already exist!"
    );
  });

  it("Enviar um Formulário de Contato com Upload do arquivo", () => {
    cy.get("a[href*=contact]").click();

    cy.get('[data-qa="name"]').type(userData.name);
    cy.get('[data-qa="email"]').type(userData.email);
    cy.get('[data-qa="subject"]').type(userData.subject);
    cy.get('[data-qa="message"]').type(userData.message);

    cy.fixture("example.json").as("arquivo");
    cy.get("input[type=file]").selectFile("@arquivo");

    cy.get('[data-qa="submit-button"]').click();

    cy.get(".status").should("be.visible");
    cy.get(".status").should(
      "have.text",
      "Success! Your details have been submitted successfully."
    );
  });

  // describe ou context -> agrupar testes
  // it -> teste em si

  // describe - funcionalidade de login
  //   context - testes que envolvem login com sucesso
  //     it - teste com usuário de perfil admin
  //     it - teste com usuário de perfil funcionário
  //   context - testes que envolvem erro
  //     it - teste com usuário de bloqueado
  //     it - teste com usuário de removido
});
