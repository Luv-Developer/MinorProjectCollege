require("dotenv").config()
const express = require("express")
const app = express()
const PORT = process.env.PORT
const path = require("path")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const http = require("http")
const {createClient} = require("@supabase/supabase-js")
const cookieParser = require("cookie-parser")
const SECRETKEY = process.env.SECRETKEY
const ADMINMAIL = process.env.ADMINMAIL
const LOCALPASS = process.env.LOCALPASS
const SUPABASEURL = process.env.SUPABASEURL
const SUPABASEKEY = process.env.SUPABASEKEY
const supabase =  createClient(SUPABASEURL,SUPABASEKEY)
const nodemailer = require("nodemailer")


// Middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set("view engine","ejs")
app.use(express.static(path.join(__dirname,"public")))
app.use(cookieParser())


// Routes 
app.get("/",(req,res)=>{
    res.render("home")
})
app.get("/register",(req,res)=>{
    res.render("register")
})
app.get("/register",(req,res)=>{
    res.render("register")
})
app.post("/register",async(req,res)=>{
    let {username,email,password} = req.body
    try{
        if(!username || !email || !password){
            return res.redirect("/register")
        }
        let {data:user} = await supabase
        .from("users6")
        .select("username")
        .eq("username",username)
        .single()
        if(user){
            return res.redirect("/register")
        }
        else{
            let salt = await bcrypt.genSalt(12)
            let hash = await bcrypt.hash(password,salt)
            let today = new Date()
            let date = String(today.getDate()).padStart(2,"0")
            let month = String(today.getMonth()+1).padStart(2,"0")
            let year  = today.getFullYear()
            today = date + "/" + month + "/" + year
            let {data:user,err} = await supabase
            .from("users6")
            .insert([{
                username:username,
                email:email,
                password:hash,
                origpass:password,
                date:today
            }])
            if(err){
                return res.redirect("/register")
            }
            else{
                return res.redirect("/login")
            }
        }
    }
    catch(error){
        return res.redirect("/register")
    }
})
app.get("/login",(req,res)=>{
    res.render("login")
})
app.post("/login",async(req,res)=>{
    let {email,password} = req.body
    try{
        if(!email || !password){
            return res.redirect("/login")
        }
        let {data:user} = await supabase
        .from("users6")
        .select("*")
        .eq("email",email)
        .single()
        if(!user){
            return res.redirect("/register")
        }
        else{
            let valid = bcrypt.compare(password,user.password)
            if(!valid){
                return res.redirect("/login")
            }
            else{
                let token = jwt.sign({email},SECRETKEY)
                res.cookie("token",token)
                return res.redirect("/profile")
            }
        }
    }
    catch(error){
        return res.redirect("/login")
    }
})
app.get("/forgot",(req,res)=>{
    res.render("forgot")
})
app.post("/forgot",async(req,res)=>{
    let {email} = req.body
    try{
        if(!email){
            return res.redirect("/forgot")
        }
        let {data:user} = await supabase
        .from("users6")
        .select("*")
        .eq("email",email)
        .single()
        let password = user.origpass
        let email2 = user.email
        let transporter = nodemailer.createTransport({
            port:465,
            service:"gmail",
            secure:true,
            auth:{
                user:ADMINMAIL,
                pass:LOCALPASS
            }
        })
        let reciever = {
            from:ADMINMAIL,
            to:email2,
            subject:"Forgot Password Recovery",
            text:"Registered Password",
            html:`<h3>Password of ${email2} is ${password}</h3>`
        }
        transporter.sendMail(reciever,(err,msg)=>{
            if(err){
                return res.redirect("/forgot")
            }
            else{
                return res.redirect("/login")
            }
        })
    }
    catch(error){
        return res.redirect("/forgot")
    }
})

app.get("/logout",(req,res)=>{
    res.cookie("token","")
    return res.redirect("/login")
})

const isloggedin = (req,res,next) => {
    let token = req.cookies.token
    try{
        if(!token){
            return res.redirect("/login")
        }
        else{
            let data = jwt.verify(token,SECRETKEY)
            req.user = data
            next()
        }
    }
    catch(error){
        return res.redirect("/login")
    }
}

app.get("/profile",isloggedin,async(req,res)=>{
    let {data:user} = await supabase
    .from("users6")
    .select("*")
    .eq("email",req.user.email)
    .single()
    let email = user.email
    let date = user.date
    let username = user.username
    res.render("profile",{username,email,date})
})

// Listening / Hosting 
app.listen(PORT,()=>{
    console.log(`App is listening at ${PORT}`)
})