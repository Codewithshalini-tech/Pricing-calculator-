import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import InputField from './components/InputField';
import Button from './components/Button';
import TotalDisplay from './components/TotalDisplay';
import HowItWorks from './components/HowitWorks';
import FAQ from './components/FAQ';
import { calculateTotal } from './utils/calculateTotal';

export default function App() {
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleCalculate = () => {
    setTotal(calculateTotal({ price, quantity, shipping, discount }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      
      {/* HEADER */}
      <Header />

      {/* MAIN CONTENT */}
      <main className="flex-1 bg-transparent">


        {/* Calculator Section */}
        <section className="flex justify-center items-center py-16 px-4">
          <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow-lg">
            <InputField label="Product Price (₹)" value={price} setValue={setPrice} />
            <InputField label="Quantity" value={quantity} setValue={setQuantity} />
            <InputField label="Shipping (₹)" value={shipping} setValue={setShipping} />
            <InputField label="Discount (%)" value={discount} setValue={setDiscount} />

            <Button text="Calculate Total" onClick={handleCalculate} />
            <TotalDisplay total={total} />
          </div>
        </section>

        {/* HOW IT WORKS */}
        <HowItWorks />

        {/* FAQ */}
        <FAQ />

      </main>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
