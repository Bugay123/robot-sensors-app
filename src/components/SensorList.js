import React from 'react';
import SensorControl from './SensorControl';

function SensorList({ sensors }) {
  return (
    <div>
      {sensors.map(sensor => (
        <SensorControl key={sensor.id} sensor={sensor} />
      ))}
    </div>
  );
}

export default SensorList;
