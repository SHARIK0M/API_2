import express from "express";
const router = express.Router();

/**
 * Response Format (Standard)
 * Success:
 * {
 *   "status": "success",
 *   "message": "Message here",
 *   "data": {...} // optional
 * }
 * Error:
 * {
 *   "status": "error",
 *   "message": "Error description"
 * }
 */

// ---------------- AUTH & USER ---------------- //

// Sign up (Send OTP)
router.post("/auth/signup", (req, res) => {
  res.json({
    status: "success",
    message: "OTP sent successfully",
    data: { tempUserId: "tmp123" },
  });
});

// Resend OTP
router.post("/auth/otp/resend", (req, res) => {
  res.json({
    status: "success",
    message: "OTP resent successfully",
  });
});

// Verify OTP & Create User
router.post("/auth/otp/verify", (req, res) => {
  res.json({
    status: "success",
    message: "User created successfully",
    data: { userId: "12345" },
  });
});

// Login
router.post("/auth/login", (req, res) => {
  res.json({
    status: "success",
    message: "Login successful",
    data: {
      token: "mock-jwt-token",
      user: { id: "12345", name: "John Doe", email: "john@example.com" },
    },
  });
});

// Logout
router.post("/auth/logout", (req, res) => {
  res.json({ status: "success", message: "Logged out successfully" });
});

// Verify email
router.post("/auth/email/verify", (req, res) => {
  res.json({ status: "success", message: "Email verified successfully" });
});

// Forgot password - Send OTP
router.post("/auth/password/forgot", (req, res) => {
  res.json({ status: "success", message: "Reset OTP sent" });
});

// Forgot password - Resend OTP
router.post("/auth/password/forgot/resend", (req, res) => {
  res.json({ status: "success", message: "Reset OTP resent" });
});

// Forgot password - Verify OTP
router.post("/auth/password/forgot/verify", (req, res) => {
  res.json({ status: "success", message: "Reset OTP verified" });
});

// Reset password
router.post("/auth/password/reset", (req, res) => {
  res.json({ status: "success", message: "Password reset successful" });
});

// Google login
router.post("/auth/google", (req, res) => {
  res.json({
    status: "success",
    message: "Google login successful",
    data: { token: "google-mock-token" },
  });
});

// Status check
router.get("/auth/status", (req, res) => {
  res.json({
    status: "success",
    data: { blocked: false, active: true },
  });
});

// ---------------- PROFILE ---------------- //

router.get("/profile", (req, res) => {
  res.json({
    status: "success",
    data: {
      id: "12345",
      name: "John Doe",
      email: "john@example.com",
      role: "student",
    },
  });
});

router.put("/profile", (req, res) => {
  res.json({ status: "success", message: "Profile updated successfully" });
});

router.put("/profile/password", (req, res) => {
  res.json({ status: "success", message: "Password changed successfully" });
});

// ---------------- COURSES & CATEGORIES ---------------- //

router.get("/courses", (req, res) => {
  res.json({
    status: "success",
    data: [
      { id: "c1", name: "JavaScript Basics" },
      { id: "c2", name: "React Mastery" },
    ],
  });
});

router.get("/courses/filter", (req, res) => {
  res.json({
    status: "success",
    data: [{ id: "c1", name: "JavaScript Basics" }],
  });
});

router.get("/courses/:courseId", (req, res) => {
  res.json({
    status: "success",
    data: {
      id: req.params.courseId,
      name: "Course Detail",
      instructor: "Jane Doe",
    },
  });
});

router.get("/categories", (req, res) => {
  res.json({
    status: "success",
    data: ["Development", "Design", "Marketing"],
  });
});

// ---------------- CART ---------------- //

router.get("/cart", (req, res) => {
  res.json({
    status: "success",
    data: [{ courseId: "c1", title: "React" }],
  });
});

router.post("/cart", (req, res) => {
  res.json({ status: "success", message: "Course added to cart" });
});

router.delete("/cart/:courseId", (req, res) => {
  res.json({
    status: "success",
    message: "Course removed from cart",
    data: { courseId: req.params.courseId },
  });
});

router.delete("/cart", (req, res) => {
  res.json({ status: "success", message: "Cart cleared" });
});

// ---------------- WISHLIST ---------------- //

router.get("/wishlist", (req, res) => {
  res.json({
    status: "success",
    data: [{ courseId: "c2", title: "Node.js Advanced" }],
  });
});

router.post("/wishlist", (req, res) => {
  res.json({ status: "success", message: "Added to wishlist" });
});

router.delete("/wishlist/:courseId", (req, res) => {
  res.json({ status: "success", message: "Removed from wishlist" });
});

router.get("/wishlist/check/:courseId", (req, res) => {
  res.json({ status: "success", data: { inWishlist: true } });
});

// ---------------- CHECKOUT & ENROLLMENT ---------------- //

router.post("/checkout", (req, res) => {
  res.json({
    status: "success",
    message: "Checkout started",
    data: { orderId: "order123" },
  });
});

