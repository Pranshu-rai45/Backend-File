import express from 'express';
import ejs from 'ejs';
import path from 'path'
const app = express();
import fs from 'fs';
import {fileURLToPath} from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static(path.join(__dirname,'public')));
app.set('view engine','ejs');

app.get ("/",(req,res)=>{
    fs.readdir(`./files`,function(err,files){
      res.render('index',{files:files});
    });

});
app.listen(3000,()=>{
    console.log("its runing perfectfully ");
})