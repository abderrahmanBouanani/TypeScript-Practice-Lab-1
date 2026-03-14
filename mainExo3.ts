//interface produit
interface Produit {
    id: number;
    nom: string;
    prix: number;
    enStock: boolean;
}

class Magasin {
    produits: Produit[];

    constructor() {
        this.produits = [];
    }

    ajouterProduit(produit: Produit) {
        this.produits.push(produit);
    }

    afficherProduits() {
        for (let i = 0; i < this.produits.length; i++) {
            console.log(this.produits[i]);
        }
    }

    afficherProduitsEnStock() {
        for (let i = 0; i < this.produits.length; i++) {
            if (this.produits[i]?.enStock) {
                console.log(this.produits[i]);
            }
        }
    }
}

//Test
let magasin = new Magasin();
magasin.ajouterProduit({ id: 1, nom: "Produit 1", prix: 10, enStock: true });
magasin.ajouterProduit({ id: 2, nom: "Produit 2", prix: 20, enStock: false });
magasin.afficherProduits();
magasin.afficherProduitsEnStock();