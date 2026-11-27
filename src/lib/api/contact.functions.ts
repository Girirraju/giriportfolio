import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { getServerConfig } from "../config.server";

const contactSubmissionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  subject: z.enum(["Collaboration", "Internship", "Project", "Other"]),
  message: z.string().trim().min(10).max(2000),
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator(contactSubmissionSchema)
  .handler(async ({ data }) => {
    const config = getServerConfig();
    const submittedAt = new Date().toISOString();
    const referenceId = `msg_${Date.now().toString(36)}`;
    const payload = {
      ...data,
      referenceId,
      submittedAt,
      source: "giridharan-portfolio-contact-form",
    };

    if (config.contactWebhookUrl) {
      const response = await fetch(config.contactWebhookUrl, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Contact webhook failed with status ${response.status}`);
      }
    } else {
      console.info("Contact submission received without CONTACT_WEBHOOK_URL configured.", payload);
    }

    return {
      ok: true,
      referenceId,
    };
  });
