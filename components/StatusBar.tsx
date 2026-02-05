
import React, { useState, useEffect } from 'react';

const StatusBar: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (d: Date) => {
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full h-[28px] bg-[#ededed] flex items-center justify-between px-5 select-none shrink-0">
      {/* Time */}
      <div className="text-[13px] font-medium text-black tracking-tight">
        {formatTime(time)}
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-1">
        {/* HD Icon */}
        <div className="border border-black/80 rounded-[2px] px-[1px] leading-none flex items-center h-[11px]">
          <span className="text-[8px] font-bold text-black scale-90 origin-center">HD</span>
          <span className="text-[6px] font-bold text-black scale-75 origin-center ml-[-1px]">1</span>
          <span className="text-[6px] font-bold text-black scale-75 origin-center ml-[-2px]">2</span>
        </div>

        {/* WiFi Icon */}
        <svg className="w-[14px] h-[14px] text-black" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21l-12-11.647c4.63-4.469 19.37-4.469 24 0l-12 11.647zm0-15.105c-3.131 0-6.172.934-8.775 2.645l8.775 8.496 8.775-8.496c-2.603-1.711-5.644-2.645-8.775-2.645z" opacity="0.3" />
          <path d="M12 21l-12-11.647c4.63-4.469 19.37-4.469 24 0l-12 11.647z" />
        </svg>

        {/* 5G Signal */}
        <div className="flex items-end space-x-[1px] h-[10px] mb-[1px]">
          <div className="text-[7px] font-bold text-black scale-75 mr-[-2px] mb-[-1px]">5G</div>
          <div className="w-[2px] h-[3px] bg-black"></div>
          <div className="w-[2px] h-[5px] bg-black"></div>
          <div className="w-[2px] h-[7px] bg-black"></div>
          <div className="w-[2px] h-[9px] bg-black"></div>
        </div>

        {/* 4G Signal */}
        <div className="flex items-end space-x-[1px] h-[10px] mb-[1px]">
          <div className="text-[7px] font-bold text-black scale-75 mr-[-2px] mb-[-1px]">4G</div>
          <div className="w-[2px] h-[3px] bg-black"></div>
          <div className="w-[2px] h-[5px] bg-black"></div>
          <div className="w-[2px] h-[7px] bg-black opacity-30"></div>
          <div className="w-[2px] h-[9px] bg-black opacity-30"></div>
        </div>

        {/* Battery */}
        <div className="relative flex items-center ml-0.5">
          <div className="border border-black/40 rounded-[2px] w-[22px] h-[11px] flex items-center px-[1px] relative">
            <div className="bg-black/80 h-[7px] w-[45%] rounded-[1px]"></div>
            <span className="absolute inset-0 flex items-center justify-center text-[7px] font-bold text-black scale-90">43</span>
          </div>
          <div className="w-[1.5px] h-[4px] bg-black/40 rounded-r-[1px] ml-[-0.5px]"></div>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
