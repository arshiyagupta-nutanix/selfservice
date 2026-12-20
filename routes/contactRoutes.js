const express = require("express");
const router = express.Router();

const Contact = require("../models/contact");


// ==========================================
// 1. GET ALL CONTACTS
// GET /contacts
// ==========================================

router.get("/", async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: contacts.length,
            contacts: contacts
        });

    } catch (error) {
        console.error("Error fetching contacts:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch contacts"
        });
    }
});


// ==========================================
// 2. ADD A NEW CONTACT
// POST /contacts
// ==========================================

router.post("/", async (req, res) => {
    try {
        const { name, phone } = req.body;

        // Validate input
        if (!name || !phone || !name.trim() || !phone.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name and phone are required"
            });
        }

        // Create a new contact
        const newContact = await Contact.create({
            name: name.trim(),
            phone: phone.trim()
        });

        res.status(201).json({
            success: true,
            message: "Contact added successfully",
            contact: newContact
        });

    } catch (error) {
        console.error("Error adding contact:", error);

        res.status(500).json({
            success: false,
            message: "Failed to add contact"
        });
    }
});


// ==========================================
// 3. DELETE A CONTACT
// DELETE /contacts/:id
// ==========================================

router.delete("/:id", async (req, res) => {
    try {
        const contactId = req.params.id;

        // Check whether the ID is valid
        if (!/^[0-9a-fA-F]{24}$/.test(contactId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid contact ID"
            });
        }

        // Find and delete the contact
        const deletedContact = await Contact.findByIdAndDelete(contactId);

        if (!deletedContact) {
            return res.status(404).json({
                success: false,
                message: "Contact not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Contact deleted successfully",
            contact: deletedContact
        });

    } catch (error) {
        console.error("Error deleting contact:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete contact"
        });
    }
});


module.exports = router;
