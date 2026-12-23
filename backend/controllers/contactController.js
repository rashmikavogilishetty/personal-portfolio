

const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

// Gmail configuration
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000
});

// Save contact and send email
exports.addContact = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const contact = await Contact.create({
            name,
            email,
            message
        });

        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: process.env.RECEIVER_EMAIL,
                subject: "New Portfolio Contact Message",
                text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
            });

            res.status(201).json({
                message: "Message saved and email sent successfully!"
            });

        } catch (emailError) {
            console.log("Email Error:", emailError.message);

            res.status(201).json({
                message: "Message saved, but email could not be sent."
            });
        }

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
