import express from 'express';
import mongoose from 'mongoose'
import nodemailer from 'nodemailer'
import cors from 'cors';

const app = express()
const port = 3000

const uri = "mongodb://localhost:27017/ridesharing"

mongoose.connect(uri).then(()=>{
    console.log("Connection to the ridesharing db wass successful");
}).catch((err)=>{
    console.log(`failed to connect to db ${err}`);
});

/////////////////////////////////////////////////////////



////////////////////   Middleware /////////////////////////////////

app.use(cors())
app.use(express.json())

///////////////////////////////////////////////////////////////////






//////////////////////////Nodemailer setup//////////////////////////////////////

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "subodhsalgaonkar12@gmail.com", 
    pass: "inie rali hgpi ljcp",
  },
});


///////////////////////////////////////////////////////////////////////








////////////////////      Schemas           //////////////////////////////////////////////////////
const userSchema = new mongoose.Schema({
    name: String,
    dob: Date,
    regNo: {type: String, unique:true},
    email: {type: String, unique: true},
    password: String,
    role: {type:String, enum: ['rider', 'owner', 'admin']}
})

const User = mongoose.model('User', userSchema);

const vehicleSchema = new mongoose.Schema({
    owner_id:{type:mongoose.Schema.Types.ObjectId, ref: 'User'},
    plateNumber: String,
    nearestStation: String,
    isAvailable: {type:Boolean, default:true}
})

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
///////////////////////////////////////////////////////////////////////////////////////////











//////////////////////////////     Endpoints    ////////////////////////////////////////////////

app.post('/login',async (req,res) =>{
    try {
        const {Email, Password} = req.body 
        // console.log(Email,Password);  -------check
        
        const user = await User.findOne({email:Email})
        // console.log()
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.password !== Password) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        // console.log(user);
        res.status(200).json({ message: "Login successful", user:user});

    } catch (error) {
        res.status(500).json({message:"login unsuccessful"});
    }
})



app.post('/signup', async (req, res) => {
  try {
    // console.log(req.body);// -----check
    
    const { name, email, regNo, password, dob, role, plateNumber, nearestStation } = req.body;

    const user = new User({
      name,
      dob,
      regNo,
      email,
      password,
      role
    });

    if (role === 'owner') {
      const vehicle = new Vehicle({
        owner_id: user._id,
        plateNumber,
        nearestStation,
      });
      await vehicle.save();
    }

    await user.save();
    res.status(201).send({ message: 'User registered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).send({ error: 'Registration failed' });
  }
});



app.post('/owner',async (req,res)=>{
    try {
        const {ownerId} = req.body;

        const userData = await User.findOne({_id:ownerId});
        // console.log(userData);//------check
        
        const vehicleData = await Vehicle.findOne({owner_id:ownerId});
        // console.log(vehicleData);//-------check

        if(userData && vehicleData){
            res.status(201).send({userData: userData,vehicleData: vehicleData, message:"Successful"});
        }
        else{
            res.status(400).send({message:"Unsuccessful"})
        }

        
    } catch (error) {
        res.status(500).send({message:"Error user data does not exist"});
    }
})



app.get('/vehicles',async (req,res)=>{
    try {
        const vehicleData = await Vehicle.find({isAvailable:true});
        if(vehicleData){
            res.status(200).send({vehicleData ,message:"Successful"})
        }else{
            res.status(400).send({message:"Error fetching data from database"})
        }

    } catch (error) {
        res.status(500).send({message:"Error vehices not found"});
    }
})



app.post("/update",async(req,res)=>{ 
    try {

        const {ownerId,availablity} = req.body;
        // console.log(availablity);
        
        const result = await Vehicle.updateOne({owner_id:ownerId},{$set:{isAvailable:availablity}})

        res.status(200).send({message:"Successfull"})
    } catch (error) {
        res.status(500).send({message:"Unsuccessfull"})
    }
})



app.post("/send-request", async (req, res) => {
  const { riderId, ownerId, plateNumber } = req.body;

  try {
    const owner = await User.findOne({_id:ownerId});
    if (!owner) return res.status(404).json({ success: false, message: "Owner not found." });

    
    const rider = await User.findOne({_id:riderId});
    if (!rider) return res.status(404).json({ success: false, message: "Rider not found." });

    const mailOptions = {
        from: "subodhsalgaonkar12@gmail.com", 
        to: owner.email,                
        replyTo: rider.email,            
        subject: "Ride Request",
        text: `Hi, I am interested in pooling with your vehicle (${plateNumber}). Please contact me at ${rider.email} for further details.`,
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Request sent successfully." });
  } catch (error) {
    console.error("Error sending request:", error);
    res.status(500).json({ success: false, message: "Internal server error." });
  }
});




app.get('/', (req, res) => {
    try{
        const data = {name:'Subodh', surname:"Salgaonkar"}
        res.status(201).json(data);
    }
    catch(err){
        console.log(err.message);
        res.status(500).json({message:"Unsuccessful"})
    }
})


////////////////////////////////////////////////////////////////////////////////////////////////

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
