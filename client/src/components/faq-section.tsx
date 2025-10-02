import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: "balance-check",
    question: "How do I check my gift card balance?",
    answer: "Use our gift card checker tool above by entering your card type, number, expiry date, and security code. You can also check your balance on the retailer's website or by calling customer service."
  },
  {
    id: "expiry",
    question: "Do gift cards expire?",
    answer: "Most gift cards don't expire for at least 5 years from the date of purchase. However, some may have inactivity fees after 12 months of no use. Always check the terms and conditions on your specific card."
  },
  {
    id: "lost-stolen",
    question: "What if my gift card is lost or stolen?",
    answer: "Contact the gift card issuer immediately. If you have the receipt or card number, many companies can freeze the card and issue a replacement. Keep your purchase receipt and register your card when possible."
  },
  {
    id: "buy-gift-card",
    question: "Can I use a gift card to buy another gift card?",
    answer: "This depends on the retailer's policy. Many stores don't allow gift cards to be used for purchasing other gift cards to prevent fraud. Check with the specific retailer for their policy."
  },
  {
    id: "cash-back",
    question: "Can I get cash back from a gift card?",
    answer: "Generally, gift cards cannot be redeemed for cash unless required by state law (usually for balances under $10). Some states have specific regulations about cash redemption for small balances."
  }
];

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleFAQ = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <section id="faq" className="mb-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4" data-testid="faq-title">
          Frequently Asked Questions
        </h2>
        <p className="text-muted" data-testid="faq-description">
          Find answers to common questions about gift cards and how to use them.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqItems.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow border" data-testid={`faq-item-${item.id}`}>
            <button
              onClick={() => toggleFAQ(item.id)}
              className="w-full text-left px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
              data-testid={`faq-button-${item.id}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900" data-testid={`faq-question-${item.id}`}>
                  {item.question}
                </h3>
                {openItems.includes(item.id) ? (
                  <ChevronUp className="text-muted" size={20} data-testid={`faq-icon-up-${item.id}`} />
                ) : (
                  <ChevronDown className="text-muted" size={20} data-testid={`faq-icon-down-${item.id}`} />
                )}
              </div>
            </button>
            {openItems.includes(item.id) && (
              <div className="px-6 pb-4" data-testid={`faq-answer-${item.id}`}>
                <p className="text-muted">{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
