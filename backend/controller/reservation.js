import ErrorHandler from "../error/error.js";
import { Reservation } from "../models/reservationSchema.js";

export const sendReservation = async (req, res, next) => {
  const { firstName, lastName, email, phoneNumber, time, date } = req.body;

  if (!firstName || !lastName || !email || !phoneNumber || !time || !date) {
    return next(
      new ErrorHandler("Please provide all the required fields", 400),
    );
  }

  try {
    await Reservation.create({
      firstName,
      lastName,
      email,
      phoneNumber,
      time,
      date,
    });

    res.status(200).json({
      success: true,
      message: "Reservation created successfully",
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return next(new ErrorHandler(messages.join(", "), 400));
    }
    return next(error);
  }
};
