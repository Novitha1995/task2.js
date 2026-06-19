let EmployeeName="Novitha";
const EmployeeID="STK3127";
const Department="developer";
let Salary=50000;
let IsPermanentEmployee=true;
console.log("EMPLOYEE DETAILS")
console.log("------------------------");

console.log(`Name  :  ${EmployeeName}`);
console.log(`ID  : ${EmployeeID}`);
console.log(`Department  : ${Department}`);
console.log(`Salary  : ${Salary}`);
console.log(`Permanent  : ${IsPermanentEmployee}`);


console.log("---------------------");

let Skills=["HTML","CSS","JavaScript","React","Git","Node.js"]
  
console.log("--------------------------");
console.log("SKILLS");
console.log(`First Skill : ${Skills [0]}`);
console.log(`Third Skill : ${Skills [3]}`);
console.log(`Last Skill : ${Skills[Skills.length-1]}`);
console.log(`Total Skill : ${Skills [0]}`);


console.log("------------------------------")
let company={
    companyName :  "Stackly",
    location :  "Omalur",
    employees: 100,
    technologies:["HTML","CSS","JavaScript","React","Git","Node.js"],
}

console.log("Company Object");
console.log(`companyName : ${company.companyName}`);
console.log(`location : ${company.location}`);
console.log(`employees :${company.employees}`);
console.log(`technologies : ${company.technologies[2]}`);
console.log("----------------------------");

let basicSalary=30000;
let bonus=5000;
let totalSalary = basicSalary + bonus;
let tax = totalSalary * 0.1;
let finalSalary = totalSalary-tax;

console.log("Salary Calculator");
console.log(`total salary : ${totalSalary}`);
console.log(`tax :${tax}`);
console.log(`finalSalary : ${finalSalary}`);
console.log("-------------------------");

let attendance = 92;
console.log("Attendance Checker");

(attendance>=75) ? console.log("Eligible for Exam"):console.log("Not eligible for Exam");
console.log("----------------------------");

let username = "admin";
let password = "12345";

console.log("Login Verification");


(username === "admin" && password ==="12345") ? console.log("Loging Successful"): console.log("Invalid Credentials");

console.log("-----------------------");

let productName = "Laptop";
let productPrice = "45000";
let quantity = "2";
let totalBill= productPrice*quantity ;

console.log("Product Billing");

console.log(`productName  : ${productName}`);
console.log(`productPrice : ${productPrice}`);
console.log(`quantity : ${quantity}`);
console.log(`totalBill : ${totalBill}` );
console.log("-----------------------");

let visitors = 100;

console.log("Increment & Decrement");

console.log(`visitors : ${++visitors}`);// initial amount 100 .use preIncrement 1+100=101.
console.log(`visitors : ${visitors++}`);// now visitors=101 and i use postincrement memory store 102 but display in 101.
console.log(`visitors : ${--visitors}`);// now visitors=101 and i use predecrement memory stored value(102-1=101) now visitors display in 101.
console.log(`visitors : ${visitors--}`);// now visitors=101 and i use postdecrement is 101 the reason is i not cl again so the visitors is 101.
console.log("------------------------------");

console.log("Comparison Checker");
console.log( 10 == "10"); // == check only the value so its true.
console.log( 10 === "10");// === check value and datatype so both are different so the condition is false.
console.log( 20 != "20");// != condition check opposite value for == so the condition is false.
console.log( 20 !== "20");// !== its also opposite value for === so the condition is true.
console.log( 5 < 10); // 10 is bigger amount so the condition is true.
console.log( 15 >= 20); // 15 is smallest amout for 20 so the condition is false.
console.log( 100 <= 100);// both amount is equal so the condition is true.
console.log("------------------------------");

var a=prompt("enter your Employee Name");
console.log(a);

var b=prompt("enter your Employee Age");
console.log(b);

employeeName="Novitha";
var c=confirm("Do you want to join our company ?");
(c===true) ? alert(`welcome  :${employeeName}`) : alert(`Thankyou`);
console.log("-----------------------------");


let EmployeeObject = {
    name1 : "Novitha",
    id1 : "emi3127",
    company1 : "Stackly IT",
    department1 : "Development",
    experience1 : 3,
    skills1 : ["JavaScript","SQL", "HTML", "CSS", "React",],
    salary1 : 40000,
    location1 : "Salem",
}   


let LoginUserName1 = "Novitha";
let password1 = "1234";

let loginstatus1 = (LoginUserName1 === EmployeeObject.name && pass === "1234") ? "Success" : "Failed";

let AttendancePercentage1 = 92;

let EligibilityStatus1 = (AttendancePercentage1 >= 75) ? "Eligible for Exam" : "Not Eligible for Exam";

let Bonus1 = 5000;
let TotalSalary1 = EmployeeObject.salary1 + Bonus1;

console.log("========================================");
console.log("EMPLOYEE PORTAL");
console.log("========================================");

console.log(`EmployeeName1 : ${EmployeeObject.name1}`);
console.log(`EmployeeID1: ${EmployeeObject.id1}`);
console.log(`Department1 : ${EmployeeObject.department1}`);   
console.log(`Experience1 : ${EmployeeObject.experience1} months`);
console.log(`Salary1 : ${EmployeeObject.salary1}`);
console.log(`Bonus1 : ${Bonus1}`);
console.log(`Total Salary1 : ${TotalSalary1}`);
console.log(`Skills1 : ${EmployeeObject.skills1}`);
console.log(`AttendancePercentage1 : ${AttendancePercentage1}%`);
console.log(`loginstatus1 : ${loginstatus1}`);
console.log(`EligibilityStatus1 : ${EligibilityStatus1}`);
console.log(`Company1 : ${EmployeeObject.company1}`);
console.log(`Location1 : ${EmployeeObject.location1}`);









 







