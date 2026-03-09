const courses = [
{code:"WDD 130", credits:2, subject:"WDD", completed:true},
{code:"WDD 131", credits:2, subject:"WDD", completed:true},
{code:"WDD 231", credits:3, subject:"WDD", completed:false},
{code:"CSE 111", credits:2, subject:"CSE", completed:true},
{code:"CSE 210", credits:2, subject:"CSE", completed:false}
];

const courseContainer = document.querySelector("#courses");
const creditsDisplay = document.querySelector("#credits");

function displayCourses(courseList){

courseContainer.innerHTML = "";

courseList.forEach(course => {

let div = document.createElement("div");
div.classList.add("course");

if(course.completed){
div.classList.add("completed");
}

div.textContent = `${course.code} (${course.credits} credits)`;

courseContainer.appendChild(div);

});

const totalCredits = courseList.reduce((sum, course)=>sum + course.credits,0);

creditsDisplay.textContent = `Total Credits: ${totalCredits}`;

}

displayCourses(courses);

document.querySelector("#all").addEventListener("click", ()=>displayCourses(courses));

document.querySelector("#wdd").addEventListener("click", ()=>{
displayCourses(courses.filter(course => course.subject === "WDD"));
});

document.querySelector("#cse").addEventListener("click", ()=>{
displayCourses(courses.filter(course => course.subject === "CSE"));
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelector("#modified").textContent = document.lastModified;