import mongoose , {Connection} from "mongoose";

let cachedConnection: Connection | null = null;

export async function connectToMongoDB(){
  
  try{
    
  if(cachedConnection){
    console.log("using cached db connection")
    return cachedConnection;
  }

    const ctx = await mongoose.connect(process.env.MONGO_URL!);

    cachedConnection = ctx.connection;

    console.log("New MongoDB connection established");

    return cachedConnection;

  }catch(error){
     console.log(error);
     throw error;
  }
}