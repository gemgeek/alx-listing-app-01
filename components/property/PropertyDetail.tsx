import { type PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="container mx-auto p-4 md:p-6">
      {/* Property Header */}
      <h1 className="text-3xl md:text-4xl font-bold">{property.name}</h1>
      <div className="flex items-center space-x-4 mt-2 text-gray-700">
        <span className="text-yellow-500 font-semibold">★ {property.rating}</span>
        <span>·</span>
        <span className="underline">{property.reviews.length} reviews</span>
        <span>·</span>
        <span className="underline">{property.address.city}, {property.address.country}</span>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mt-6 rounded-xl overflow-hidden" style={{ height: '50vh' }}>
        <div className="md:col-span-2 h-full">
          <img src={property.image} alt={property.name} className="w-full h-full object-cover" />
        </div>
        <div className="hidden md:grid grid-cols-1 grid-rows-2 gap-2 h-full">
          <img src={property.images[0]} alt="view 1" className="w-full h-full object-cover" />
          <img src={property.images[1]} alt="view 2" className="w-full h-full object-cover" />
        </div>
         <div className="hidden md:grid grid-cols-1 grid-rows-2 gap-2 h-full">
          <img src={property.images[2]} alt="view 3" className="w-full h-full object-cover" />
          <img src={property.images[0]} alt="view 4" className="w-full h-full object-cover" />
        </div>
      </div>
      
      {/* Main Content & Booking Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-16 mt-8">
        <div className="lg:col-span-2">
          {/* Description */}
          <div className="pb-8 border-b">
            <h2 className="text-2xl font-semibold">Description</h2>
            <p className="mt-4 text-gray-700">{property.description}</p>
          </div>

          {/* Amenities */}
          <div className="mt-8 pb-8 border-b">
            <h2 className="text-2xl font-semibold">What this place offers</h2>
            <ul className="grid grid-cols-2 gap-4 mt-4">
              {property.category.map((amenity, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  <span className="mr-2">✓</span> {amenity}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Reviews */}
          <ReviewSection reviews={property.reviews} />
        </div>

        {/* Booking Section (Right Column) */}
        <div>
          <BookingSection price={property.price} />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;