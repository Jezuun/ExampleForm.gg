
var emailRegex = /^.+@.+(\.com|\.ca)$/;


var phoneRegex = /^\d{3}-\d{3}-\d{4}$/;


var passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;


$(document).ready(function () {

 

    function showMessage(messageText, colorClass) {
        $("#message")
            .removeClass("green red")      
            .addClass(colorClass)          
            .text(messageText)
            .show();
    }



    function isEmailValid(emailText) {
        return emailRegex.test(emailText);
    }

    function isPhoneValid(phoneText) {
        return phoneRegex.test(phoneText);
    }

    function isPasswordStrong(passwordText) {
        return passwordRegex.test(passwordText);
    }



    $("#registerForm").submit(function (event) {

       
        event.preventDefault();

        
        let fullnameValue = $("#fullname").val();
        let emailValue = $("#email").val();
        let phoneValue = $("#phone").val();
        let usernameValue = $("#username").val();
        let passwordValue = $("#password").val();

       

        if (!isEmailValid(emailValue)) {
            showMessage("Invalid Email", "red");
            return;
        }
        showMessage("Valid Email", "green");

        if (!isPhoneValid(phoneValue)) {
            showMessage("Invalid Phone Number", "red");
            return;
        }
        showMessage("Valid Phone Number", "green");

        if (!isPasswordStrong(passwordValue)) {
            showMessage("Weak Password", "red");
            return;
        }
        showMessage("Strong Password", "green");

  
        let formData = {
            fullname: fullnameValue,
            email: emailValue,
            phone: phoneValue,
            username: usernameValue,
            password: passwordValue
        };


        $.post("submit.php", formData, function (serverResponse) {
            showMessage("Registration Successful", "green");
        })
        .fail(function () {
            showMessage("Registration Failed", "red");
        });

    });



    function loadUsers() {

        $.ajax({

            url: "users.json",
            dataType: "json",

       
            success: function (usersList) {

                $("#results").empty();

                usersList.forEach(function (user) {

                    $("#results").append(
                        "<div>" +
                        user.name +
                        " - " +
                        user.email +
                        "</div>"
                    );

                });

                $("#status").text("Data loaded successfully");

            },

          
            error: function () {
                $("#status").text("Error loading data");
            }

        });

    }


    loadUsers();



    $("#search").keyup(function () {

       
        let searchText = $(this).val().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        let searchRegex = new RegExp(searchText, "i");

        $.getJSON("users.json", function (usersList) {

            $("#results").empty();

            usersList.forEach(function (user) {

                
                if (searchRegex.test(user.name)) {

                    $("#results").append(
                        "<div>" +
                        user.name +
                        " - " +
                        user.email +
                        "</div>"
                    );

                }

            });

        }).fail(function () {
        
            $("#status").text("Error loading data");
        });

    });

});
