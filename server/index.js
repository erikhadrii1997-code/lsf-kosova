const express = require('express')
const cors = require('cors')
const nodemailer = require('nodemailer')
const dotenv = require('dotenv')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

// Verify transporter
transporter.verify((error, success) => {
  if (error) {
    console.log('SMTP Error:', error)
  } else {
    console.log('SMTP Server is ready to take messages')
  }
})

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be filled',
      })
    }

    // Email content
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL || 'info@lsf-kosova.com',
      replyTo: email,
      subject: `Kontakt nga ${name}: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ff6600;">Mesazh i ri nga formularja e kontaktit</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Emri:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Telefon:</strong> ${phone || 'Nuk është dhënë'}</p>
            <p><strong>Subjekti:</strong> ${subject}</p>
            <p><strong>Mesazhi:</strong></p>
            <p style="background: white; padding: 15px; border-radius: 4px; margin-top: 10px;">
              ${message.replace(/\n/g, '<br>')}
            </p>
          </div>
          <p style="color: #666; font-size: 12px;">
            Kjo email është dërguar nga formularja e kontaktit në faqen e LSF Kosova.
          </p>
        </div>
      `,
    }

    // Send email
    await transporter.sendMail(mailOptions)

    // Send confirmation email to user
    const confirmationMail = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Faleminderit për kontaktin - LSF Kosova',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ff6600;">Faleminderit për kontaktin!</h2>
          <p>Përshëndetje <strong>${name}</strong>,</p>
          <p>Ne kemi marrë mesazhin tuaj dhe do t'ju kontaktojmë së shpejti.</p>
          <p>Mesazhi juaj:</p>
          <div style="background: #f5f5f5; padding: 15px; border-radius: 4px; margin: 20px 0;">
            <p><strong>Subjekti:</strong> ${subject}</p>
            <p><strong>Mesazhi:</strong> ${message}</p>
          </div>
          <p>Me respekt,<br>Ekipi i LSF Kosova</p>
        </div>
      `,
    }

    await transporter.sendMail(confirmationMail)

    res.json({
      success: true,
      message: 'Email sent successfully',
    })
  } catch (error) {
    console.error('Error sending email:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to send email',
      error: error.message,
    })
  }
})

// Newsletter subscription endpoint
app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required',
      })
    }

    // Here you would typically save to database
    // For now, just send confirmation email

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Abonimi në Newsletter - LSF Kosova',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #ff6600;">Faleminderit për abonimin!</h2>
          <p>Ju jeni abonuar me sukses në newsletter-in tonë.</p>
          <p>Do të merrni përditësime rreth projekteve dhe shërbimeve tona.</p>
          <p>Me respekt,<br>Ekipi i LSF Kosova</p>
        </div>
      `,
    }

    await transporter.sendMail(mailOptions)

    res.json({
      success: true,
      message: 'Successfully subscribed to newsletter',
    })
  } catch (error) {
    console.error('Error subscribing to newsletter:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to subscribe',
      error: error.message,
    })
  }
})

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

