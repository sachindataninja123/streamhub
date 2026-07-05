import { X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const SubscribersModal = ({ open, onClose, subscribers }) => {
  if (!open) return null;
  const navigate = useNavigate();

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl w-full max-w-md max-h-[80vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-lg font-semibold">
            Subscribers ({subscribers?.length})
          </h2>

          <button onClick={onClose} className="cursor-pointer">
            <X size={22} />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto max-h-[65vh]">
          {subscribers?.length === 0 ? (
            <p className="text-center py-10 text-gray-500">
              No subscribers yet.
            </p>
          ) : (
            subscribers?.map((item) => (
              <div
                key={item.subscriber._id}
                className="flex justify-between items-center px-5 py-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.subscriber.avatar.url}
                    alt=""
                    className="w-12 h-12 rounded-full object-cover"
                  />

                  <button
                    onClick={() => {
                      onClose();
                      navigate(`/channel/${item.subscriber.username}`);
                    }}
                    className="font-medium hover:text-red-600"
                  >
                    {item.subscriber.username}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SubscribersModal;
