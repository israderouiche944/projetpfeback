const mongoose = require('mongoose');
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://israderouiche742_db_user:israder123@cluster0.rzlxuqs.mongodb.net/',
            {
              //  useNewUrlParser:true,
                //useUnifiedTopology:true
            }
        );
        console.log('MongoDB connected');
    }catch(error){
        console.log('Connection error', error);
        process.exit(1);
    }
};

module.exports = connectDB;