//FORMAT NAME
function formatName(firstName,lastName) { 
    const f = firstName.trim()
    const l = lastName.trim().toUpperCase()
    const formattedFirst = 
    f.charAt(0).toUpperCase() + f.slice(1).toLowerCase()
    return l + ", " + formattedFirst
}
console.log(formatName("sinon","esebanmhen"))