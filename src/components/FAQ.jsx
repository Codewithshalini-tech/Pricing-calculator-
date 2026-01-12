import { useState } from 'react';

const faqData = [
  {
    question: 'What is a pricing calculator?',
    answer: 'It helps you calculate the final price based on product price, quantity, shipping, and discount.'
  },
  {
    question: 'Is this calculator free?',
    answer: 'Yes, this pricing calculator is completely free to use.'
  },
  {
    question: 'Does it work on mobile?',
    answer: 'Yes, the app is fully responsive and works on all devices.'
  },
  {
    question: 'Can I include taxes in the calculation?',
    answer: 'No, this calculator only sums product price, quantity, shipping, and discount. You’ll need to add taxes separately if required.'
  },
  {
    question:'Can I save or export my calculation?',
    answer:'Currently, the calculator does not save data or export results. You can copy the total manually for your records.'
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions ?</h2>

      {faqData.map((item, index) => (
        <div
          key={index}
          className="mb-4 border rounded-lg overflow-hidden"
        >
          <button
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
            className="w-full text-left px-6 py-4 bg-white font-medium flex justify-between items-center"
          >
            {item.question}
            <span>{openIndex === index ? '-' : '+'}</span>
          </button>

          {openIndex === index && (
            <div className="px-6 py-4 bg-gray-50 text-gray-600">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
