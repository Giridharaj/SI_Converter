import {useState} from 'react';
import { ConverterInput } from './components/ConverterInput';
import { UnitPicker } from './components/UnitPicker';
import { ResultDisplay } from './components/ResultDisplay';
import { HistoryList } from './components/HistoryList';

import { convert_Temp } from './utils/converters';
// !Styles
import './App.css';

function App(){
  const [value,setValue]=useState('');
  const [fromUnit,setFromUnit]=useState('C');
  const [toUnit,setToUnit]=useState('K');
  const [result,setResult]=useState('');
  const [history,setHistory]=useState([]);
  const [error,setError]=useState('');

  const handleConvert=()=>{
    setError('');
    
    if (!value || value.trim() === '') {
      setError('Please enter a value to convert');
      return;
    }
    
    const numValue = Number(value);
    if (isNaN(numValue)) {
      setError('Please enter a valid number');
      return;
    }
    
    const output=convert_Temp(
      numValue,
      fromUnit,
      toUnit
    );
    
    if (isNaN(output)) {
      setError('Invalid conversion');
      return;
    }
    
    setResult(output.toFixed(3));
    setHistory((prev)=>[
      `${value} ${fromUnit} -> ${output.toFixed(3)} ${toUnit}`,
      ...prev.slice(0,9)
    ]);
  };

  const handleSwapUnits=()=>{
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handleClearHistory=()=>{
    setHistory([]);
  };

  const handleKeyPress=(e)=>{
    if (e.key === 'Enter') {
      handleConvert();
    }
  };
  return (
    <div className="app">
      <div className="backgroundGlow"></div>
      <div className="container">
          <div className="title">
            <h1>Thermodynamics Unit Converter</h1>
          </div>
          <div className="input">
            <ConverterInput value={value} onChange={setValue} error={error} onKeyPress={handleKeyPress}/>
          </div>

          <div className="layout">
              <UnitPicker
                units={['C','F','K']}
                selected={fromUnit}
                onChange={setFromUnit}
                label="From"
              />

              <button onClick={handleSwapUnits} className='swapBtn'>
                ⇄
              </button>

              <UnitPicker
                units={['C','F','K']}
                selected={toUnit}
                onChange={setToUnit}
                label="To"
              />
          
              <div className="converterCard">
                <button onClick={handleConvert} className='convertBtn'>
                  Convert
                </button>
              </div>
              <br/>
              <ResultDisplay result={result} />
              <div className="historyCard">
                  <div className="historyHeader">
                    <h3>Recent Conversions</h3>
                    {history.length > 0 && (
                      <button onClick={handleClearHistory} className='clearBtn'>
                        Clear
                      </button>
                    )}
                  </div>
                  <HistoryList history={history} />
              </div>

          </div>
      </div>
    </div>
  );
}

export default App;