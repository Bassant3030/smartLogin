var userContainer = JSON.parse(localStorage.getItem("users")) || [];


function displayUsers(){
    var savedIndex = localStorage.getItem('currentUserIndex');
    var message = `<div class="w-100 text-center">
                <div class="home-message">
                    <h3> Welcome ${userContainer[savedIndex].code} </h3>
                </div>
            </div>`;
    
    if(document.getElementById('home')){
        document.getElementById('home').innerHTML = message;
    }
}

displayUsers();



var logoutElement = document.getElementById('logoutBtn');

logoutElement.addEventListener('click',function(){
    Logout();
});

function Logout(){
    window.location.href = "index.html";  
}

