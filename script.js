// Register
function register(){
 let name=nameInput();
 let email=emailInput();
 let pass=passInput();
 let users=JSON.parse(localStorage.getItem("users"))||[];
 users.push({name,email,pass});
 localStorage.setItem("users",JSON.stringify(users));
 alert("Registration successful");
 location="index.html";
}

// Login
function login(){
 let email=emailInput();
 let pass=passInput();
 let users=JSON.parse(localStorage.getItem("users"))||[];
 let user=users.find(u=>u.email===email && u.pass===pass);
 if(user){
  localStorage.setItem("user",user.name);
  location="dashboard.html";
 }else alert("Invalid login");
}

// Dashboard
if(document.getElementById("welcome")){
 let user=localStorage.getItem("user");
 if(!user) location="index.html";
 document.getElementById("welcome").innerText="Welcome, "+user;
}

// Enroll
function enroll(course){
 localStorage.setItem("course",course);
 location="course.html";
}

// Course
if(document.getElementById("courseTitle")){
 document.getElementById("courseTitle").innerText=
  localStorage.getItem("course");
}

// Quiz
function submitQuiz(){
 let ans=document.getElementById("answer").value.toLowerCase();
 if(ans.includes("hypertext")){
  localStorage.setItem("studentName",localStorage.getItem("user"));
  localStorage.setItem("completedCourse",localStorage.getItem("course"));
  location="certificate.html";
 }else alert("Incorrect. Try again.");
}

// Logout
function logout(){
 localStorage.clear();
 location="index.html";
}

// Helpers
function nameInput(){return document.getElementById("name").value}
function emailInput(){return document.getElementById("email").value}
function passInput(){return document.getElementById("password").value}
