import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import {
  handleSendEmail,
  handleBatchSend,
  handleGetContacts,
} from "../controllers/email.controller.js";

const router = Router();

router.post("/send", requireAuth, handleSendEmail);
router.post("/batch", requireAuth, handleBatchSend);
router.get("/contacts", requireAuth, handleGetContacts);

export default router;
