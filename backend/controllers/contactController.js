
const Contact = require("../models/Contact");
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

exports.addContact = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        await Contact.create({ name, email, message });

        const { data, error } = await resend.emails.send({
            from: "Portfolio <onboarding@resend.dev>",
            to: [process.env.RECEIVER_EMAIL],
            subject: "New Portfolio Contact Message",
            text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
            replyTo: email
        });

        if (error) {
            console.error("Resend Error:", error);
            return res.status(201).json({
                message: "Message saved, but email could not be sent."
            });
        }

        return res.status(201).json({
            message: "Message saved and email sent successfully!"
        });

    } catch (error) {
        console.error("Contact Error:", error);
        return res.status(400).json({
            message: error.message
        });
    }
};
