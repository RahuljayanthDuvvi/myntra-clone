import mysql from 'mysql';
import dotenv from 'dotenv';

dotenv.config();

const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'myntra'
});

connection.connect((err)=>{
    if(err){
        console.error("error connecting to Mysql:", err);
        return;

    }
    console.log('connect to mysql');
});

export default connection;