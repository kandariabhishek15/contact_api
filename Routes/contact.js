import express from 'express'
import { deleteContactById, getAllContact, getContactById, getContactByUserId, newContact, updateContactById } from '../Controllers/contact.js'
import { isAthenticated } from '../Middlewares/Auth.js';
const router = express.Router();


//user register
//api dsc: user register
//api method: post
//endpoint: /api/user/new

router.post('/new', isAthenticated, newContact)

//get all contact
router.get('/', getAllContact)

//get contact by Id
router.get('/:id', getContactById)

//update contact by id
router.put('/:id',isAthenticated, updateContactById)

//delete contact by id
router.delete('/:id',isAthenticated, deleteContactById)

//get user specific contsct

router.get("/userid/:id",getContactByUserId)
export default router;