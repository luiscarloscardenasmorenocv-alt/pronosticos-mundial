const cron = require('node-cron');
const nodemailer = require('nodemailer');
const Match = require('../models/Match');
const User = require('../models/User');

// Configure NodeMailer transporter (using a dummy ethereal or local SMTP for now)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: process.env.SMTP_PORT || 587,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const startReminderService = () => {
  // Run every hour
  cron.schedule('0 * * * *', async () => {
    console.log('Running match reminder check...');
    try {
      // Find matches starting in functionally exactly 6 hours
      const now = new Date();
      const sixHoursFromNow = new Date(now.getTime() + 6 * 60 * 60 * 1000);

      const upcomingMatches = await Match.find({
        date: {
          $gte: new Date(sixHoursFromNow.getTime() - 30 * 60 * 1000), // Within a 1 hour window 6 hours from now
          $lte: new Date(sixHoursFromNow.getTime() + 30 * 60 * 1000),
        },
        status: 'pending'
      });

      if (upcomingMatches.length === 0) return;

      const users = await User.find().select('email name');

      for (const match of upcomingMatches) {
        for (const user of users) {
          // Here we would typically check if User already predicted this specific match.
          // For simplicity, we broadcast to all users who opted in.

          const mailOptions = {
            from: '"Mundial 2026 Admin" <admin@mundial26pollas.com>',
            to: user.email,
            subject: `Recordatorio: ${match.homeTeam} vs ${match.awayTeam} en 6 horas!`,
            text: `Hola ${user.name},\n\nNo olvides ingresar tu pronóstico para el partido entre ${match.homeTeam} y ${match.awayTeam} que comienza en 6 horas.\n\nSaludos!`,
          };

          transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
              console.log('Error sending reminder:', error);
            } else {
              console.log('Reminder sent to:', user.email);
            }
          });
        }
      }
    } catch (error) {
      console.error('Error in reminder service:', error);
    }
  });
};

module.exports = startReminderService;
