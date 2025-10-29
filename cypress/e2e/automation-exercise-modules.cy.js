/// <reference types="cypress" />

import userData from "../fixtures/example.json";

//Função
//import { navegarParaLogin } from "../modules/menu";
//Classe
import menu from "../modules/menu";
//Função
//import { preencherFormularioDePreCadastro } from "../modules/login";
//Classe
import login from "../modules/login";
//Classe
import cadastro from "../modules/cadastro";

describe("Automation Exercise", () => {
  beforeEach(() => {
    cy.viewport("iphone-xr");
    cy.visit("https://automationexercise.com");
    //Função
    //navegarParaLogin();
    //Classe
    menu.navegarParaLogin();
  });

  it("Cadastrar usuário", () => {
    //Função
    //preencherFormularioDePreCadastro();
    //Classe
    login.preencherFormularioDePreCadastro();
    //Classe
    //preencherFormularioDeCadastroCompleto
    cadastro.preencherFormularioDeCadastroCompleto();

    //Assert
    cy.url().should("includes", "account_created");
    cy.contains("b", "Account Created!");
    cy.get('h2[data-qa="account-created"]').should(
      "have.text",
      "Account Created!"
    );
    // consulta ao banco ao api
  });

  it("Login de usuário com e-mail e senha corretos", () => {
    //Classe
    login.preencherFormularioDeLogin(userData.user, userData.password);

    cy.get("i.fa-user").parent().should("contain", userData.name);
    cy.get('a[href="/logout"]').should("be.visible");

    cy.get(":nth-child(10) > a")
      .should("be.visible")
      .and("have.text", ` Logged in as ${userData.name}`);

    cy.contains("b", userData.name);
    cy.contains(`Logged in as ${userData.name}`).should("be.visible");
  });

  it("Login de usuário com e-mail e senha incorretos", () => {
    //Classe
    login.preencherFormularioDeLogin(userData.user, "54321");

    cy.get(".login-form > form > p").should(
      "contain",
      "Your email or password is"
    );
  });

  it("Logout do Usuário", () => {
    //Classe
    login.preencherFormularioDeLogin(userData.user, userData.password);
    menu.efetuarlogout();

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
});
