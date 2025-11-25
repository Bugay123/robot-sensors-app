import React, { useContext } from 'react';
import { SensorContext } from '../SensorContext';

function Settings() {
  const { sensors, setSensors } = useContext(SensorContext);

  const handleChange = (id, field, value) => {
    setSensors(prev =>
      prev.map(sensor =>
        sensor.id === id ? { ...sensor, [field]: field === 'name' ? value : Number(value) } : sensor
      )
    );
  };

  return (
    <div>
      <h1>Sensor Settings</h1>
      {sensors.map(sensor => (
        <div key={sensor.id} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
          <label>
            Name: 
            <input
              type="text"
              value={sensor.name}
              onChange={(e) => handleChange(sensor.id, 'name', e.target.value)}
              style={{ marginLeft: '10px' }}
            />
          </label>
          <br />
          <label>
            Min Value: 
            <input
              type="number"
              value={sensor.min}
              onChange={(e) => handleChange(sensor.id, 'min', e.target.value)}
              style={{ marginLeft: '10px', width: '60px' }}
            />
          </label>
          <br />
          <label>
            Max Value: 
            <input
              type="number"
              value={sensor.max}
              onChange={(e) => handleChange(sensor.id, 'max', e.target.value)}
              style={{ marginLeft: '10px', width: '60px' }}
            />
          </label>
        </div>
      ))}
    </div>
  );
}

export default Settings;
