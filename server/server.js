const express=require('express')
const mysql=require('mysql2')
const cors=require('cors')

const app=express();
app.use(cors())
app.use(express.json())

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'123456',
    database:'myDb'
})
db.connect(error=>{
    if(error){
        throw error;
    }
    console.log("Db Connected succesfully")
}
);
app.get('/products',(req,res)=>{
    db.query("select * from products",(err,result)=>{
        if(err) throw res.send(err);
        res.json(result)
    })
})

app.post('/products',(req,res)=>{
    const {name,price,category}=req.body;
    db.query('insert into products (name,price,category) values(?,?,?)',[name,price,category],
        (err,result)=>{
            if(err) res.send(err)
            res.json({
        id:result.insertId,
                name, price,category
        });
        }
    )
    
})
app.listen(3001,()=>{
    console.log("Server is runnign in port 3001")
}) 