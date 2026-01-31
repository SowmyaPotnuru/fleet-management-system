import {supabase} from "../config/supabase.js";

export const addVehicle = async(req, res)=>{
  try{
    const{name, registration_number, allowed_passengers, rate_per_km, owner_id } = req.body;

    const {error} = await supabase.from("vehicles").insert([
      {name, registration_number, allowed_passengers, rate_per_km, owner_id}
    ]);
    if(error) throw error;
      res.status(201).json({message:"Vehicle createrd"});
    }catch(err){
      res.status(500).json({error: err.message});
    }
};

export const assignDriver = async(req, res) => {
  try{
    const {vehicleId} = req.params;
    const {driver_id} = req.body;

    const {error} = await supabase
    .from("vehicles")
    .update({driver_id})
    .eq("id",vehicleId);

    if (error) throw error;

    res.json({message: "Driver assigned"});
  }catch(err){
    res.status(500).json({error:err.message});
  }
};

export const getVehicle = async(req,res) => {
  const {vehicleId} = req.params;
  const {data, error} = await supabase 
  .from("vehicles")
  .select("*")
  .eq("id", vehicleId)
  .single();

  if (error) return res.status(404).json({message:"Vehicle not Found"});
  res.json(data);
};