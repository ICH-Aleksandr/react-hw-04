import styles from "./styles.module.css";

export default function CityCard({ city }) {
  return (
    <div className={styles.cardContainer}>
      <img className={styles.image} src={city.imageUrl} alt={city.name} />

      <div className={styles.cardInfo}>
        <h2 className={styles.cardTitle}>{city.name}</h2>
        <p>{city.description}</p>
        <h3>Interesting facts about {city.name}</h3>
        <ul className={styles.list}>
          {city.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
