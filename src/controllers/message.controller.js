import crypto from "crypto";
import messageModel from "../models/message.model.js";

function generateSixDigitCode() {
  const bytes = new Uint32Array(1);
  crypto.getRandomValues(bytes);
  return String(bytes[0] % 1_000_000).padStart(6, "0");
}

async function createMessage(req, res) {
  try {
    const { message, extra } = req.body;

    if (typeof message !== "string" || message.trim() === "") {
      return res.status(400).json({
        message: "Enter Message First",
      });
    }

    const codeNumber = generateSixDigitCode();
    const expiresAt = Date.now() + 5 * 60 * 1000;

    const created = await messageModel.create({
      message: message.trim(),
      extra,
      code: codeNumber,
      expiresAt,
      consumedAt: null,
    });

    return res.status(201).json({
      message: created.message,
      _id: created._id,
      code: created.code,
      expire: created.expiresAt,
    });
  } catch (err) {
    console.error("Error", err);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

async function getMessage(req, res) {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(401).json({
        message: "Code Is Required",
      });
    }

    const now = new Date();
    const foundMessage = await messageModel.findOneAndUpdate(
      {
        code: String(code).trim(),
        consumedAt: null,
        expiresAt: { $gt: now },
      },
      {
        $set: { consumedAt: now },
      },
      {
        returnDocument: "after",
      }
    );

    if (!foundMessage) {
      return res.status(404).json({
        message: "Message not found, already read, or expired",
      });
    }

    return res.status(200).json({
      message: foundMessage,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

export { createMessage, getMessage };