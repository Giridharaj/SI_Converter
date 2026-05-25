const pressureFactors={
    Pa:1,
    kPa:1000,
    bar:100000,
    atm:101325
};

export function convertPressure(value,from,to){
    const pascal=value*pressureFactors[from];
    return pascal/pressureFactors[to];
}