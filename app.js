var panier = [];

function ajouterPanier(nom, prix) {
  var existant = panier.find(function(p) { return p.nom === nom; });
  if (existant) {
    existant.quantite++;
  } else {
    panier.push({ nom: nom, prix: prix, quantite: 1 });
  }
  mettreAJourPanier();
  ouvrirPanier();
}

function mettreAJourPanier() {
  var total = 0;
  var html = '';
  var compteur = 0;

  panier.forEach(function(item) {
    total += item.prix * item.quantite;
    compteur += item.quantite;
    html += '<div class="panier-item">';
    html += '<span>' + item.nom + ' x' + item.quantite + '</span>';
    html += '<span>' + (item.prix * item.quantite).toLocaleString() + ' FCFA</span>';
    html += '<button onclick="supprimerItem(\'' + item.nom + '\')">✕</button>';
    html += '</div>';
  });

  if (panier.length === 0) {
    html = '<p class="panier-vide">Ton panier est vide</p>';
  }

  document.getElementById('panier-items').innerHTML = html;
  document.getElementById('total').textContent = total.toLocaleString();
  document.getElementById('compteur-panier').textContent = compteur;
}

function supprimerItem(nom) {
  panier = panier.filter(function(p) { return p.nom !== nom; });
  mettreAJourPanier();
}

function ouvrirPanier() {
  document.getElementById('panier').classList.add('ouvert');
  document.getElementById('panier-overlay').classList.add('ouvert');
}

function fermerPanier() {
  document.getElementById('panier').classList.remove('ouvert');
  document.getElementById('panier-overlay').classList.remove('ouvert');
}

function commander() {
  if (panier.length === 0) {
    alert('Ton panier est vide !');
    return;
  }
  var total = panier.reduce(function(acc, p) { return acc + p.prix * p.quantite; }, 0);
  document.getElementById('modal-total').textContent = total.toLocaleString();
  document.getElementById('modal-commande').classList.add('ouvert');
  fermerPanier();
}

function fermerModal() {
  document.getElementById('modal-commande').classList.remove('ouvert');
}

function confirmerCommande() {
  var nom = document.getElementById('cmd-nom').value;
  var tel = document.getElementById('cmd-tel').value;
  var adresse = document.getElementById('cmd-adresse').value;
  var paiement = document.getElementById('cmd-paiement').value;

  if (nom === '' || tel === '' || adresse === '') {
    alert('Veuillez remplir tous les champs !');
    return;
  }

  alert('Merci ' + nom + ' ! Ta commande a été confirmée.\nNous te contactons au ' + tel + ' pour la livraison à ' + adresse + '.\nMode de paiement : ' + paiement);

  panier = [];
  mettreAJourPanier();
  fermerModal();
}