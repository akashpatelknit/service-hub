import { Checkbox } from 'antd';

const AssignAddonForm = ({ addons, loading, selectedAddOn, onToggle }) => {
  const formatPrice = (pricing) => `${pricing.currency} ${pricing.price.toFixed(2)}`;

  return (
    <div className="max-w-4xl mx-auto relative">
      {loading ? (
        <div className="text-center py-8 text-gray-500">Loading addons...</div>
      ) : addons.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No addons available</div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto border border-gray-200 rounded-lg p-4">
          {addons
            .filter((addon) => addon.isActive && !addon.isDeleted)
            .map((addon) => (
              <div
                key={addon._id}
                className={`border rounded-lg p-2 cursor-pointer transition-all ${
                  selectedAddOn.includes(addon._id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onClick={() => onToggle(addon._id)}
              >
                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={selectedAddOn.includes(addon._id)}
                    onChange={() => onToggle(addon._id)}
                    onClick={(e) => e.stopPropagation()}
                  />
                  <div className="flex-1 flex justify-between items-start">
                    <span className="font-medium">{addon.name}</span>
                    <span className="text-blue-600 font-medium">{formatPrice(addon.pricing)}</span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}

      {selectedAddOn.length > 0 && (
        <div className="text-sm text-gray-600 mt-2">
          {selectedAddOn.length} addon{selectedAddOn.length !== 1 ? 's' : ''} selected
        </div>
      )}
    </div>
  );
};

export default AssignAddonForm;
