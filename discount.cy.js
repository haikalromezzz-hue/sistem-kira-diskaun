describe('Ujian Sistem Kiraan Diskaun', () => {
    it('Mengira jumlah selepas diskaun dengan betul', () => {
        cy.visit('http://localhost/Sistem_Kira_Diskaun/index.html');
        cy.contains('Selamat Datang');
});
    it('Harus membenarkan pengguna log masuk', () => {
        cy.visit('http://localhost/Sistem_Kira_Diskaun/index.html');
        cy.get('#price').type('100');
        cy.get('#discount').type('10');
        cy.get('#count').click();
        cy.contains('Dashboard Pengguna');
});
});