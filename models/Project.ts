import { Schema, model, models } from "mongoose";

// 포트폴리오에 표시되는 프로젝트 한 건. 문자열에는 길이 상한(maxlength)을 두어
// 비정상적으로 큰 입력이 저장되는 것을 스키마 단계에서도 막습니다.
const projectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 60 },
    title: { type: String, required: true, trim: true, maxlength: 80 },
    summary: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, default: "", trim: true, maxlength: 3000 },
    category: { type: String, enum: ["course", "team", "personal"], default: "personal" },
    role: { type: String, default: "", trim: true, maxlength: 100 },
    period: { type: String, default: "", trim: true, maxlength: 50 },
    tech: { type: [String], default: [] },
    features: { type: [String], default: [] },
    learnings: { type: [String], default: [] },
    githubUrl: { type: String, default: "", maxlength: 300 },
    demoUrl: { type: String, default: "", maxlength: 300 },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 100 },
  },
  { timestamps: true },
);

export const Project = models.Project || model("Project", projectSchema);
