const Property = require('./property.model');

exports.createProperty = async (data) => {
  const property = new Property(data);
  return await property.save();
};

exports.getAllProperties = async (filters = {}) => {
  return await Property.find(filters);
};

exports.getPropertyById = async (id) => {
  return await Property.findById(id);
};

exports.updateProperty = async (id, data) => {
  return await Property.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteProperty = async (id) => {
  return await Property.findByIdAndDelete(id);
};