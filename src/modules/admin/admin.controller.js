const Property = require('../property/property.model');
const Booking = require('../booking/booking.model');

exports.getStats = async (req, res, next) => {
  try {
    const totalProperties = await Property.countDocuments();
    const totalBookings = await Booking.countDocuments();
    res.json({ totalProperties, totalBookings });
  } catch (err) {
    next(err);
  }
};