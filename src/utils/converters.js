export function convert_Temp(value,from,to){
    let kelvin;
    switch(from){
        case 'C':
            kelvin=value+273.15;
            break;
        case 'F':
            kelvin=((value-32)*5)/9+273.15;
            break;
        case 'K':
            kelvin=value;
            break;
        default:
            throw new Error('Invalid temperature unit');
    }
    switch(to){
        case 'C':
            return kelvin-273.15;
        case 'F':
            return ((kelvin-273.15)*9)/5+32;
        case 'K':
            return kelvin;
        default:
            throw new Error('Invalid target unit');
    }
}