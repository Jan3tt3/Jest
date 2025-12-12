const add=(a,b)=>{
    return a+b;
};

const namesToUpper= (names) =>{
    return names.map(name =>name.toUpperCase())
};

module.exports ={add, namesToUpper};