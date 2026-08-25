import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Please add your name").max(120),
  email: z.string().email("Please add a valid email"),
  message: z.string().min(10, "A little more detail helps").max(4000),
});

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    console.info("[portfolio:contact]", {
      name: data.name,
      email: data.email,
      length: data.message.length,
      at: new Date().toISOString(),
    });

    return { ok: true as const };
  });
