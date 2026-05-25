import React, { useState } from 'react';
import { convert, thermoData } from '../../utils/thermoLogic';

export const Converter = ({ type }) => {
    const [val, setVal] = useState(0);

    const [from, setFrom] = useState(Object.keys(thermoData[type].units)[0]);
    const [to, setTo] = useState(Object.keys(thermoData[type].units)[1]);

    // Reset units when type changes

    const result = convert(val, from, to, type);

    return (
        <div className="converter-card">
            <h3>{type.toUpperCase()} Converter</h3>
            <input type="number" value={val} onChange={(e) => setVal(e.target.value)} />
            
            <select value={from} onChange={(e) => setFrom(e.target.value)}>
                {Object.keys(thermoData[type].units).map(u=><option key={u}>{u}</option>)}
            </select>
            
            <span> to </span>
            
            <select value={to} onChange={(e) => setTo(e.target.value)}>
                {Object.keys(thermoData[type].units).map(u=><option key={u}>{u}</option>)}
            </select>
            
            <p>Result: {result.toFixed(4)}</p>
        </div>
    );
}