//OBJECT
const myProfile = { 
    name: "Sinon", 
    age: 20, 
    country: "Nigeria", 
    hobbies: "coding, watching movies and designing"
}
function displayProfile(person) {
    return person.name + " is " + person.age + " years old from " + person.country + " and loves " + person.hobbies
    }
console.log(displayProfile(myProfile))