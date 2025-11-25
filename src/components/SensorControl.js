import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

function SensorControl({ sensor }) {
  const [value, setValue] = useState(sensor.value);

  const handleChange = (e) => {
    setValue(Number(e.target.value));
  };

  return (
    <div style={{ marginBottom: '40px', border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
      <h3>{sensor.name}</h3>
      <input 
        type="number" 
        value={value} 
        onChange={handleChange} 
        style={{ width: '60px', marginRight: '10px' }}
      />
      <span> Current: {value}</span>

      <div style={{ width: '100%', height: 200, marginTop: '20px' }}>
        <ResponsiveContainer>
          <LineChart data={sensor.history}>
            <CartesianGrid stroke="#f5f5f5" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#ff7300" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SensorControl;
