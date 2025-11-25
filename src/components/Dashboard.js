import React, { useContext, useEffect, useState } from 'react';
import SensorControl from './SensorControl';
import { SensorContext } from '../SensorContext';

function Dashboard() {
  const { sensors, setSensors } = useContext(SensorContext);

  useEffect(() => {
    const updateSensors = () => {
      setSensors(prevSensors =>
        prevSensors.map(sensor => {
          const newValue = Math.floor(Math.random() * (sensor.max - sensor.min + 1) + sensor.min);
          const newHistory = [...sensor.history, { time: new Date().toLocaleTimeString(), value: newValue }];
          if (newHistory.length > 10) newHistory.shift();
          return { ...sensor, value: newValue, history: newHistory };
        })
      );
    };

    updateSensors();
    const interval = setInterval(updateSensors, 3000);
    return () => clearInterval(interval);
  }, [setSensors]);

  return (
    <div>
      <h1>Robot Sensor Dashboard</h1>
      {sensors.map(sensor => (
        <SensorControl key={sensor.id} sensor={sensor} />
      ))}
    </div>
  );
}

export default Dashboard;
