const propertyService = require('./property.service');

exports.createProperty = async (req, res, next) => {
  try {
    const property = await propertyService.createProperty(req.body);
    res.status(201).json(property);
  } catch (err) {
    next(err);
  }
};

exports.getAllProperties = async (req, res, next) => {
  try {
    const properties = await propertyService.getAllProperties();
    res.json(properties);
  } catch (err) {
    next(err);
  }
};

exports.getPropertyById = async (req, res, next) => {
  try {
    const property = await propertyService.getPropertyById(req.params.id);
    res.json(property);
  } catch (err) {
    next(err);
  }
};

exports.updateProperty = async (req, res, next) => {
  try {
    const property = await propertyService.updateProperty(req.params.id, req.body);
    res.json(property);
  } catch (err) {
    next(err);
  }
};

exports.deleteProperty = async (req, res, next) => {
  try {
    await propertyService.deleteProperty(req.params.id);
    res.json({ message: 'Property deleted successfully' });
  } catch (err) {
    next(err);
  }
};