
import { useLocation, useNavigate } from "react-router-dom";

export default function Detail() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const objet = state?.objet;

  if (!objet) {
    return (
      <div>
        <h2>Article introuvable</h2>
        <button onClick={() => navigate("/")}>
          Retour
        </button>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>
        Retour
      </button>

      <img src={objet.image} alt={objet.name} width="300" />

      <h1>{objet.name}</h1>
      <p>{objet.cat}</p>
      <p>{objet.type}</p>
      <p>{objet.description}</p>
      <h3>{objet.price} DH</h3>
    </div>
  );
}
