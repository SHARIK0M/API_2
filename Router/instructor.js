// 📦 Rewritten Mock Instructor API Server (REST + Structured Responses)
import express from "express";
const router = express.Router();

// ✅ Helper function for consistent responses
const success = (message, data = null) => ({
  status: "success",
  message,
  ...(data && { data }),
});

// =========================
// AUTH ROUTES
// =========================
router.post("/auth/signup", (req, res) =>
  res.json(
    success("Instructor signed up successfully", { tempUserId: "tmp123" })
  )
);
router.post("/auth/otp/resend", (req, res) =>
  res.json(success("OTP resent successfully"))
);
router.post("/auth/otp/verify", (req, res) =>
  res.json(success("User created successfully", { userId: "i123" }))
);
router.post("/auth/login", (req, res) =>
  res.json(success("Login successful", { token: "mock-jwt-token" }))
);
router.post("/auth/logout", (req, res) =>
  res.json(success("Logged out successfully"))
);
router.post("/auth/email/verify", (req, res) =>
  res.json(success("Email verified successfully"))
);
router.post("/auth/password/forgot/verify", (req, res) =>
  res.json(success("Reset OTP verified"))
);
router.post("/auth/password/forgot/resend", (req, res) =>
  res.json(success("Reset OTP resent"))
);
router.post("/auth/password/reset", (req, res) =>
  res.json(success("Password reset successful"))
);
router.post("/auth/google", (req, res) =>
  res.json(success("Google login successful", { token: "google-mock-token" }))
);

// =========================
// VERIFICATION
// =========================
router.post("/verification", (req, res) =>
  res.json(success("Verification request submitted"))
);
router.get("/verification/email/:email", (req, res) =>
  res.json(
    success("Verification status fetched", {
      email: req.params.email,
      status: "pending",
    })
  )
);

// =========================
// PROFILE
// =========================
router.get("/status", (req, res) =>
  res.json(success("Instructor status check", { blocked: false }))
);
router.get("/profile", (req, res) =>
  res.json(
    success("Profile fetched", {
      name: "Jane Instructor",
      email: "jane@example.com",
    })
  )
);
router.put("/profile", (req, res) =>
  res.json(success("Profile updated successfully"))
);
router.put("/profile/password", (req, res) =>
  res.json(success("Password changed successfully"))
);

// =========================
// CATEGORIES
// =========================
router.get("/categories", (req, res) =>
  res.json(success("Categories fetched", ["Web Dev", "Design", "Marketing"]))
);

// =========================
// COURSES CRUD
// =========================
router.post("/courses", (req, res) =>
  res.json(success("Course created successfully", { courseId: "c1" }))
);
router.put("/courses/:courseId", (req, res) =>
  res.json(success(`Course ${req.params.courseId} updated`))
);
router.delete("/courses/:courseId", (req, res) =>
  res.json(success(`Course ${req.params.courseId} deleted`))
);
router.get("/courses/:courseId", (req, res) =>
  res.json(
    success("Course details fetched", {
      id: req.params.courseId,
      name: "Mock Course",
    })
  )
);
router.get("/courses", (req, res) =>
  res.json(success("Courses fetched", [{ id: "c1", name: "Mock Course" }]))
);
router.patch("/courses/:courseId/publish", (req, res) =>
  res.json(success(`Course ${req.params.courseId} published`))
);

// =========================
// CHAPTERS
// =========================
router.get("/courses/:courseId/chapters", (req, res) =>
  res.json(success("Chapters fetched", [{ id: "ch1", title: "Intro" }]))
);
router.post("/courses/:courseId/chapters", (req, res) =>
  res.json(success("Chapter created successfully"))
);
router.put("/courses/:courseId/chapters/:chapterId", (req, res) =>
  res.json(success("Chapter updated successfully"))
);
router.delete("/courses/:courseId/chapters/:chapterId", (req, res) =>
  res.json(success("Chapter deleted successfully"))
);
router.get("/courses/:courseId/chapters/:chapterId", (req, res) =>
  res.json(
    success("Chapter details fetched", {
      id: req.params.chapterId,
      title: "Chapter Title",
    })
  )
);

// =========================
// QUIZZES
// =========================
router.post("/quizzes", (req, res) =>
  res.json(success("Quiz created successfully", { quizId: "q1" }))
);
router.delete("/quizzes/:quizId", (req, res) =>
  res.json(success("Quiz deleted successfully"))
);
router.get("/quizzes/:quizId", (req, res) =>
  res.json(
    success("Quiz details fetched", {
      id: req.params.quizId,
      title: "Mock Quiz",
    })
  )
);
router.get("/courses/:courseId/quizzes", (req, res) =>
  res.json(
    success("Course quizzes fetched", [
      { id: "q1", courseId: req.params.courseId },
    ])
  )
);

// =========================
// QUESTIONS
// =========================
router.post("/courses/:courseId/quizzes/questions", (req, res) =>
  res.json(success("Question added successfully"))
);
router.put("/quizzes/:quizId/questions/:questionId", (req, res) =>
  res.json(success("Question updated successfully"))
);
router.delete("/quizzes/:quizId/questions/:questionId", (req, res) =>
  res.json(success("Question deleted successfully"))
);
router.get("/courses/:courseId/quizzes/questions", (req, res) =>
  res.json(success("Questions fetched", [{ question: "Mock Q" }]))
);

