enum Specialite {
    INFO = "Info",
    MATH = "Math",
    PHYSIQUE = "Physique",
    CHIMIE = "Chimie",
}

class professeur {
    nom: string;
    specialite: Specialite;

    constructor(nom: string, specialite: Specialite) {
        this.nom = nom;
        this.specialite = specialite;
    }

}

// classe generique de gestion de professeur
class GestionProfesseur<T> {
    list: T[] = [];

    ajouterElement(element: T) {
        this.list.push(element);
    }

    afficher(): T[] {
        return this.list;
    }
}

//Test
let gestionProfesseur = new GestionProfesseur<professeur>();
gestionProfesseur.ajouterElement(new professeur("bouanani", Specialite.INFO));
gestionProfesseur.ajouterElement(new professeur("kouah", Specialite.INFO));
gestionProfesseur.ajouterElement(new professeur("benani", Specialite.INFO));
gestionProfesseur.ajouterElement(new professeur("niri", Specialite.INFO));

console.log({ professeurs: gestionProfesseur.afficher() });