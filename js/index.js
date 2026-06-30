
var userNameInput = document.getElementById('userName');
var userEmailInput = document.getElementById('userEmail');
var userPasswordInput = document.getElementById('userPassword');
var signUpBtn = document.getElementById('signUpBtn');

var userEmailInputLogin = document.getElementById('userEmailLogin');
var userPasswordInputLogin = document.getElementById('userPasswordLogin');
var loginBtn = document.getElementById('loginBtn');

var userContainer;
if(localStorage.getItem("users") == null){
    userContainer = [];
} else {
    userContainer = JSON.parse(localStorage.getItem('users'));
    if(document.getElementById('rowData')) displayUsers();
}

if(signUpBtn){
    signUpBtn.addEventListener('click', function(){
        signUp();
    });
}


function clearForm(){
    userNameInput.value = '';
    userEmailInput.value = '';
    userPasswordInput.value = '';
}
function signUp(){
    
    var user = {
        code: userNameInput.value,
        email: userEmailInput.value,
        password: userPasswordInput.value
    }
var found = false;
var term3 = userEmailInput.value;
for (var i = 0; i < userContainer.length; i++) {
    if (userContainer[i].email.toLowerCase() === term3.toLowerCase()) {
        cartona2 = `<div class="w-100 text-center">
            <h3 class="h5 required-message">email already exists</h3>
        </div>`;
        if(document.getElementById('rowData')){
        document.getElementById('rowData').innerHTML = cartona2;}
        found = true;
        break;
    }
}
if (!found) {
    userContainer.push(user);
    localStorage.setItem('users', JSON.stringify(userContainer));
    displayUsers();
    clearForm();
}
}
function displayUsers(){
    var message = `<div class="w-100 text-center">
                <div class="user">
                    <h3 class="h5 success-message"> Success</h3>
                </div>
            </div>`;
    
    if(document.getElementById('rowData')){
        document.getElementById('rowData').innerHTML = message;
    }
}

if(userNameInput){
    userNameInput.addEventListener('keydown', function(){
        validateUserName();
    });
}

function validateUserName(){
    var regex = /^[A-Z][a-z]{2,8}$/;
    var myStr = userNameInput.value;

    if(!regex.test(myStr) && document.getElementById('rowData')){
        var message = `<div class="w-100 text-center">
                <div class="user">
                    <h3 class="h5 required-message"> All inputs is required </h3>
                </div>
            </div>`;
        document.getElementById('rowData').innerHTML = message;
    }
}

if(loginBtn){
    loginBtn.addEventListener('click', function(){
        searchUsers();
    });
}



/*


function signUp(){
    var user = {
        code: userNameInput.value,
        email: userEmailInput.value,
        password: userPasswordInput.value
    }
        var term3 = userEmailInput.value;
        var cartona2 = ``;
        

    for (var i=0; i<userContainer.length;i++){
        if(userContainer[i].email.toLowerCase().includes(term3.toLowerCase())){   
             cartona2 = `<div class="w-100 text-center">
                <div class="user">
                    <h3 class="h5 required-message"> email already exists</h3>
                </div>
            </div>`;
            
            break;
        }
        else{
            userContainer.push(user);
            displayUsers();
            localStorage.setItem('users', JSON.stringify(userContainer));
            clearForm();  
        }
    
    } 
    document.getElementById('rowData').innerHTML = cartona2;

    
}
*/


/*
function searchUsers(){
    var term = userEmailInputLogin.value;
    var cartona = '';
    for(var i = 0; i < userContainer.length; i++){
        if(userContainer[i].email.toLowerCase().includes(term.toLowerCase())){
            cartona = `<div class="w-100 text-center">
                <div class="checked">
                    <p>Welcome ${userEmailInputLogin.value}</p>
                </div>
            </div>`;
        }
    }
    if(document.getElementById('signIn_message')){
        document.getElementById('signIn_message').innerHTML = cartona;
    }
}

*/


/*
// في كلا الملفين
var userContainer = JSON.parse(localStorage.getItem("users")) || [];

var userNameInput=document.getElementById('userName');
var userEmailInput=document.getElementById('userEmail');
var userPasswordInput=document.getElementById('userPassword');
var signUpBtn=document.getElementById('signUpBtn');


var userContainer;
if(localStorage.getItem("users") == null){
    userContainer=[];
}
else{
    userContainer=JSON.parse(localStorage.getItem('users'));
    displayUsers();
}

var myFirstElement = document.getElementById('signUpBtn');

myFirstElement.addEventListener('click',function(){
    signUp();
});

function signUp(){
    var user={code:userNameInput.value,
        email:userEmailInput.value,
        password:userPasswordInput.value
    }
    userContainer.push(user);
    displayUsers();
    localStorage.setItem('users',JSON.stringify(userContainer));
    clearForm();    
}

function clearForm(){
    userNameInput.value=null;
    userEmailInput.value=null;
    userPasswordInput.value=null;
}

function displayUsers(){
    var message=`<div class="col-md-2 col-sm-6">
                <div class="user">
                    <h3 class="h5"> Success</h3>
                </div>
            </div>`;
    
    if(document.getElementById('rowData')){
        document.getElementById('rowData').innerHTML=message;
    }
}

/*
function displayUsers(){
    var message=`<div class="col-md-2 col-sm-6">
                <div class="user">
                    <h3 class="h5"> Success</h3>
                </div>
            </div>`;
    
    document.getElementById('rowData').innerHTML=message;
}


var mySecondElements = document.getElementById('userName');

mySecondElements.addEventListener('keydown',function(){
    validateUserName();
});
function validateUserName(){
    var regex = /^[A-Z][a-z]{2,8}$/;
    var myStr = userNameInput.value;

    if(regex.test(myStr) == true)
    {
        console.log('match');
    }
    else
    {
        var message=`<div class="col-md-2 col-sm-6">
                <div class="user">
                    <h3 class="h5"> All inputs is required </h3>
                </div>
            </div>`;
    
    document.getElementById('rowData').innerHTML=message;
    }
}


here
*/


//for Login page 

/*
var checkElement = document.getElementById('loginBtn');

checkElement.addEventListener('click',function(){
    searchUsers();
});

function searchUsers(){
    var term = userEmailInput.files ;
    var cartona=``;
        if(userContainer[i].email.toLowerCase().includes(term.toLowerCase()) == true ){
            var cartona=`<div class="col-md-2 col-sm-6">
                <div class="checked">
                    <p>Welcome ${userNameInput}</p>
                </div>
            </div>`;
             
        }
    document.getElementById('signIn_message').innerHTML=cartona;
   

}
*/