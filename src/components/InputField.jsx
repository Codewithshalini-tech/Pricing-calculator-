export default function InputField({ label, value, setValue }) {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 mb-1">{label}</label>
      <input
        type="number"
        value={value === 0 ? '' : value}  // Show empty string if value is 0
         placeholder="Enter value"
        onChange={(e) => setValue(parseFloat(e.target.value) || 0)}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
}
