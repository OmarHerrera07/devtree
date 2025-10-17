import mongoose, { mongo } from 'mongoose'

export const connectDB = async () => {
    try {
        const {connection} = await mongoose.connect( process.env.MONGO_URI );
        const url =  `${connection.host}:${connection.port}`;
        console.log( connection );
        
        console.log(`MongoDB Conectado en ${url}`);
    } catch (error) {
        console.log( error );
        process.exit(1);
    }
}