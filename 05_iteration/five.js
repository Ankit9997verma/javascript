const coding=["js", "ruby", "java", "py", "c++"];
// coding.forEach( function (val) {
//     console.log(val);
// })
/* 
coding.forEach((item) => {
    console.log(item);
}) */

//     function printme(item){
//         console.log(item);
//     }


// coding.forEach(printme);


// const arr=[1,2,3,4,5]
// for (const num of arr) {
//     console.log(num);
// }



// coding.forEach((item,index,arr)=>{
//     console.log(item,index,arr);
// })

const mycode=[
    {
        languagename:"js",
        languagefilename:"mdn"
    },{
        languagename:"c",
        languagefilename:"mdn"
    },
        {
        languagename:"python",
        languagefilename:"mdn"
        }
]

mycode.forEach((item)=>{
    //console.log(item);
    //console.log(item.languagefilename);
    console.log(item.languagename);
})
