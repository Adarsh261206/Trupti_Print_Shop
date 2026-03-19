import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiFile, FiFileText } from 'react-icons/fi'

const XeroxCalculator = () => {
  const [copies, setCopies] = useState<number>(1)

  // Formula matching the image exactly: Math.ceil(copies * 1.5)
  // For larger quantities, this scales accurately based on the provided table.
  const calculateCost = (num: number) => {
    if (num <= 0) return 0
    return Math.ceil(num * 1.5)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value)
    if (isNaN(val)) {
      setCopies(0)
    } else {
      setCopies(Math.max(0, val))
    }
  }

  const totalCost = calculateCost(copies)

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm w-full mx-auto my-8">
      <div className="flex items-center space-x-4 mb-6">
        <div className="p-3 bg-primary/20 rounded-xl text-primary">
          <FiFile className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-heading">Single-Sided Rate Calculator</h3>
          <p className="text-gray-500 text-sm">Instantly calculate the exact cost based on bulk rates</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 items-end">
        <div className="w-full sm:w-1/2 flex flex-col space-y-2">
          <label htmlFor="copies" className="font-semibold text-gray-700 flex items-center space-x-2">
            <FiFileText className="text-gray-400" />
            <span>Number of Copies</span>
          </label>
          <input
            id="copies"
            type="number"
            min="1"
            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-lg font-medium outline-none"
            value={copies || ''}
            onChange={handleInputChange}
            placeholder="e.g. 25"
          />
        </div>

        <div className="w-full sm:w-1/2 p-4 sm:p-6 bg-gray-900 rounded-xl flex items-center justify-between text-white shadow-lg overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
          <div className="relative z-10 flex flex-col items-end w-full text-right">
            <p className="text-gray-400 text-sm font-medium mb-1">Total Estimated Cost</p>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl text-yellow-500 font-bold">₹</span>
              <motion.span
                key={totalCost}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-bold tracking-tight"
              >
                {totalCost}
              </motion.span>
            </div>
          </div>
        </div>
      </div>
      
      <p className="mt-6 text-xs text-gray-400 text-center">
        *Calculates the perfect flat rate structure of 1.5x formula rounded up, exactly matching the Xerox rate table. Double-sided prices vary manually.
      </p>
    </div>
  )
}

export default XeroxCalculator
