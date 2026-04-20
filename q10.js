//SUMMARIZE STUDENTS
function gradeScore(score) {
    if (score >= 70) return "A"
    else if (score >= 60) return "B"
    else if (score >= 50) return "C"
    else if (score >= 40) return "D"
    else return "F"
    }
function summarizeStudent(students) {
    return students.map(s=> s.name + " scored " + s.score + " - Grade " + gradeScore(s.score))
}
const students = [{name: "Amara", score: 88}, {name: "John", score: 65}]
console.log(summarizeStudent(students))