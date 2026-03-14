//vars
let nom: string = "bouanani";
let age: number = 21;
let estInscrit: boolean = true;

function afficherEtudiant(nom: string, age: number, estInscrit: boolean) {
    return 'L’etudiant ' + nom + ' à l’age ' + age + ' ans'
}
let filiere: string = "info";
class Etudiant {
    nom: string;
    age: number;
    filiere: string;

    constructor(nom: string, age: number, filiere: string) {
        this.nom = nom;
        this.age = age;
        this.filiere = filiere;
    }

    presentation() {
        return 'Je suis ' + this.nom + ', j’ai ' + this.age + ' ans, et j’étudie au filière ' + this.filiere
    }
}

//test avec consolelog
console.log(afficherEtudiant(nom, age, estInscrit));
console.log(new Etudiant(nom, age, filiere).presentation());

