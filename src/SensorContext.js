import React, { createContext, useState } from 'react';

export const SensorContext = createContext();

export const SensorProvider = ({ children }) => {
  const [sensors, setSensors] = useState([
    { id: 1, name: 'Temperature', value: 0, history: [], min: 0, max: 100 },
    { id: 2, name: 'Humidity', value: 0, history: [], min: 0, max: 100 },
    { id: 3, name: 'Speed', value: 0, history: [], min: 0, max: 50 },
  ]);

  return (
    <SensorContext.Provider value={{ sensors, setSensors }}>
      {children}
    </SensorContext.Provider>
  );
};
