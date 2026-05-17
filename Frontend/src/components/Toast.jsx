import { motion, AnimatePresence } from 'framer-motion';
import { IoCheckmarkCircle, IoAlertCircle, IoInformationCircle, IoClose } from 'react-icons/io5';

const Toast = ({ message, type = 'success', onClose, isVisible }) => {
  const icons = {
    success: <IoCheckmarkCircle size={24} />,
    error: <IoAlertCircle size={24} />,
    info: <IoInformationCircle size={24} />,
  };
  
  const colors = {
    success: 'bg-success',
    error: 'bg-error',
    info: 'bg-blue-500',
  };
  
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className={`fixed top-4 right-4 z-50 ${colors[type]} text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3`}
        >
          {icons[type]}
          <span className="flex-1">{message}</span>
          <button
            onClick={onClose}
            className="hover:opacity-80 transition-opacity"
          >
            <IoClose size={20} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
