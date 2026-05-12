const express = require('express');
const router = express.Router();
const Provider = require('./models.js');


router.post('/', async (req, res, next) => {
  try {
    const { email } = req.body;
   
    const existingProvider = await Provider.findOne({ email: email.toLowerCase() });
    if (existingProvider) {
      return res.status(409).json({ message: "Profile already exists with this email." });
    }

    const newProvider = new Provider(req.body);
    const savedProvider = await newProvider.save();
    res.status(201).json(savedProvider);
  } catch (error) {
    next(error);
  }
});


router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    
    
    if (req.query.skill) {
      filter.skillCategory = req.query.skill;
    }

    const providers = await Provider.find(filter);
    res.status(200).json(providers);
  } catch (error) {
    next(error);
  }
});


router.get('/:id', async (req, res, next) => {
  try {
    const provider = await Provider.findById(req.params.id);
    if (!provider) return res.status(404).json({ message: "Provider not found" });
    
    res.status(200).json(provider);
  } catch (error) {
    next(error);
  }
});


router.patch('/:id', async (req, res, next) => {
  try {
    const updatedProvider = await Provider.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!updatedProvider) return res.status(404).json({ message: "Provider not found" });
    res.status(200).json(updatedProvider);
  } catch (error) {
    next(error);
  }
});


router.patch('/:id/verify', async (req, res, next) => {
  try {
    const verifiedProvider = await Provider.findByIdAndUpdate(
      req.params.id,
      { isVerified: true },
      { new: true }
    );
    
    if (!verifiedProvider) return res.status(404).json({ message: "Provider not found" });
    res.status(200).json(verifiedProvider);
  } catch (error) {
    next(error);
  }
});


router.delete('/:id', async (req, res, next) => {
  try {
    const deletedProvider = await Provider.findByIdAndDelete(req.params.id);
    if (!deletedProvider) return res.status(404).json({ message: "Provider not found" });
    
    res.status(200).json({ message: "Provider successfully deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;