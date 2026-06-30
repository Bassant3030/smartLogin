// في كلا الملفين
var userContainer = JSON.parse(localStorage.getItem("users")) || [];

//for login page
var userEmailInputLogin =document.getElementById('userEmailLogin');
var userPasswordInputLogin =document.getElementById('userPasswordLogin');
var loginBtn =document.getElementById('loginBtn');


var checkElement = document.getElementById('loginBtn');

checkElement.addEventListener('click',function(){
    searchUsers();
});

function searchUsers(){
    var term1 = userEmailInputLogin.value;
    var term2 = userPasswordInputLogin.value;
    var cartona = ``;
    var found = false;
    
    for (var i=0; i<userContainer.length;i++){
        if(userContainer[i].email.toLowerCase().includes(term1.toLowerCase()) && userContainer[i].password.toLowerCase().includes(term2.toLowerCase())){   
            localStorage.setItem('currentUserIndex', i);
            window.location.href = "home.html";
            found = true;
            break;
        }
    
    }
    
    if(!found){
        cartona = `<div class="w-100 text-center">
                <div class="user">
                    <h3 class="h5 required-message"> No email found</h3>
                </div>
            </div>`;
    }
    
    document.getElementById('signIn_message').innerHTML = cartona;
}


/*
function searchUsers(){
    var term = userEmailInputLogin.value ;
    var cartona=``;
    for (var i=0; i<userContainer.length;i++){
        if(userContainer[i].email.toLowerCase().includes(term.toLowerCase()) == true ){
            var cartona=`<div class="col-md-2 col-sm-6">
                <div class="checked">
                    <p>Welcome ${userEmailInputLogin}</p>
                </div>
            </div>`;
             
        }
    }
    
    document.getElementById('signIn_message').innerHTML=cartona;
   

}
*/