import { produit } from "./produit.js";

class gestionProduits {
    produits: produit[];

    constructor() {
        this.produits = [];
    }

    ajouterProduit(produit: produit) {
        this.produits.push(produit);
    }

    supprimerProduit(id: number) {
        for (let i = 0; i < this.produits.length; i++) {
            if (this.produits[i]?.id === id) {
                this.produits.splice(i, 1);
                break;
            }
        }
    }

    afficherProduits() {
        for (let i = 0; i < this.produits.length; i++) {
            console.log(this.produits[i]);
        }
    }
}

export { gestionProduits }