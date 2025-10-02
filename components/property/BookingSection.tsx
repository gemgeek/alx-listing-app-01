const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  // Note: Date logic will be added in a future task
  return (
    <div className="bg-white p-6 shadow-lg rounded-lg border sticky top-24">
      <h3 className="text-2xl font-bold">${price} <span className="font-normal text-base">/ night</span></h3>
      <div className="mt-4 border rounded-lg p-2">
        <div className="grid grid-cols-2">
          <div className="p-2 border-r">
            <label className="block text-xs font-bold">CHECK-IN</label>
            <input type="date" className="border-none w-full mt-1" />
          </div>
          <div className="p-2">
            <label className="block text-xs font-bold">CHECKOUT</label>
            <input type="date" className="border-none w-full mt-1" />
          </div>
        </div>
      </div>
      <button className="mt-4 w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300">
        Reserve now
      </button>
      <div className="mt-4 text-center text-sm text-gray-500">
        <p>You won't be charged yet</p>
      </div>
    </div>
  );
};

export default BookingSection;