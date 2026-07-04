import app from './app.js';
import dotenv from "dotenv";

dotenv.config();

const port = process.env.PORT || 5000;

const server = app.listen(port, ()=>{
    console.log(`Server listening on port http://localhost:${port}`);

});



process.on('unhandledRejection', (err,promise)=>{
    console.error('unhandled expectation at:', promise, 'reason:' ,err);
    //Optionally, you can handle or log the error here
})

process.on('uncaughtException' , (err)=>{
    console.error('Uncaught exception:', err);
     //Optionally, you can handle or log the error here
});