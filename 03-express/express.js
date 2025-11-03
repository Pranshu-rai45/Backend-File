import express from 'express'

const app = express();

app.use(function (req,res,next){
console.log("middle ware chal gya ");
next();
});
app.use(function (req,res,next){
    console.log("middlevare chala or ek baar ");
   next() ;
})

app.get("/",function(req,res){
    res.send("its my personal portfolio");
});
//Error Handling 
// app.get ("/Contact",function(req,res,next){
//     return next(new Error("Something went wrong "))
// });
// app.use((err,req,res,next)=>{
//     console.error(err.stack)
//     res.status(500).send("something  weent wrong ,we dont have any idea ");
// })

app.listen(3000);