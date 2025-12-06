const asyncHandler=require("./../utils/async-handler.js")
const inventoryService=require("./../services/inventory.service.js")
const uploadInventory=asyncHandler(async(req,res)=>{
    const file=req.file
    await inventoryService.uploadInventory(file)
    res.json({message:"csv readed successfully"})
    
})


module.exports={
    uploadInventory
}