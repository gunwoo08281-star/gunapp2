import { Schema, model, models } from "mongoose";

// "초기 데이터를 이미 넣었는가" 같은 한 번만 일어나야 하는 표시를 저장합니다.
const settingSchema = new Schema({
  key: { type: String, required: true, unique: true },
  value: { type: String, default: "" },
});

export const Setting = models.Setting || model("Setting", settingSchema);
