'use client';

import { useState, useEffect } from "react";
import styles from "./page.module.css";

class Rocket {
  id: number
  rocket_id: number
  rocket_name: string
  description: string

  constructor(id: number, rocketId: number, rocketName: string, description: string = "") {
    this.id = id;
    this.rocket_id = rocketId;
    this.rocket_name = rocketName;
    this.description = description;
  }
}

function Summary({rocket}) {
  if (!rocket) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Cargando...</h1>
      </div>
    );
  } else {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Rocket Summary</h1>
        <p className={styles.description}>ID: {rocket.id}</p>
        <p className={styles.description}>Rocket ID: {rocket.rocket_id}</p>
        <p className={styles.description}>Rocket Name: {rocket.rocket_name}</p>
        <p className={styles.description}>Description: {rocket.description}</p>
      </div>
    );
  }
}



export default function Home() {
  const [rocket, setRocket] = useState<Rocket | null>(null);
  
  useEffect(() => {
    const fetchRocket = async () => {
      try {
        const response = await fetch('https://api.spacexdata.com/v3/rockets');
        if (!response.ok) {
          throw new Error(`Network response was ${response.statusText}`);
        }

        const data = await response.json();

        if (data && data.length > 0) {
          const firstRocket = data[0];
          const rocketData = new Rocket(firstRocket.id, firstRocket.rocket_id, firstRocket.rocket_name, firstRocket.description);
          setRocket(rocketData);
        }
      } catch (error) {
        console.error('There has been a problem with your fetch operation:', error);
      }
    };

    fetchRocket();
  }, []);

  return (
    <Summary rocket={rocket}></Summary>
  );
}
