const conversionFactors={
    pressure:{Pa:1,kPa:1000,bar:100000,atm:101325,psi:6894.76},
    energy:{J:1,kJ:1000,cal:4.184,kcal:4184,Btu:1055.06},
    entropy:{"J/K":1,"kJ/K":1000,"Btu/R":1899.1},
    enthalpy:{"J/Kg":1,"kJ/kg":1000,"Btu/lb":2326}
};
export const convert=(value,from,to,category)=>{
    const numValue=parseFloat(value);
    if(isNaN(numValue))
        return null;
    if(category==='temperature'){
        let kelvin=numValue;
        if(from==='°C')
            kelvin=numValue+273.15;
        if(from==='°F')
            kelvin=(numValue-32)*(5/9)+273.15;
        if(kelvin<0)
            throw new Error("Temperature cannot be below absolute zero (0 K).");
        if(to==='°C')
            return kelvin-273.15;
        if(to==='°F')
            return (kelvin-273.15)*(9/5)+32;
        return kelvin;
    }
    const baseValue=numValue*conversionFactors[category][from];
    return baseValue/conversionFactors[category][to];
};
export const getUnitsForCategory=(category)=>{
    if(category==='temperature')
        return ['K','°C','°F']
    return Object.keys(conversionFactors[category]);
};