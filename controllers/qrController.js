const QRCode = require('qrcode');
const path = require('path');
const fs = require('fs');

exports.showForm = (req, res) => {
    res.render("qrcode", { qrImage: null, text: "" });
};

exports.generateQr = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.send("Please enter text!");
        }

        // QR Code Generate (Base64 Image)
        const qrImage = await QRCode.toDataURL(text);

        // Save QR as PNG in public folder (optional)
        const filePath = path.join(__dirname, "../public/qr.png");
        await QRCode.toFile(filePath, text);

        res.render("qrcode", {
            qrImage,
            text,
            downloadPath: "/qr.png"  // path for download
        });

    } catch (error) {
        console.log(error);
        res.send("Error generating QR");
    }
};
