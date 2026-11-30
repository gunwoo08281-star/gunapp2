import { Schema, model, models } from "mongoose";

// 연락 폼으로 들어온 메시지. 방문자의 IP 같은 부가 정보는 저장하지 않습니다(최소 수집 원칙).
const messageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 50 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Message = models.Message || model("Message", messageSchema);
