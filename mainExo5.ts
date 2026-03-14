//test exo 5
import { produit } from "./produit.js";
import { gestionProduits } from "./gestionProduits.js";

let gestionProduitsImpl = new gestionProduits();
gestionProduitsImpl.ajouterProduit(new produit(1, "produit1", 10));
gestionProduitsImpl.ajouterProduit(new produit(2, "produit2", 20));
gestionProduitsImpl.afficherProduits();
gestionProduitsImpl.supprimerProduit(1);
gestionProduitsImpl.afficherProduits();