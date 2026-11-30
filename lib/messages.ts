import { connection } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "./mongodb";
import { Message } from "@/models/Message";

export type MessageItem = {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
};

type MessageDoc = {
  _id: unknown;
  name: string;
  email: string;
  message: string;
  read?: boolean;
  createdAt?: Date;
};

export async function createMessage(input: { name: string; email: string; message: string }) {
  await connection();
  await connectDB();
  await Message.create(input);
}

export async function getMessages(): Promise<MessageItem[]> {
  await connection();
  await connectDB();
  const docs = (await Message.find().sort({ createdAt: -1 }).limit(200).lean()) as MessageDoc[];
  return docs.map((d) => ({
    id: String(d._id),
    name: d.name,
    email: d.email,
    message: d.message,
    read: Boolean(d.read),
    createdAt: d.createdAt ? d.createdAt.toISOString() : "",
  }));
}

export async function setMessageRead(id: string, read: boolean) {
  if (!isValidObjectId(id)) return;
  await connection();
  await connectDB();
  await Message.findByIdAndUpdate(id, { $set: { read } });
}

export async function deleteMessage(id: string) {
  if (!isValidObjectId(id)) return;
  await connection();
  await connectDB();
  await Message.findByIdAndDelete(id);
}
