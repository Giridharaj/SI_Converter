export function validateInput(value){
    if(value===""){
        return "Input cannot be empty";
    }
    if(isNaN(value)){
        return "Only numeric values allowed"
    }
    return "";
}