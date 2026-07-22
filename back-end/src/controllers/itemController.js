import Item from "../models/itemModel.js";

export const getALLItems = async (req, res) => {
  try{
    const items = await Item.find();

    res.status(200).json({
      items,
      message: "List with success"
    })
  }catch(error){
    res.status(400).json({
      erro: error.mensage
    })
  }
 
}

export const createItems = async (req, res)=>{
  try{

    const item = await Item.create(req.body);
    res.status(201).json({
      item,
      mensage: "Created with success"
    })

  }catch(error){
    res.status(400).json({
      erro: error.mensage
    })

  }
 
}

export const getAllItemsById = async (req, res) => {
  try{

  const items = await Item.findById(req.params.id)

  if (!items){
    return res.status(404).json({message: "item not found"})
  }
  res.status(200).json({
    items,
    message: "item found wich success",
  })
    
  }catch(error)
    {
        console.log(error)
        res.status(500).json({erro: error.message})
  }

}

export const updateItem = async (req, res) => {
  try{
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, {new: true})

     if(!item){
    return res.status(404).json({message: "item not found"})
  }
   res.status(200).json({
    item,
    message: "updated wich success"
   })

  

  }catch(error){
        console.log(error)
        res.status(500).json({erro: error.message})

  }
 
}

export const deleteItem = async (req, res) => {
  try{
  const item = await Item.findByIdAndDelete(req.params.id, {new: true})
         if(!item){
    return res.status(404).json({message: "item not found"})
  }
   res.status(200).json({
    item,
    message: "Deleted wich success"
   })


  }catch(error){
    console.log(error)
    res.status(500).json({erro : error.message})

  }
  
}
export const pacthItem = async (req, res) => {

    try {

        const item = await Item.findById(req.params.id);


        if(!item){
            return res.status(404).json({
                message:"Item not found"
            });
        }


        item.purchased = !item.purchased;


        await item.save();


        res.status(200).json(item);


    } catch(error){

        res.status(400).json({
            error:error.message
        });

    }
}

export default {getALLItems, createItems, getAllItemsById, updateItem, deleteItem, pacthItem}