
//Results
let results = document.querySelector(".results")
let res = document.querySelector(".res")
res.addEventListener("click" , function(){
    students.style.display="none"
    homepage.style.display="none"
    dashboard.style.display="none"
    courses.style.display="none"
    results.style.display="block"


})
 

// dashboard
let dashboard = document.querySelector(".dashboard")
let dash = document.querySelector(".dash")
let totalstudents = document.querySelector("#totalstudents")
let totalteachers = document.querySelector("#totalteachers")
let totalcourses = document.querySelector("#totalcourses")


dash.addEventListener("click" , function(){
    students.style.display="none"
    homepage.style.display="none"
    results.style.display="none"
    courses.style.display="none"
    dashboard.style.display="block"


    
})


// student
let stu = document.querySelector(".stu")
let students = document.querySelector(".students")
let btn = document.querySelector(".btn")
let tab = document.querySelector(".tab")
let homepage = document.querySelector(".homepage")

stu.addEventListener("click" , function(){
    homepage.style.display= "none";
    students.style.display= "block";
    results.style.display="none"
    courses.style.display="none"
    dashboard.style.display="none"
    


})

btn.addEventListener("click" , function(){

     if(document.querySelector(".addstd")){
        return;
     }

     let form = document.createElement("form")
     form.className = "addstd";
     
    form.innerHTML=`
    <input type ="text" placeholder="Name">
    <br>
    <br>
    <input type ="number" placeholder="Age">
    <br>
    <br>
    <input type ="number" placeholder="phone">
    <br>
    <br>
    <input type ="email" placeholder="Email">
    <br>
    <br>
    <input type ="text" placeholder="Course">
    <br>
    <br>
    <input type ="text" placeholder="City">
    <br>
    <br>
    <input type ="submit" value="Save data">`

    btn.after(form);


   form.addEventListener("submit", function(event) {
    event.preventDefault();

    let Name = form.querySelector(`input[placeholder="Name"]`);
    let Age = form.querySelector(`input[placeholder="Age"]`);
    let phone = form.querySelector(`input[placeholder="phone"]`);
    let Email = form.querySelector(`input[placeholder="Email"]`);
    let Course = form.querySelector(`input[placeholder="Course"]`);
    let City = form.querySelector(`input[placeholder="City"]`);

    let row = document.createElement("tr")
    row.innerHTML=
    `<td> ${Name.value} </td>
     <td> ${Age.value} </td>
     <td> ${phone.value} </td>
     <td> ${Email.value} </td>
     <td> ${Course.value} </td>
     <td> ${City.value} </td>`

     tab.appendChild(row)
     form.remove()


    

 })
}) 
//Courses
let courses = document.querySelector(".courses")
let cor = document.querySelector(".cor")
cor.addEventListener("click" , function(){
    students.style.display="none"
    homepage.style.display="none"
    dashboard.style.display="none"
    results.style.display="none"
    courses.style.display="block"


})
let totalStudents = document.querySelector("#totalstudents");

function updateStudentsCount() {
    let count = tab.querySelectorAll("tr").length - 1;
    totalStudents.textContent = count;
}

updateStudentsCount();


