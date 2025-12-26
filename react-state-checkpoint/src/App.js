// Importation des modules nécessaires de React
import React, { Component } from "react";
import "./App.css";

/**
 * Composant principal de l'application
 * Ce composant de classe gère l'affichage d'un profil utilisateur
 * et le temps écoulé depuis le montage du composant
 */
class App extends Component {
  /**
   * Constructor - Initialise le state du composant
   * @param {Object} props - Les propriétés passées au composant
   */
  constructor(props) {
    super(props);

    // Initialisation du state avec toutes les données nécessaires
    this.state = {
      // Objet Person contenant les informations du profil
      Person: {
        fullName: "Salwa Zouaghi",
        bio: "Développeur Full Stack passionnée par React et les nouvelles technologies. J'aime créer des applications web modernes et performantes.",
        imgSrc: "https://via.placeholder.com/200/4A90E2/ffffff?text=Profile",
        profession: "Ingénieur Logiciel",
      },
      // Boolean pour contrôler l'affichage du profil
      shows: false,
      // Compteur pour le temps écoulé en secondes
      mountedTime: 0,
    };
  }

  /**
   * Lifecycle Method - S'exécute après le montage du composant dans le DOM
   * Démarre un intervalle qui incrémente le compteur chaque seconde
   */
  componentDidMount() {
    // setInterval exécute une fonction à intervalle régulier (ici 1000ms = 1 seconde)
    this.interval = setInterval(() => {
      // Incrémente le temps de 1 seconde à chaque tick
      this.setState({ mountedTime: this.state.mountedTime + 1 });
    }, 1000);
  }

  /**
   * Lifecycle Method - S'exécute avant la destruction du composant
   * Nettoie l'intervalle pour éviter les fuites mémoire
   */
  componentWillUnmount() {
    // Arrête l'intervalle pour libérer les ressources
    clearInterval(this.interval);
  }

  /**
   * Méthode pour inverser l'état d'affichage du profil
   * Utilise une arrow function pour conserver le contexte 'this'
   */
  toggleShow = () => {
    // Inverse la valeur du boolean shows (true -> false ou false -> true)
    this.setState({ shows: !this.state.shows });
  };

  /**
   * Méthode render - Définit ce qui sera affiché à l'écran
   * @returns {JSX.Element} L'interface utilisateur du composant
   */
  render() {
    // Destructuration du state pour un accès plus simple aux données
    const { Person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        {/* En-tête de l'application */}
        <h1>Mon Profil React</h1>

        {/* Affichage du temps écoulé depuis le chargement */}
        <div className="timer">
          <p>
            ⏱️ Temps depuis le chargement : <strong>{mountedTime}</strong>{" "}
            secondes
          </p>
        </div>

        {/* Bouton pour afficher/cacher le profil - Le texte change selon l'état */}
        <button onClick={this.toggleShow} className="toggle-btn">
          {shows ? "🙈 Cacher le profil" : "👤 Afficher le profil"}
        </button>

        {/* Rendu conditionnel : affiche le profil seulement si shows est true */}
        {shows && (
          <div className="profile-card">
            {/* Image de profil */}
            <img
              src={Person.imgSrc}
              alt={Person.fullName}
              className="profile-img"
            />

            {/* Nom complet */}
            <h2 className="profile-name">{Person.fullName}</h2>

            {/* Profession */}
            <h3 className="profile-profession">{Person.profession}</h3>

            {/* Biographie */}
            <p className="profile-bio">{Person.bio}</p>
          </div>
        )}
      </div>
    );
  }
}

// Export du composant pour pouvoir l'utiliser dans d'autres fichiers
export default App;
