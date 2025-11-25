import { useState, useEffect } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { HelpCircle, Package, Truck, CreditCard, RefreshCw, Shield, MessageCircle } from "lucide-react";
import { getSiteSetting } from "@/db/api";

const faqs = [
  {
    category: "Orders & Shipping",
    icon: Package,
    questions: [
      {
        q: "How long does shipping take?",
        a: "Standard shipping typically takes 3-5 business days within the continental US. Express shipping (1-2 days) is also available at checkout. International shipping times vary by destination."
      },
      {
        q: "Do you ship internationally?",
        a: "Yes! We ship to most countries worldwide. Shipping costs and delivery times vary by location. International orders may be subject to customs duties and taxes."
      },
      {
        q: "How can I track my order?",
        a: "Once your order ships, you'll receive a tracking number via email. You can also track your order by logging into your account and viewing your order history."
      },
      {
        q: "What if my order arrives damaged?",
        a: "We take great care in packaging our products. If your order arrives damaged, please contact us within 48 hours with photos, and we'll send a replacement or issue a full refund."
      }
    ]
  },
  {
    category: "Products",
    icon: Package,
    questions: [
      {
        q: "Are your products organic?",
        a: "Yes! All our coconut products are certified organic and sourced from sustainable farms. We work directly with farmers who follow organic farming practices without pesticides or harmful chemicals."
      },
      {
        q: "How should I store coconut products?",
        a: "Coconut oil should be stored in a cool, dry place away from direct sunlight. Coconut water and milk should be refrigerated after opening and consumed within 3-5 days. Dried coconut products can be stored in an airtight container."
      },
      {
        q: "What's the shelf life of your products?",
        a: "Coconut oil: 2 years unopened, 1 year after opening. Coconut water: 12 months unopened, 3-5 days refrigerated after opening. Dried coconut: 6-12 months in an airtight container."
      },
      {
        q: "Are your products suitable for vegans?",
        a: "Absolutely! All our coconut products are 100% plant-based and suitable for vegans and vegetarians."
      }
    ]
  },
  {
    category: "Farm Direct Orders",
    icon: Truck,
    questions: [
      {
        q: "What is the Farm Direct program?",
        a: "Our Farm Direct program allows you to order fresh coconuts in bulk directly from certified organic farms. You get wholesale prices and support sustainable farming practices."
      },
      {
        q: "What's the minimum order for farm direct?",
        a: "Minimum orders vary by farm, typically starting at 10kg. Each farm page displays their specific minimum order requirements."
      },
      {
        q: "How fresh are the coconuts?",
        a: "Coconuts are harvested fresh upon order confirmation and shipped directly from the farm. You'll receive them within 5-7 days of harvest for maximum freshness."
      },
      {
        q: "Can I visit the farms?",
        a: "Some of our partner farms offer tours and visits. Please contact the specific farm through their profile page to inquire about visiting opportunities."
      }
    ]
  },
  {
    category: "Payment & Security",
    icon: CreditCard,
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards (Visa, Mastercard, American Express, Discover), debit cards, and digital wallets through our secure Stripe payment gateway."
      },
      {
        q: "Is my payment information secure?",
        a: "Yes! We use Stripe for payment processing, which is PCI-DSS compliant. We never store your credit card information on our servers."
      },
      {
        q: "Can I save my payment information?",
        a: "For security reasons, we don't store payment information. However, you can use Stripe's secure payment methods to save your information with them for faster checkout."
      },
      {
        q: "Do you offer payment plans?",
        a: "Currently, we don't offer payment plans. However, we occasionally run promotions and discounts. Subscribe to our newsletter to stay updated!"
      }
    ]
  },
  {
    category: "Returns & Refunds",
    icon: RefreshCw,
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a 30-day satisfaction guarantee. If you're not completely satisfied with your purchase, contact us for a return authorization. Products must be unopened and in original packaging."
      },
      {
        q: "How do I initiate a return?",
        a: "Log into your account, go to your order history, and click 'Request Return' on the order. You can also contact our customer service team for assistance."
      },
      {
        q: "When will I receive my refund?",
        a: "Refunds are processed within 5-7 business days after we receive your return. The refund will be credited to your original payment method."
      },
      {
        q: "Are there any items that can't be returned?",
        a: "For hygiene reasons, opened food products cannot be returned unless defective. Farm direct orders have different return policies - please check with the specific farm."
      }
    ]
  },
  {
    category: "Account & Privacy",
    icon: Shield,
    questions: [
      {
        q: "Do I need an account to place an order?",
        a: "No, you can checkout as a guest. However, creating an account allows you to track orders, save addresses, maintain a wishlist, and access exclusive member benefits."
      },
      {
        q: "How do I reset my password?",
        a: "Click 'Forgot Password' on the login page and enter your email. You'll receive a password reset link within a few minutes."
      },
      {
        q: "How is my personal information used?",
        a: "We only use your information to process orders and improve your shopping experience. We never sell your data to third parties. Read our Privacy Policy for details."
      },
      {
        q: "Can I delete my account?",
        a: "Yes, you can request account deletion by contacting our customer service team. Please note that order history will be retained for legal and accounting purposes."
      }
    ]
  }
];

export default function FAQ() {
  const [contactEmail, setContactEmail] = useState("info@cocobloom.com");

  useEffect(() => {
    loadContactEmail();
  }, []);

  const loadContactEmail = async () => {
    try {
      const settings = await getSiteSetting("contact_info");
      if (settings?.value?.email) {
        setContactEmail(settings.value.email);
      }
    } catch (error) {
      console.error("Error loading contact email:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-muted/10 to-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-secondary text-primary-foreground py-20 xl:py-28">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djEyaC00VjM0aDR6bTAtMTB2OGgtNHYtOGg0eiIvPjwvZz48L2c+PC9zdmc+')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 px-4 py-2 rounded-full mb-6">
              <HelpCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Help Center</span>
            </div>
            <h1 className="text-4xl xl:text-6xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg xl:text-xl text-primary-foreground/90">
              Find answers to common questions about our products, shipping, and services
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-8">
            {faqs.map((category, idx) => (
              <Card key={idx} className="overflow-hidden">
                <CardHeader className="bg-muted/30">
                  <CardTitle className="flex items-center gap-3 text-2xl">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    {category.category}
                  </CardTitle>
                  <CardDescription>
                    Common questions about {category.category.toLowerCase()}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <Accordion type="single" collapsible className="w-full">
                    {category.questions.map((faq, qIdx) => (
                      <AccordionItem key={qIdx} value={`item-${idx}-${qIdx}`}>
                        <AccordionTrigger className="text-left hover:text-primary">
                          {faq.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {faq.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center">
            <CardHeader>
              <div className="mx-auto p-4 bg-primary/10 rounded-full w-fit mb-4">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Still Have Questions?</CardTitle>
              <CardDescription className="text-base">
                Can't find the answer you're looking for? Our customer service team is here to help.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col xl:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" className="w-full xl:w-auto">
                    Contact Support
                  </Button>
                </Link>
                <a href={`mailto:${contactEmail}`}>
                  <Button size="lg" variant="outline" className="w-full xl:w-auto">
                    Email Us
                  </Button>
                </a>
              </div>
              <p className="text-sm text-muted-foreground">
                Average response time: 24 hours
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
