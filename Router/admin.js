import express from "express";
const router = express.Router();

// Standardized Response Helper
const successResponse = (message, data = {}) => ({
  status: "success",
  message,
  data,
});

// =============================
// AUTH
// =============================
router.post("/auth/login", (req, res) =>
  res.json(
    successResponse("Admin login successful", { token: "mock-jwt-token" })
  )
);
router.post("/auth/logout", (req, res) =>
  res.json(successResponse("Admin logout successful"))
);

// =============================
// USERS
// =============================
router.get("/users", (req, res) =>
  res.json(
    successResponse("All users fetched", [{ id: "u1", name: "John Doe" }])
  )
);
router.patch("/users/:email/block", (req, res) =>
  res.json(successResponse(`User ${req.params.email} blocked`))
);

// =============================
// INSTRUCTORS
// =============================
router.get("/instructors", (req, res) =>
  res.json(
    successResponse("All instructors fetched", [
      { id: "i1", name: "Jane Instructor" },
    ])
  )
);
router.patch("/instructors/:email/block", (req, res) =>
  res.json(successResponse(`Instructor ${req.params.email} blocked`))
);

// =============================
// VERIFICATION REQUESTS
// =============================
router.get("/verification/requests", (req, res) =>
  res.json(successResponse("All verification requests", []))
);
router.get("/verification/requests/:email", (req, res) =>
  res.json(
    successResponse("Verification request fetched", {
      email: req.params.email,
      status: "pending",
    })
  )
);
router.post("/verification/approve", (req, res) =>
  res.json(successResponse("Verification request approved"))
);

// =============================
// CATEGORIES
// =============================
router.get("/categories", (req, res) =>
  res.json(successResponse("Categories fetched", []))
);
router.get("/categories/:categoryId", (req, res) =>
  res.json(successResponse("Category fetched", { id: req.params.categoryId }))
);
router.post("/categories", (req, res) =>
  res.json(successResponse("Category created"))
);
router.put("/categories/:categoryId", (req, res) =>
  res.json(successResponse(`Category ${req.params.categoryId} updated`))
);
router.patch("/categories/:categoryId/toggle-listing", (req, res) =>
  res.json(successResponse(`Category ${req.params.categoryId} listing toggled`))
);

// =============================
// COURSES
// =============================
router.get("/courses", (req, res) =>
  res.json(successResponse("Courses fetched", []))
);
router.get("/courses/:courseId", (req, res) =>
  res.json(
    successResponse("Course details fetched", { id: req.params.courseId })
  )
);
router.patch("/courses/:courseId/toggle-listing", (req, res) =>
  res.json(successResponse(`Course ${req.params.courseId} listing updated`))
);
router.patch("/courses/:courseId/toggle-verification", (req, res) =>
  res.json(
    successResponse(`Course ${req.params.courseId} verification toggled`)
  )
);

// =============================
// WALLET
// =============================
router.get("/wallet", (req, res) =>
  res.json(successResponse("Wallet balance fetched", { balance: 1000 }))
);
router.post("/wallet/credit", (req, res) =>
  res.json(successResponse("Wallet credited"))
);
router.post("/wallet/debit", (req, res) =>
  res.json(successResponse("Wallet debited"))
);
router.get("/wallet/transactions", (req, res) =>
  res.json(successResponse("Wallet transactions fetched", []))
);

// Wallet Payments
router.post("/wallet/payment/order", (req, res) =>
  res.json(
    successResponse("Payment order created", { orderId: "mock_order_123" })
  )
);
router.post("/wallet/payment/verify", (req, res) =>
  res.json(successResponse("Payment verified"))
);

// =============================
// MEMBERSHIP PLANS
// =============================
router.get("/memberships/plans", (req, res) =>
  res.json(successResponse("Membership plans fetched", []))
);
router.get("/memberships/plans/:membershipId", (req, res) =>
  res.json(
    successResponse("Membership plan fetched", { id: req.params.membershipId })
  )
);
router.post("/memberships/plans", (req, res) =>
  res.json(successResponse("Membership plan created"))
);
router.put("/memberships/plans/:membershipId", (req, res) =>
  res.json(successResponse(`Membership ${req.params.membershipId} updated`))
);
router.delete("/memberships/plans/:membershipId", (req, res) =>
  res.json(successResponse(`Membership ${req.params.membershipId} deleted`))
);
router.patch("/memberships/plans/:membershipId/toggle-status", (req, res) =>
  res.json(
    successResponse(`Membership ${req.params.membershipId} status toggled`)
  )
);

// =============================
// MEMBERSHIP PURCHASE HISTORY
// =============================
router.get("/memberships/purchases", (req, res) =>
  res.json(successResponse("Membership purchase history fetched", []))
);
router.get("/memberships/purchases/:txnId", (req, res) =>
  res.json(
    successResponse("Membership purchase details fetched", {
      transactionId: req.params.txnId,
    })
  )
);

// =============================
// DASHBOARD
// =============================
router.get("/dashboard", (req, res) =>
  res.json(successResponse("Dashboard data fetched", {}))
);
router.get("/dashboard/course-sales-report", (req, res) =>
  res.json(successResponse("Course sales report fetched", []))
);
router.get("/dashboard/membership-sales-report", (req, res) =>
  res.json(successResponse("Membership sales report fetched", []))
);
router.get("/dashboard/course-sales-report/export", (req, res) =>
  res.json(
    successResponse("Course report export link", {
      file: "mock_course_report.csv",
    })
  )
);
router.get("/dashboard/membership-sales-report/export", (req, res) =>
  res.json(
    successResponse("Membership report export link", {
      file: "mock_membership_report.csv",
    })
  )
);


router.get("/offers", (req, res) => {
  res.json({
    status: "success",
    data: [
      {
        offerId: "offer123",
        courseId: "c1",
        discountPercent: 30,
        instructor: "Instructor A",
        status: "pending",
      },
    ],
  });
});

// Admin approves offer
router.patch("/offers/:offerId/approve", (req, res) => {
  res.json({
    status: "success",
    message: "Offer approved",
    data: { offerId: req.params.offerId, status: "approved" },
  });
});

// Admin rejects offer
router.patch("/offers/:offerId/reject", (req, res) => {
  res.json({
    status: "success",
    message: "Offer rejected",
    data: { offerId: req.params.offerId, status: "rejected" },
  });
});


// List all pending coupons for review
router.get("/coupons/pending", (req, res) => {
  res.json({
    status: "success",
    data: [
      {
        couponId: "coup123",
        courseId: "course456",
        instructorId: "inst789",
        code: "REACT30",
        discountPercent: 30,
        startDate: "2025-08-01",
        endDate: "2025-08-10",
        usageLimit: 50,
        status: "pending",
      },
    ],
  });
});

// Approve a coupon
router.patch("/coupons/:couponId/approve", (req, res) => {
  res.json({
    status: "success",
    message: "Coupon approved successfully",
    data: { status: "approved" },
  });
});

// Reject a coupon
router.patch("/coupons/:couponId/reject", (req, res) => {

  res.json({
    status: "success",
    message: "Coupon rejected",
    data: { status: "rejected" },
  });
});



export default router;
