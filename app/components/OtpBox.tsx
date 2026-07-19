"use client"
import React, { useState } from 'react'

type OtpBoxProps = {
  length: number;
  onChange: (value: string) => void;
};

const OtpBox = ({ length, onChange }: OtpBoxProps) => {

     const [otp, setOtp] = useState(new Array(length).fill(""));

     const handlechange = (target: HTMLInputElement, index: number) => {
        const value = target.value;

        if(isNaN(Number(value))) return false;


        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        onChange(newOtp.join(""));


        if(value && index < length -1) {
            document.getElementById(`otp-input-${index + 1}`)?.focus();

        }
       
        


     }

      const handlekeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            document.getElementById(`otp-input-${index-1}`)?.focus();
        }


      }

  return (
    <div className='flex items-center justify-center gap-3'>

      {
        otp?.map((data, index) => {
            return (
                <input 
                key={index}
                id={`otp-input-${index}`}
                type={"text"}
                maxLength={1}
                value={otp[index]}
                onChange={(e)=>handlechange(e.target, index)}
                onKeyDown={(e)=>handlekeyDown(e, index)}
                className='w-[45px] h-[45px] sm:h-[45px] text-center text-[17px] rounded-md border border-[rgba(0,0,0,0.2)]'

                />
            )
        })
      }

    </div>
  )
}

export default OtpBox