import type { ObjectId } from "mongodb";


export type Book = {
  title: string;
  author: string;
  pages: number;
};

export type BookRecord = Book & {
  _id: ObjectId;
  createdAt: Date;
  updatedAt: Date;
};