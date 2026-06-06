import React from 'react'

const Pricing = ({ item }) => {
    return (
        <div>
            <div className='flex flex-col gap-0 mt-[27px] h-[70px]'>
                <div className='text-[10px] text-gray-500 line-through'> &#8377;{item.priceBeforeDiscount}</div>

                <div className='flex flex-row'>
                    <div className='text-[18px] font-bold'> &#8377;{item.priceAfterDiscount}</div>
                    <div className='text-[10px] text-gray-500 mt-[12px] '>/mo</div>
                </div>
                <div className='text-[11px] text-gray-900 font-bold'>{item.extraMonthOffered}</div>
            </div>
        </div>
    )
}

export default Pricing
