$('#dark-toggle').on('click',function(){
    $('body').toggleClass("dark-mode");
    if ($('body').hasClass("dark-mode")) 
    {
        $('#dark-toggle').text('☀️');
    } 
    else {
        $('#dark-toggle').text('🌙');
    }
})

const loginemail = $('#loginemail');
const loginpassword = $('#loginpassword');
const loginbtn = $('#loginbtn');

const API = "http://localhost:3000/users";

async function validate(e)
{
    e.preventDefault();

    const loginemail_pattern = /^[a-zA-Z\d]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
    const loginpassword_pattern = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@#$%&.])[A-Za-z\d@#$%&.]{6,15}$/;

    let loginemail_tested = loginemail_pattern.test(loginemail.val());

    if(loginemail.val() == "" || loginpassword.val() == "")
    {
        toastr.error("Enter Some Value", "Login Failed");
    }
    else
    {
    if(!loginemail_tested)
    {
        toastr.error("Invalid Email", "Login Failed");
    }

    let loginpassword_tested = loginpassword_pattern.test(loginpassword.val());

    if(!loginpassword_tested)
    {
        toastr.error("Invalid Password", "Login Failed");
    }
    }

    const response = await fetch(API);
    const user = await response.json();
    console.log(user);
    let validuser = false;

     user.forEach(element =>{
        if(element.email == loginemail.val() && element.password == loginpassword.val())
        {
            const userDetails = {
                Userid : element.id,
                Name : element.name
            }
            validuser = true;
            localStorage.setItem(
                "Userdetail",
                JSON.stringify(userDetails)
            );
        }
    });

    if(validuser)
    {
        toastr.success("Login Successful");
        setTimeout(() => {
            window.location.href = "Main.html";
        }, 3200);
    }
    else
    {
        toastr.error("Invalid Email or Password", "Login Failed");
    }
    console.log(user[0].name)

    // toastr.success("lOG IN   Successful");   
}

toastr.options = {
    "closeButton": true,
    "progressBar": true,
    "positionClass": "toast-bottom-right",
    "timeOut": "3000"
};

loginbtn.on('click',validate);

const signinname = $('#signinname');
const signinemail = $('#signinemail');
const signinpassword = $('#signinpassword');
const signincfnpassword = $('#signincfnpassword');
const signindob = $('#signindob');
const signinaddress = $('#signinaddress');
const signinbtn = $('#signinbtn');

async function signinValidate(e)
{
    e.preventDefault();

    const name_pattern = /^[A-Za-z ]{3,}$/;
    const email_pattern = /^[a-zA-Z\d._%+-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/;
    const password_pattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@#$%&.])[A-Za-z\d@#$%&.]{6,15}$/;

    const name = signinname.val().trim();
    const email = signinemail.val().trim();
    const password = signinpassword.val().trim();
    const cfnpassword = signincfnpassword.val().trim();
    const dob = signindob.val();
    const gender = $('input[name="gender"]:checked').val();
    const address = signinaddress.val().trim();

    if(
        name == "" ||
        email == "" ||
        password == "" ||
        cfnpassword == "" ||
        dob == "" ||
        address == ""
    )
    {
        toastr.error("All Fields Are Required");
        return;
    }

    if(!name_pattern.test(name))
    {
        toastr.error("Invalid Name");
        return;
    }

    if(!email_pattern.test(email))
    {
        toastr.error("Invalid Email");
        return;
    }

    if(!password_pattern.test(password))
    {
        toastr.error("Weak Password");
        return;
    }

    if(password !== cfnpassword)
    {
        toastr.error("Passwords Do Not Match");
        return;
    }

    if(!gender)
    {
        toastr.error("Select Gender");
        return;
    }

    if(address.length < 10)
    {
        toastr.error("Address Too Short");
        return;
    }

    const user = {
        name : name,
        email : email,
        password : password,
        dob : dob,
        gender : gender,
        address : address
    }

    try
    {
        let alreadyExists = false;
        const response_user = await fetch(API) 
        const Ex_user = await response_user.json();

        Ex_user.forEach(element => {
            if(email == element.email)
            {
                alreadyExists = true;
            }
        });
        if(alreadyExists){
            toastr.error("User Already Exist Please Try Log In")
        }
        else
        {
            const response = await fetch(API,{
            method : "POST",
            headers : {
                "content-type" : "application/json"
            },
            body : JSON.stringify(user)
        })
        }
    }
    catch(error)
    {
        toastr.error(error);
        console.log(error)
    }

    // let users = JSON.parse(localStorage.getItem("users")) || [];

    // let alreadyExists = users.find( 
    // element => element.email === email
    // );
    // if(alreadyExists)
    // {
    //     toastr.error("Email Already Registered");
    //     return;
    // }

    // users.push(userdata);
    // localStorage.setItem("users", JSON.stringify(users));
    // toastr.success("Registration Successful");

}

signinbtn.on('click', signinValidate);
