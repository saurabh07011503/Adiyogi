// Contact controller - handles contact form submissions
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// @desc    Submit contact form
// @route   POST /api/contacts
const submitContact = async (req, res) => {
    try {
        const contact = new Contact(req.body);
        const saved = await contact.save();

        try {
            const transporter = nodemailer.createTransport({
                host: 'smtp.gmail.com',
                port: 465,
                secure: true,
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS
                }
            });

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: 'aadiyogi2026@gmail.com',
                subject: `New Contact Form Submission from ${saved.name}`,
                text: `You have received a new contact submission:\n\nName: ${saved.name}\nEmail: ${saved.email}\nPhone: ${saved.mobile || 'N/A'}\nMessage:\n${saved.message}`
            };

            if (process.env.EMAIL_PASS) {
                await transporter.sendMail(mailOptions);
            } else {
                console.warn('EMAIL_PASS not set in .env. Skipping email notification.');
            }
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
        }

        res.status(201).json({ message: 'Message received! We will get back to you soon.', data: saved });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all contact submissions (admin)
// @route   GET /api/contacts
const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete contact submission
// @route   DELETE /api/contacts/:id
const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }
        res.json({ message: 'Contact deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { submitContact, getContacts, deleteContact };
