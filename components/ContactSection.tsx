"use client";

import { useForm, ValidationError } from "@formspree/react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import ScrollReveal from "@/components/ScrollReveal";
import { useEffect } from "react";

const ContactSection = () => {
  const { toast } = useToast();
  const [state, handleSubmit] = useForm("xreayjej");

  useEffect(() => {
    if (state.succeeded) {
      toast({
        title: "Message sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      // Reset form after success
      const formElement = document.getElementById(
        "contact-form",
      ) as HTMLFormElement;
      if (formElement) formElement.reset();
    }
  }, [state.succeeded, toast]);

  return (
    <section id="contact" className="mb-24 scroll-mt-24">
      <ScrollReveal>
        <div className="max-w-lg">
          <p className="text-muted-foreground leading-relaxed mb-8">
            I'm always open to new opportunities and interesting projects.
            Whether you have a question, want to collaborate, or just want to
            say hi — feel free to reach out and I'll get back to you as soon as
            I can. And yes, the form below actually works… I promise it won’t
            disappear into the void of the internet 😄
          </p>
          <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label
                htmlFor="name"
                className="text-foreground text-sm mb-1.5 block"
              >
                Name
              </Label>
              <Input
                id="name"
                name="name"
                required
                placeholder="Your name"
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/80"
              />
              <ValidationError
                prefix="Name"
                field="name"
                errors={state.errors}
                className="text-destructive text-xs mt-1"
              />
            </div>
            <div>
              <Label
                htmlFor="email"
                className="text-foreground text-sm mb-1.5 block"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                name="email"
                required
                placeholder="your@email.com"
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/80"
              />
              <ValidationError
                prefix="Email"
                field="email"
                errors={state.errors}
                className="text-destructive text-xs mt-1"
              />
            </div>
            <div>
              <Label
                htmlFor="message"
                className="text-foreground text-sm mb-1.5 block"
              >
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                required
                placeholder="Your message..."
                rows={5}
                className="bg-secondary border-border text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/80"
              />
              <ValidationError
                prefix="Message"
                field="message"
                errors={state.errors}
                className="text-destructive text-xs mt-1"
              />
            </div>
            <Button
              type="submit"
              disabled={state.submitting}
              className="border border-primary bg-background text-primary hover:bg-primary/10 font-medium"
            >
              {state.submitting ? "Sending..." : "Send Message"}
            </Button>
            {state.succeeded && (
              <p className="text-sm text-green-600 dark:text-green-500 mt-2">
                Thanks for your message! I'll get back to you soon.
              </p>
            )}
          </form>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default ContactSection;