// =========================
// DASHBOARD
// =========================
router.get("/dashboard", (req, res) =>
  res.json(
    success("Dashboard stats fetched", { totalCourses: 5, revenue: 1000 })
  )
);
router.get("/dashboard/revenue", (req, res) =>
  res.json(success("Revenue report fetched", { revenueByMonth: [] }))
);
router.get("/dashboard/revenue/export", (req, res) =>
  res.json(
    success("Revenue report export link", { downloadUrl: "/revenue.xlsx" })
  )
);
router.get("/dashboard/courses/:courseId", (req, res) =>
  res.json(
    success("Specific course dashboard", {
      courseId: req.params.courseId,
      students: 100,
    })
  )
);
router.get("/dashboard/courses/:courseId/revenue", (req, res) =>
  res.json(success("Course revenue report fetched", { revenue: 500 }))
);
router.get("/dashboard/courses/:courseId/revenue/export", (req, res) =>
  res.json(
    success("Course revenue export link", {
      downloadUrl: "/course-revenue.xlsx",
    })
  )
);

// =========================
// WALLET
// =========================
router.get("/wallet", (req, res) =>
  res.json(success("Wallet balance fetched", { balance: 500 }))
);
router.post("/wallet/credit", (req, res) =>
  res.json(success("Wallet credited successfully"))
);
router.post("/wallet/debit", (req, res) =>
  res.json(success("Wallet debited successfully"))
);
router.get("/wallet/transactions", (req, res) =>
  res.json(
    success("Wallet transactions fetched", [
      { id: 1, type: "credit", amount: 200 },
    ])
  )
);

// WALLET PAYMENTS
router.post("/wallet/payment/order", (req, res) =>
  res.json(success("Payment order created", { orderId: "order123" }))
);
router.post("/wallet/payment/verify", (req, res) =>
  res.json(success("Payment verified successfully"))
);

// =========================
// MEMBERSHIP
// =========================
router.get("/memberships/plans", (req, res) =>
  res.json(success("Membership plans fetched", [{ plan: "Gold" }]))
);
router.get("/memberships/isMentor", (req, res) =>
  res.json(success("Mentor status fetched", { status: true }))
);
router.get("/memberships/active", (req, res) =>
  res.json(success("Active membership fetched", { plan: "Gold" }))
);
router.post("/memberships/checkout/:planId", (req, res) =>
  res.json(
    success(`Membership checkout started`, { planId: req.params.planId })
  )
);
router.post("/memberships/verify", (req, res) =>
  res.json(success("Membership verified successfully"))
);
router.post("/memberships/wallet/:planId", (req, res) =>
  res.json(
    success("Membership purchased with wallet", { planId: req.params.planId })
  )
);
router.get("/memberships/orders", (req, res) =>
  res.json(success("Membership orders fetched", [{ txnId: "txn1" }]))
);
router.get("/memberships/orders/:txnId", (req, res) =>
  res.json(
    success("Membership order details fetched", {
      txnId: req.params.txnId,
      status: "Success",
    })
  )
);
router.get("/memberships/orders/:txnId/receipt", (req, res) =>
  res.json(
    success("Membership receipt fetched", { receiptUrl: "/receipt.pdf" })
  )
);

// =========================
// SLOTS
// =========================
router.post("/slots", (req, res) =>
  res.json(success("Slot created successfully", { slotId: "s1" }))
);
router.get("/slots", (req, res) =>
  res.json(success("Slots fetched", [{ id: "s1" }]))
);
router.put("/slots/:slotId", (req, res) =>
  res.json(success("Slot updated successfully"))
);
router.delete("/slots/:slotId", (req, res) =>
  res.json(success("Slot deleted successfully"))
);
router.get("/slots/stats", (req, res) =>
  res.json(success("Slot statistics fetched", { slots: [] }))
);
router.get("/slots/:slotId/bookings", (req, res) =>
  res.json(
    success("Slot booking details fetched", {
      id: req.params.slotId,
      booking: [],
    })
  )
);


// Instructor creates offer
router.post("/courses/:courseId/offers", (req, res) => {
  res.json({
    status: "success",
    message: "Offer created successfully and sent for admin approval",
    data: { offerId: "offer123", status: "pending" },
  });
});

// Instructor views offers
router.get("/offers", (req, res) => {
  res.json({
    status: "success",
    data: [
      { offerId: "offer123", courseId: "c1", discountPercent: 30, status: "pending" },
    ],
  });
});



// Create coupon (Instructor requests approval)
router.post("/coupons", (req, res) => {
  

  res.json({
    status: "success",
    message: "Coupon created and sent for admin approval",
    data: {
      couponId: "coup123",
    
      status: "pending", // pending until admin approves
    },
  });
});

// Get all coupons by instructor
router.get("/coupons", (req, res) => {
  res.json({
    status: "success",
    data: [
      {
        couponId: "coup123",
        courseId: "course456",
        code: "REACT30",
        discountPercent: 30,
        startDate: "2025-08-01",
        endDate: "2025-08-10",
        usageLimit: 50,
        usedCount: 0,
        status: "pending",
      },
    ],
  });
});

// Get single coupon details
router.get("/coupons/:couponId", (req, res) => {
  res.json({
    status: "success",
    data: {
      couponId: req.params.couponId,
      courseId: "course456",
      code: "REACT30",
      discountPercent: 30,
      startDate: "2025-08-01",
      endDate: "2025-08-10",
      usageLimit: 50,
      usedCount: 10,
      status: "approved",
    },
  });
});




export default router;
