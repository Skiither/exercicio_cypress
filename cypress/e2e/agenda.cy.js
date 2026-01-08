    describe('Agenda de Contatos - Testes completos', () => {
    const timestamp = Date.now();
    const nomeContato = `Teste ${timestamp}`;
    const emailContato = `teste${timestamp}@email.com`;
    const telefoneContato = '11999999999';

    it('Deve incluir, alterar e remover um contato', () => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/');

        cy.get('input[placeholder="Nome"]').type(nomeContato);
        cy.get('input[placeholder="E-mail"]').type(emailContato);
        cy.get('input[placeholder="Telefone"]').type(telefoneContato);
        cy.contains('button', 'Adicionar').click();

        cy.contains(nomeContato, { timeout: 10000 }).should('exist');

        const nomeAlterado = `${nomeContato} Alterado`;

        cy.contains(nomeContato, { timeout: 10000 })
        .closest('div.contato')   
        .within(() => {
            cy.get('button.edit').click(); 
        });

        cy.get('input[placeholder="Nome"]').clear().type(nomeAlterado);
        cy.get('input[placeholder="E-mail"]').clear().type(emailContato);
        cy.get('input[placeholder="Telefone"]').clear().type(telefoneContato);
        cy.contains('button', 'Salvar').click();


        cy.contains(nomeAlterado, { timeout: 10000 }).should('exist');

        cy.contains(nomeAlterado, { timeout: 10000 })
        .closest('div.contato')  
        .within(() => {
            cy.get('button.delete').click(); 
        });

        cy.contains(nomeAlterado, { timeout: 10000 }).should('not.exist');
    });
    });
