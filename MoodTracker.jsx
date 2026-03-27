import React, { useState } from "react";

function MoodTracker() {
  const [mood, setMood] = useState("😊 Happy");

  const changeMood = (newMood) => {
    setMood(newMood);
  };

  return (
    <div style={styles.container}>
      <h1>Mood Tracker</h1>

      <h2>Your Mood: {mood}</h2>

      <div style={styles.buttonContainer}>
        <button onClick={() => changeMood("😊 Happy")} style={styles.button}>
          Happy
        </button>

        <button onClick={() => changeMood("😢 Sad")} style={styles.button}>
          Sad
        </button>

        <button onClick={() => changeMood("😡 Angry")} style={styles.button}>
          Angry
        </button>

        <button onClick={() => changeMood("😴 Tired")} style={styles.button}>
          Tired
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  },
  buttonContainer: {
    marginTop: "20px",
  },
  button: {
    margin: "10px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default MoodTracker;
