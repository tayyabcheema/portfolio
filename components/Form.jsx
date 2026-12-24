"use client";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  User,
  MailIcon,
  ArrowRightIcon,
  MessageSquare,
  Phone,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";

const Form = () => {
  const formref = useRef();
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending message...");
    setIsSending(true);

    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_SERVICE_ID,
        process.env.NEXT_PUBLIC_TEMPLATE_ID,
        formref.current,
        process.env.NEXT_PUBLIC_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("Message sent — thanks for reaching out. I'll reply soon.");
          formref.current.reset();
        },
        (error) => {
          console.error("Email send failed:", error);
          setStatus("Message could not be sent. Please email me directly instead.");
        }
      )
      .finally(() => setIsSending(false));
  };

  useEffect(() => {
    if (!status) return;
    const timer = setTimeout(() => setStatus(""), 6000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <form ref={formref} onSubmit={handleSubmit} className="flex flex-col gap-y-4">
      {/* Input Name */}
      <div className="relative flex items-center">
        <label htmlFor="name" className="sr-only">
          Name
        </label>
        <Input
          type="text"
          name="user_name"
          id="name"
          placeholder="Name"
          autoComplete="name"
          required
        />
        <User
          className="pointer-events-none absolute right-6"
          size={20}
          aria-hidden="true"
        />
      </div>

      {/* Input Email */}
      <div className="relative flex items-center">
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <Input
          type="email"
          name="user_email"
          id="email"
          placeholder="Email"
          autoComplete="email"
          required
        />
        <MailIcon
          className="pointer-events-none absolute right-6"
          size={20}
          aria-hidden="true"
        />
      </div>

      {/* Input Message */}
      <div className="relative flex items-center">
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="Message"
          required
        />
        <MessageSquare
          className="pointer-events-none absolute right-6 top-4"
          size={20}
          aria-hidden="true"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2 sm:flex-row">
        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isSending}
          className="flex w-full items-center gap-x-1 sm:w-auto"
        >
          {isSending ? "Sending..." : "Let's talk"}{" "}
          <ArrowRightIcon size={20} aria-hidden="true" />
        </Button>

        {/* WhatsApp Button */}
        <Button
          asChild
          variant="outline"
          className="w-full border-emerald-500/50 bg-emerald-500/10 text-emerald-800 hover:bg-emerald-500/20 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200 sm:w-auto"
        >
          <a
            href={`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
              "Hi Tayyab, I'd like to talk about an IT support role."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp <Phone size={20} aria-hidden="true" />
          </a>
        </Button>
      </div>

      {status && (
        <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
          {status}
        </p>
      )}
    </form>
  );
};

export default Form;
