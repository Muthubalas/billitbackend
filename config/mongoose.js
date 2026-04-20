const mongoose=require("mongoose")

// const dbURL="mongodb+srv://sample:CLUqjWBFuM4d85uC@cluster0.mmy8ste.mongodb.net/?retryWrites=true&w=majority"
// const dbURL="mongodb+srv://scratch:SAwB9EWeI1QQsLRn@cluster0.mmy8ste.mongodb.net/?retryWrites=true&w=majority"

//const dbURL="mongodb+srv://rmediabillit:xFZy8j2XI0W3FdCl@cluster0.k90dnnx.mongodb.net/?retryWrites=true&w=majority"
// const dbURL="mongodb://localhost:27017/trail"

//const dbURL = "mongodb://marvelomrbillit:HcqbmquWARjTZASU@ac-deyvnzx-shard-00-00.4wcyuht.mongodb.net:27017,ac-deyvnzx-shard-00-01.4wcyuht.mongodb.net:27017,ac-deyvnzx-shard-00-02.4wcyuht.mongodb.net:27017/?ssl=true&replicaSet=atlas-bjl5ab-shard-0&authSource=admin&retryWrites=true&w=majority"
// const dbURL="mongodb://rmediabillit:xFZy8j2XI0W3FdCl@ac-jz20lsz-shard-00-00.k90dnnx.mongodb.net:27017,ac-jz20lsz-shard-00-01.k90dnnx.mongodb.net:27017,ac-jz20lsz-shard-00-02.k90dnnx.mongodb.net:27017/?ssl=true&replicaSet=atlas-yq9j9h-shard-0&authSource=admin&retryWrites=true&w=majority"

// const dbURL="mongodb://localhost:27017/marvelomr"

const dbURL="mongodb+srv://muthubalarmedia1123:marvelomr@cluster0.pgdzvee.mongodb.net/marvelomr?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(dbURL,{
    
})
.then(async ()=>{
    console.log("db connected");
     await mongoose.connection.syncIndexes();
    console.log("Indexes synced");
})
.catch((error)=>{
    console.log(error)
})