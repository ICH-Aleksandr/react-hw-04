import styles from "./App.module.css";
import { useState } from "react";
import CitySelector from "./components/citySelector";
import CityCard from "./components/cityCard";

export default function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div className={styles.container}>
      <h1>City Cards</h1>
      <CitySelector
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
      />
      {selectedCity && <CityCard city={selectedCity} />}
    </div>
  );
}
