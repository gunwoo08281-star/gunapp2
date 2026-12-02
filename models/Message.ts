import { Schema, model, models } from "mongoose";

// 연락 폼으로 들어온 메시지. 방문자의 IP 같은 부가 정보는 저장하지 않습니다(최소 수집 원칙).
const messageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 50 },
    // 이메일은 더 이상 받지 않습니다. 예전에 저장된 메시지의 값만 남아 있으므로 선택 항목으로 둡니다.
    email: { type: String, trim: true, lowercase: true, maxlength: 254, default: "" },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    read: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const Message = models.Message || model("Message", messageSchema);
