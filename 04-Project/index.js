import express from 'express'
import ejs from "ejs";
import path from 'path';
const app = express();
import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

 app.use (express.json()); 
 app.use (express.urlencoded({extended:true}));

 app.use(express.static(path.join(__dirname,'public')));
 app.set('view engine','ejs');

app.get("/",function (req,res){
    res.render("index");
});
// Dynamic route 
app.get("/profile/:username",function(req,res){
    //req.params.username
    // req.params ka use ham dynamic banane ke liye karte hai pahale ye value frontend se backend pe aati hai phir backend response send karta hai frontend ko 
    res.send(`Welcome, ${req.params.username}`);
});

app.get("/author/:writer",function(req,res){
    res.send(`welcome author shab ,${req.params.writer}`);
});

app.get ("/politician/:servent",(req,res)=>{
res.send(`Welcome politician ji, ${req.params.servent}`);
});
app.listen(3000,function(){
    console.log("its runing ");
});