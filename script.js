var copyBnt=document.getElementById('copy');

function getPassword() {
    var chars="0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    var getPasswordlength=16;
    var getPassword = "" ;
     for ( let i= 0; i<getPasswordlength; i++) {
        let rendomNumber =Math.floor(Math.random() * chars.

       length )
       password +=chars.substring(rendomNumber ,

      rendomNumber+1 )
      document.getElementById('password').value=
       password;
     }


    }