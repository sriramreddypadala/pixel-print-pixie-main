import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "Is the software available for download?",
      answer: "This website explains pixxel8's features. To test or deploy the software at your venue, please book a demo — our team will guide installation and hardware setup.",
    },
    {
      question: "Which printers are supported?",
      answer: "Pixxel8 supports commonly used thermal and dye-sublimation printers via local print drivers. We'll discuss hardware compatibility during demos.",
    },
    {
      question: "Can I remove pose suggestions?",
      answer: "Yes — pose suggestions are optional and can be toggled in settings. You can customize the experience to match your venue's needs.",
    },
    {
      question: "Do you offer white-label or enterprise bundles?",
      answer: "Yes — contact sales via the demo form for partnership and white-label options. We offer custom branding, dedicated support, and volume pricing.",
    },
    {
      question: "What payment methods are supported?",
      answer: "pixxel8 integrates with Razorpay and Stripe for on-device payments. We can also discuss custom payment integration during your demo call.",
    },
  ];

  return (
    <section id="faq" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="font-pixel text-xs text-primary mb-4 block">FAQ</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about pixxel8.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-xl border border-border px-6 data-[state=open]:border-primary/50"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