router.post("/checkout/complete", (req, res) => {
  res.json({ status: "success", message: "Checkout completed" });
});

router.get("/enrollments", (req, res) => {
  res.json({ status: "success", data: [{ courseId: "c1", progress: "60%" }] });
});

router.get("/enrollments/:courseId", (req, res) => {
  res.json({
    status: "success",
    data: { courseId: req.params.courseId, progress: "80%" },
  });
});

router.patch("/enrollments/complete-chapter", (req, res) => {
  res.json({ status: "success", message: "Chapter marked complete" });
});

router.post("/quizzes/submit", (req, res) => {
  res.json({
    status: "success",
    message: "Quiz submitted",
    data: { score: 8 },
  });
});

router.get("/enrollments/:courseId/all-chapters-complete", (req, res) => {
  res.json({ status: "success", data: { allCompleted: true } });
});

router.get("/certificates/:courseId", (req, res) => {
  res.json({
    status: "success",
    data: { certificateUrl: "https://example.com/certificate.pdf" },
  });
});

// ---------------- WALLET ---------------- //

router.get("/wallet", (req, res) => {
  res.json({ status: "success", data: { balance: 500 } });
});

router.post("/wallet/credit", (req, res) => {
  res.json({ status: "success", message: "Wallet credited" });
});

router.post("/wallet/debit", (req, res) => {
  res.json({ status: "success", message: "Wallet debited" });
});

router.get("/wallet/transactions", (req, res) => {
  res.json({
    status: "success",
    data: [{ id: 1, type: "credit", amount: 200 }],
  });
});

// Wallet payment
router.post("/wallet/payment/order", (req, res) => {
  res.json({ status: "success", data: { orderId: "rzp_order_123" } });
});

router.post("/wallet/payment/verify", (req, res) => {
  res.json({ status: "success", data: { success: true } });
});

// ---------------- ORDERS ---------------- //

router.get("/orders", (req, res) => {
  res.json({ status: "success", data: [{ orderId: "o1", amount: 500 }] });
});

router.get("/orders/:orderId", (req, res) => {
  res.json({
    status: "success",
    data: { orderId: req.params.orderId, details: "Order Details" },
  });
});

router.get("/orders/:orderId/invoice", (req, res) => {
  res.json({
    status: "success",
    data: { invoiceUrl: "https://example.com/invoice.pdf" },
  });
});

// ---------------- INSTRUCTORS & SLOTS ---------------- //

router.get("/instructors", (req, res) => {
  res.json({ status: "success", data: [{ id: "i1", name: "Instructor A" }] });
});

router.get("/instructors/filters", (req, res) => {
  res.json({ status: "success", data: ["Category", "Rating", "Language"] });
});

router.get("/instructors/:instructorId", (req, res) => {
  res.json({
    status: "success",
    data: { id: req.params.instructorId, name: "Instructor A" },
  });
});

router.get("/instructors/:instructorId/slots", (req, res) => {
  res.json({
    status: "success",
    data: [{ time: "10AM - 11AM" }, { time: "2PM - 3PM" }],
  });
});

// Slot booking
router.post("/slots/:slotId/checkout", (req, res) => {
  res.json({ status: "success", message: "Slot checkout initiated" });
});

router.post("/slots/payment/verify", (req, res) => {
  res.json({ status: "success", message: "Payment verified for slot" });
});

router.post("/slots/:slotId/wallet", (req, res) => {
  res.json({ status: "success", message: "Slot booked using wallet" });
});

router.get("/slots/bookings", (req, res) => {
  res.json({
    status: "success",
    data: [{ bookingId: "b1", instructor: "Mentor 1" }],
  });
});

router.get("/slots/bookings/:bookingId", (req, res) => {
  res.json({
    status: "success",
    data: { bookingId: req.params.bookingId, detail: "Booking details" },
  });
});

router.get("/slots/bookings/:bookingId/receipt", (req, res) => {
  res.json({
    status: "success",
    data: { receiptUrl: "https://example.com/receipt.pdf" },
  });
});

// ---------------- DASHBOARD ---------------- //

router.get("/dashboard", (req, res) => {
  res.json({ status: "success", data: { enrolledCourses: 3, bookedSlots: 2 } });
});

router.get("/dashboard/courses/report", (req, res) => {
  res.json({ status: "success", data: [{ course: "React", progress: "60%" }] });
});

router.get("/dashboard/slots/report", (req, res) => {
  res.json({
    status: "success",
    data: [{ instructor: "Mentor A", booked: 3 }],
  });
});

router.get("/dashboard/courses/export", (req, res) => {
  res.json({
    status: "success",
    data: { downloadUrl: "https://example.com/course-report.xlsx" },
  });
});

router.get("/dashboard/slots/export", (req, res) => {
  res.json({
    status: "success",
    data: { downloadUrl: "https://example.com/slot-report.xlsx" },
  });
});

export default router;
