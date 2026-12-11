import { db } from "@/prisma/db";
import { betterAuth } from "better-auth";
import { prisma8Adapter } from "better-auth-adapter-prisma8";

export const auth = betterAuth({
  database: prisma8Adapter(db, {
    provider: "postgresql",
    transaction: true,
  }),
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
});
