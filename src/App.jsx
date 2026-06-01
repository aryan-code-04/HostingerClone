import React from 'react'
import { AiOutlineGlobal } from 'react-icons/ai';

const App = () => {
  const dataArray = [
    {
      planName: 'Standard',
      description: 'A great solution for beginners',
      discount: 83,
      priceBeforeDiscount: 399,
      priceAfterDiscount: 69,
      Offered48MonthsPrice: '3,312 ',
      Regular48MonthsPrice: '19,152',
      renewalPrice: '289'

    },
    {
      planName: 'Premium',
      description: 'Everything you need to get started',
      discount: 75,
      priceBeforeDiscount: 599,
      priceAfterDiscount: 149,
      isPopular: true,
      isBigger: true,
      extraMonthOffered: '+2 mo. free',
      Offered48MonthsPrice: '7,152 ',
      Regular48MonthsPrice: '28,752',
      renewalPrice: '449'

    },
    {
      planName: 'Business',
      description: 'More tools and power for growth',
      discount: 64,
      priceBeforeDiscount: 699,
      priceAfterDiscount: 249,
      extraMonthOffered: '+2 mo. free',
      Offered48MonthsPrice: '11,952 ',
      Regular48MonthsPrice: '33,552',
      renewalPrice: '649'
    },
    {
      planName: 'Cloud Startup',
      description: '20X more power for your websites with Cloud hosting',
      discount: 65,
      priceBeforeDiscount: 1699,
      priceAfterDiscount: 599,
      extraMonthOffered: '+2 mo. free',
      Offered48MonthsPrice: '28,752 ',
      Regular48MonthsPrice: '81,552',
      renewalPrice: '1,599'
    }
  ];
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 p-4 md:p-12 lg:p-10 flex flex-row gap-4 justify-center  flex-wrap">

        {
          dataArray.map((item, index) => (
            <div key={index}>

              <div className={'flex flex-col gap-2 p-4  shadow-md rounded-2xl h-[450px] '+ (item.isBigger ? 'border-2 border-violet-500' : 'border border-gray-300')}>

                {/* Discount DIV */}
                <div className="flex flex-row justify-end   text-violet-500   ">
                  <div className='mx-2 bg-violet-100 font-semibold text-[10px] font-arial  rounded-lg px-2 '>
                    {item.discount}% off
                  </div>
                </div>

                <div className='flex flex-col h-[130px]'>

                  {/* PLAN NAME */}
                  <div className='text-bold font-semibold text-[12px]'>{item.planName}</div>

                  {/* DESCRIPTION */}
                  <div className='text-[10px] text-gray-800'>{item.description}</div>

                  {/* PRICE DETAILS */}
                  <div className='flex flex-col gap-0 mt-[27px] h-[70px]'>
                    <div className='text-[10px] text-gray-500 line-through'> &#8377;{item.priceBeforeDiscount}</div>

                    <div className='flex flex-row'>
                      <div className='text-[18px] font-bold'> &#8377;{item.priceAfterDiscount}</div>
                      <div className='text-[10px] text-gray-500 mt-[12px] '>/mo</div>
                    </div>
                    <div className='text-[11px] text-gray-900 font-bold'>{item.extraMonthOffered}</div>
                  </div>

                </div>


                {/* CHOOSE PLAN BUTTON */}
                <button className={'py-2 rounded border border-violet-500  text-[12px] ' + (item.isPopular ? 'bg-violet-600 text-white font-semibold hover:bg-violet-700' : 'text-violet-700 font-semibold hover:bg-violet-100')}>
                  Choose Plan
                </button>

                {/* DETAILED EXPLANATION OF PLAN */}
                <div className='flex flex-col mt-[2px] text-[8px] text-gray-500'>
                  <div>Get 48 months for ₹{item.Offered48MonthsPrice} (regular price ₹{item.Regular48MonthsPrice}).</div>
                  <div>Renews at ₹{item.renewalPrice}/mo.</div>
                </div>

                <hr className='my-2 border-gray-300'/>

                {/* FEATURES */}
                <div className='flex flex-col gap-1 text-[10px] text-gray-700'>
                  <div >
                    <AiOutlineGlobal />

                  </div>
                </div>

              </div>



            </div>
          ))
        }

      </div>
    </div>
  )
}

export default App
