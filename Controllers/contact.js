import { Contact } from "../Model/Contact.js";

//get all contact
export const getAllContact = async (req, res) => {
    const userContact = await Contact.find();

    if (!userContact) return res.json({ message: "NO contact exist", success: false })

    res.json({ message: "All contact Fatched", userContact })
}


export const newContact = async (req, res) => {
    const { name, email, phone, type } = req.body;

    if (name == "" || email == "" || phone == "" || type == "")
        return res.json({ message: "all filled are required..", success: false })

    let saveContact = await Contact.create({
        name,
        email,
        phone,
        type,
        user:req.user
    });

    res.json({ message: "Contact saved successfully...", saveContact, success: true })

}

//update contact by id
export const updateContactById = async (req, res) => {
    const id = req.params.id;
    const { name, email, phone, type } = req.body;

    let updatedContact = await Contact.findByIdAndUpdate(id, {
        name,
        email,
        phone,
        type,
    },
        { new: true }
    );

    if (!updatedContact) return res.json({ message: "no contact exist", success: false })

    res.json({ message: "contact updated,,,", updatedContact, success: true })
};


//delet contact by id
export const deleteContactById = async (req, res) => {
    const id = req.params.id;


    let deleteContact = await Contact.findByIdAndDelete(id)

    if (!deleteContact) return res.json({ message: "no contact exist", success: false })

    res.json({ message: "contact deleted...", success: true })
};


//get contact by id
export const getContactById = async (req, res) => {
    const id = req.params.id

    const userContact = await Contact.findById(id);
    if (!userContact) return res.json({ message: "no contact found", success: false })

    res.json({ message: "contact fetched", userContact, success: true })
};


//get contact by user id
export const getContactByUserId = async (req, res) => {
    const id = req.params.id;

    const userContact = await Contact.find({user:id});
    if (!userContact) return res.json({ message: "no contact found", success: false })

    res.json({ message: " user specific contact fetched", userContact, success: true })
};
