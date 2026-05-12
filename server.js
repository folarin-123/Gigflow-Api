const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT ;
const dbUrl = process.env.MONGODB_URL;


const providerRoutes = require('./routes.js');
const ProviderRoutes = require('./models.js');


 const connectDB = async () => { 
    
    try{
        await mongoose.connect(dbUrl, {

        });
        console.log("Connected to MongoDB Atlas")
    }  catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
        process.exit(1);
    }

}
app.use('/providers', providerRoutes);



app.use((req, res, next) => {
  res.status(404).json({
    error: "Not Found",
    message: "The requested endpoint does not exist."
  });
});


app.use((err, req, res, next) => {
  console.error(err.stack); 
  res.status(500).json({
    error: "Internal Server Error",
    message: err.message || "Something went wrong on the server."
  });
});



app.listen(PORT, () => {
    connectDB();
  console.log(`GigFlow API running on port ${PORT}`);
});

