const express = require("express");
const Stripe = require("stripe");
const path = require("path");
require("dotenv").config();

const app = express();
const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  try {
    if (!stripe) return res.status(503).json({error:"Payments are not configured yet."});
    const { plan, email } = req.body;
    const price = plan === "Plus" ? process.env.STRIPE_PLUS_PRICE_ID : plan === "Premium" ? process.env.STRIPE_PREMIUM_PRICE_ID : null;
    if (!price || !email) return res.status(400).json({error:"Choose a paid plan and enter an email."});
    const session = await stripe.checkout.sessions.create({mode:"subscription", customer_email:email, line_items:[{price,quantity:1}], success_url:`${process.env.PUBLIC_URL}/?checkout=success`, cancel_url:`${process.env.PUBLIC_URL}/?checkout=cancelled`, allow_promotion_codes:true});
    res.json({url:session.url});
  } catch (error) {
    console.error(error);
    res.status(500).json({error:"Could not start checkout."});
  }
});
app.get("/health", (_req,res) => res.json({ok:true}));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Recipe Club server listening on ${port}`));
