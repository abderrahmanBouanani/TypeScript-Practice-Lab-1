class produit {
    id: number;
    nom: string;
    prix: number;

    constructor(id: number, nom: string, prix: number) {
        this.id = id;
        this.nom = nom;
        this.prix = prix;
    }

    afficherProduit() {
        console.log("Produit : " + this.nom + " - Prix : " + this.prix);
    }
}

export { produit }
