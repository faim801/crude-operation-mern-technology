import Contact from "../models/contacts.models.js"
import mongoose from "mongoose"
export const getContacts = async(req, res) =>{
    try{
        const {page = 1, limit = 3} = req.query
        const options = {
            page: parseInt(page),
            limit:parseInt(limit)
        }
    const results = await Contact.paginate({}, options)
    res.render('home',{  "totalDocs": results.totalDocs,
  "limit": results.limits,
  "totalPages": results.totalPages,
  "currentpage": results.page,
  "counter": results.pagingCounter,
  "hasPrevPage": results.hasPrevPage,
  "hasNextPage": results.hasNextPage,
  "prevPage": results.prevPage,
  "nextPage": results.nextPage,
  "contacts": results.docs})}
       
    catch(error){
      res.render('500',{message:error})
    }
    }
    // const contacts = await Contact.find()
    

export const getContact = async(req, res) =>{
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
       res.render('404',{message:"Invalid Id"})
    }
    try{
         const contact = await Contact.findById(req.params.id)
         if(!contact)return res.render('404',{message:"Contact Not Find"})
         res.render('show-contact',{contact})} 

        catch(error) {
        res.render('500',{message:error})
    }
     
}
export const addContactPage = (req, res) =>{res.render('add-contact')} 

export const addContact = async(req, res) =>{
    try{
      const contact = await Contact.create(req.body)
      res.redirect("/")
    }
    
catch(error){
    res.render('500',{message:error})
}    
}

export const updateContactPage = async(req, res) =>{
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
       res.render('404',{message:"Invalid Id"})
    }
    try{
        const contact = await Contact.findById(req.params.id)
        if(!contact) return res.render('404',{message:"Contact not find"})
          res.render('update-contact',{contact})  
    }
    catch(error){
        res.render('500',{message:error})
    } 
    }

export const updateContact = async(req, res) =>{
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
       res.render('404',{message:"Invalid Id"})
    }
    try{
        const contact = await Contact.findByIdAndUpdate(req.params.id,req.body)
        if(!contact) return res.render('404',{message:"Contact not find"})
         res.redirect("/")}
    
    catch(error){
        res.render('500',{message:error})
    } 
    
}        

export const deleteContact = async(req, res) =>{
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
       res.render('404',{message:"Invalid Id"})
    }
    
    try{
        const contact = await Contact.findByIdAndDelete(req.params.id)
        if(!contact) return res.render('404',{message:"Contact not find"})
         res.redirect("/")}
    
    catch(error){
        res.render('500',{message:error})
    } 
    
    res.redirect("/")
}