import { useCountUp } from '../../hooks/useReveal.js';

export default function Stats() {
  const domains = useCountUp(8);
  const platforms = useCountUp(3);
  const custom = useCountUp(100);
  return (
    <section className="stats">
      <div className="wrap sg fu" style={{ '--d': '.7s' }}>
        <div className="st">
          <b>{domains}</b>
          <span>
            Domaines
            <br />
            d’expertise
          </span>
        </div>
        <div className="st">
          <b>{platforms}</b>
          <span>
            Plateformes
            <br />
            Web · iOS · Android
          </span>
        </div>
        <div className="st">
          {/* À remplacer par votre vrai nombre de projets */}
          <b>[XX]+</b>
          <span>
            Projets
            <br />
            livrés
          </span>
        </div>
        <div className="st">
          <b>{custom}%</b>
          <span>
            Solutions
            <br />
            sur mesure
          </span>
        </div>
      </div>
    </section>
  );
}
