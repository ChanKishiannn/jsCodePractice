const form = document.getElementById("myForm");

form.addEventListener("submit", function(event){
    event.preventDefault();

    let firstName = document.getElementById("fname").value;
    let lastName = document.getElementById("lname").value;

    alert("Welcome " + firstName + " " + lastName);
});
