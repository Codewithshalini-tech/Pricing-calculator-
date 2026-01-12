export default function HowItWorks() {
  const steps = [
    {
      title: 'Enter Product Price',
      description: 'Provide the base price of the product you want to calculate.'
    },
    {
      title: 'Add Quantity',
      description: 'Mention how many units you are purchasing.'
    },
    {
      title: 'Include Shipping & Discount',
      description: 'Add shipping charges and subtract any applicable discounts.'
    },
    {
      title: 'Get Final Price',
      description: 'Click calculate to instantly see the final payable amount.'
    }
  ];

  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
           How It Works ?
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold text-lg">
                {index + 1}
              </div>
              <h3 className="font-semibold text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
