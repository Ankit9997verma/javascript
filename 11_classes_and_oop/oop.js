//1 object crateion
const user={

    //propertirs 
    username:"ankit",
    logincount:9,
    signefin: true,

    getuserdetails: function(){
      // console.log("got the user details !");
       // console.log(`${this.username}`);
       // console.log(this);
        /* output {
  username: 'ankit',
  logincount: 9,
  signefin: true,
  getuserdetails: [Function: getuserdetails]
} */
    }    
}
//console.log(user.username);
//console.log(user.getuserdetails());
//console.log(this) // output:- {}

// we need to tell which parameter i need to add this method it is used for the discussion on current context .

// this used for current context .......

//?const promiseOne = new Promise()
//?const date = new Date()


// 2 passon through this code 
function User(username,loginCount , isLoggedIn){
    this.username=username  ;
    this.loginCount=loginCount;
    this.isLoggedIn=isLoggedIn;

    return this // doesnt need to write because internally present 
}
// const userOne = User("ankit", 12, true )
// const userTwo = User("verma",122, false)
// the above line override the previous data !!!
// thata why in the last video of promise we are using new keyword ....
const userOne = new User("ankit", 12, true )// use new keyword 
const userTwo = new User("verma",122, false)
console.log(userOne);