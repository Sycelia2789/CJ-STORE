describe('Site CJ Store', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('charge la page et ses ressources locales sans erreur JavaScript', () => {
    cy.title().should('contain', 'CJ STORE');
    cy.get('main').should('be.visible');
    cy.get('.brand img').should('have.attr', 'src', 'Assets /Logo-final copie.svg');
    cy.get('link[rel="stylesheet"]').each(($link) => {
      const href = $link.attr('href');
      if (href && !href.startsWith('http')) cy.request(href).its('status').should('eq', 200);
    });
    cy.get('.brand img').should(($image) => {
      expect($image[0].naturalWidth).to.be.greaterThan(0);
    });
  });

  it('affiche le footer CJ Store et ses liens', () => {
    cy.get('footer.site-footer').should('have.length', 1);
    cy.get('footer.site-footer').contains('CJ STORE').should('be.visible');
    cy.get('footer.site-footer a[href="demande-de-devis.html"]').should('be.visible');
    cy.get('footer.site-footer a[href="#offres"]').should('contain', 'Nos packs');
  });

  it('ouvre la page des mentions légales depuis le footer', () => {
    cy.get('footer.site-footer').contains('a', 'Mentions légales').click();
    cy.location('pathname').should('include', '/mentions-legales.html');
    cy.contains('h1', 'Mentions Légales').should('be.visible');
  });

  it('ouvre le menu mobile et le ferme avec Échap', () => {
    cy.viewport(390, 844);
    cy.get('.menu-toggle').click().should('have.attr', 'aria-expanded', 'true');
    cy.get('header').should('have.class', 'menu-open');
    cy.get('body').type('{esc}');
    cy.get('.menu-toggle').should('have.attr', 'aria-expanded', 'false');
    cy.get('header').should('not.have.class', 'menu-open');
  });

  it('affiche la navigation de bureau sur un grand viewport', () => {
    cy.viewport(1920, 1080);
    cy.get('header').should('be.visible');
    cy.get('.menu-toggle').should('not.be.visible');
    cy.get('.main-navigation').should('be.visible');
    cy.get('footer').should('be.visible');
  });

  it('ouvre un point produit puis applique un filtre du catalogue', () => {
    cy.get('.salon-hotspot').first().click().should('have.attr', 'aria-expanded', 'true');
    cy.get('#detail-mirror').should('have.attr', 'aria-hidden', 'false');
    cy.get('.filter-btn').should('have.length.greaterThan', 1).eq(1).click();
    cy.get('.filter-btn').eq(1).should('have.attr', 'aria-pressed', 'true');
    cy.get('#catalogue-result').should('contain', 'solution');
    cy.get('[data-product-card]:visible').should('have.length.greaterThan', 0);
  });

  [['Starter', 'starter'], ['Pro', 'pro'], ['Élite', 'elite']].forEach(([packName, packValue]) => {
    it(`amène au formulaire avec le pack ${packName} sélectionné`, () => {
      cy.contains('a.offer-cta', `Choisir ${packName}`).click();
      cy.location('pathname').should('include', '/demande-de-devis.html');
      cy.location('search').should('eq', `?pack=${packValue}`);
      cy.get('h1').should('contain', 'Demander un devis');
      cy.get('#appointment-type').should('have.value', `pack-${packValue}`);
      cy.get('#appointment-form').should('be.visible');
    });
  });
});
