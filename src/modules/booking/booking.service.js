const Booking = require('./booking.model');

exports.createBooking = async (data) => {
  const booking = new Booking(data);
  return await booking.save();
};

exports.getAllBookings = async () => {
  return await Booking.find().populate('property').populate('user');
};

exports.getBookingById = async (id) => {
  return await Booking.findById(id).populate('property').populate('user');
};

exports.updateBooking = async (id, data) => {
  return await Booking.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteBooking = async (id) => {
  return await Booking.findByIdAndDelete(id);
};