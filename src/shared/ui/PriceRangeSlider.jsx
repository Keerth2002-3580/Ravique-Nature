import { useState } from 'react';

const PriceRangeSlider = ({ min = 0, max = 100000, onChange }) => {
  const [range, setRange] = useState([min, max]);

  const handleMinChange = (e) => {
    const value = parseInt(e.target.value);
    const newRange = [Math.min(value, range[1]), range[1]];
    setRange(newRange);
    onChange?.(newRange);
  };

  const handleMaxChange = (e) => {
    const value = parseInt(e.target.value);
    const newRange = [range[0], Math.max(value, range[0])];
    setRange(newRange);
    onChange?.(newRange);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium dark:text-gray-300">
          LKR {range[0].toLocaleString()}
        </span>
        <span className="text-sm font-medium dark:text-gray-300">
          LKR {range[1].toLocaleString()}
        </span>
      </div>
      <div className="space-y-2">
        <input
          type="range"
          min={min}
          max={max}
          value={range[0]}
          onChange={handleMinChange}
          className="w-full"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={range[1]}
          onChange={handleMaxChange}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default PriceRangeSlider;
