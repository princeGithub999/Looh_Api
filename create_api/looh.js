const express = require('express');
const mysql = require('mysql');
const app = express();
app.use(express.json());

    // const connection = mysql.createConnection({
    //     host: 'localhost',
    //     user: 'root',
    //     password: 'prince',
    //     database: 'Looh'
    // });

    // connection.connect((err)=>{
    //     if(err){
    //         console.error('❌ Connection failed:', $err)
    //     }else{
    //         console.log('✅ Connected to MySQL Server!');
            
    //         const dbName = 'Looh';
    //         connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`, (err, result) =>{
    //             if(err){
    //               console.error("❌ Database createion failed:",err);      
    //             }else{
    //               console.log(`✅ Database "${dbName}" creaed successfully`);
                
    //               connection.query(`USE ${dbName}`,(err)=>{
    //                 if(err){
    //                  console.log("❌ Database select failed", err);

    //                 }else{
    //               console.log(`📌 Using database: ${dbName}`);


    //                  var createTableQuery = `
    //                   CREATE TABLE IF NOT EXISTS hostel_owner (
    //                   id INT AUTO_INCREMENT PRIMARY KEY,
    //                   owner_name VARCHAR(250),
    //                   owner_email VARCHAR(255),
    //                   owner_number VARCHAR(12),
    //                   owner_password VARCHAR(255)
    //                   )`;
                    
    //                   connection.query(createTableQuery, (err)=>{
    //                      if(err){
    //                         console.log("❌ Table creation failed:", err);
    //                      }else{
    //                       console.log("✅ Table 'users' created successfully!");

    //                      }   
    //                     connection.end()

    //                   });
    //                 }
    //               });
    //             }
    //         } )
            
    //     }});


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'prince',
    database: 'Looh'
});

db.connect((err)=>{
    if(err){
        console.error('❌ Connection failed', err);
    }else{
        console.log('✅ Connected to MySQL Server!');
    }
})

app.post('/addHostelOwner',(req, res) =>{
    const { owner_name, owner_email, owner_number, owner_password } = req.body || {};

    if(!owner_name || !owner_email || !owner_number || !owner_password){
        return res.status(400).json({ message: 'owner_name, owner_email, owner_number, owner_password is required'});
    }

    const sql = `INSERT INTO hostel_owner (owner_name, owner_email, owner_number, owner_password)
                 VALUES (?, ?, ?, ?) `;

    db.query(sql, [owner_name, owner_email, owner_number, owner_password], (err , result) => {
        if(err){
            console.log(`"❌ Insert Failed ${err.error}:`, err.error);
            res.json({ status: false, message: `Insert Failed ${err.error}` });
        }else{
            console.log("✅ Data Inserted Successfully");
            res.json({ status: true, message: "User Added Successfully", insertedId: result.insertId });
        }
    });             
});







app.get('/getHostelOwner', (req, res) => {
    db.query('SELECT * FROM hostel_owner', (err, result) => {
        if (err) {
            return res.status(500).json({ status: false, message: "Database error", error: err });
        }
        res.json({ status: true, message: "Hostel Owners Fetched Successfully", data: result });
    });
});



app.listen(3000, ()=>{
        console.log("🚀 Server running on http://localhost:3000");

})