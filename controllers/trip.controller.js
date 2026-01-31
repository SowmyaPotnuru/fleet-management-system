import {supabase} from "../config/supabase.js";
export const createTrip = async(req, res)=>{
  try{
    const{customer_id, vehicle_id, passengers, distnace_km, location} = req.body;
    const {data:vehicle} = await supabase
    .from("vehicles")
    .select("*")
      .eq("Id", vehicle_id)
      .single();
  
    if(!vehicle.isAvailable)
      return res.status(400).json({message:"Vehicle not available"});

    if(passengers > vehicle.allowed_passengers)
      return res.status(400).json({message:"Passenger limit exceeded"});

    await supabase.from("trips"). insert([
      {customer_id, vehicle_id, passengers, distnace_km, location}
    ]);

    await supabase
    .from("vehicles")
    .update({isAvailable:false})
    .eq("id", vehicle_id);

    res.status(201).json({message: "Trip created"});
  }catch(err){
    res.status(500).json({error: err.message});
  }
}

export const updateTrip = async(req, res)=>{
  const {tripId} = req.params;
  const {error} = await supabase 
  .from("trips")
  .update(req.body)
  .eq("id", tripId);

  if(error) return res.status(500).json({error: error.message});

  res.json({message: "Trip updated"})
};


export const getTrip = async(req, res)=>{
  const {tripId} = req.params;
  const {data, error} = await supabase 
  .from("trips")
  .select("*")
  .eq("id", tripId)
  .single();

  if(error) return res.status(404).json({message: "Trip not found"});

  res.json(data);
};

export const endTrip = async(req, res)=>{
  const {tripId} = req.params;
  const {data: trip} = await supabase 
  .from("trips")
  .select("*")
  .eq("id", tripId)
  .single();

  const {data: vehicle} = await supabase 
  .from("vehicles")
  .select("*")
  .eq("id", trip.vehicle_id)
  .single();

  const cost = trip.distnace_km * vehicle.rate_per_km;
  await supabase.from("trips").update({
    isCompleted: true,
    tripCost: cost
  }).eq("id", tripId);

  await supabase.from("vehicles").update({
    isAvailable: true
  }).eq("id", trip.vehicle_id);

    res.json({message: "Trip ended", tripCost: cost});
};