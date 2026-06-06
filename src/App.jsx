import React from 'react'
import { AiOutlineGlobal } from 'react-icons/ai';
import Pricing from './components/Pricing';
import { dataArray } from './data/dataArray.data';
import PlanFeatures from './components/PlanFeatures';
// import { Features } from './components/Features';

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
      renewalPrice: '289',
      noOfWebsiteCanBeCreated: '1',
      codingCreditsNo: '5',
      storage: '10 GB',
      noOfMailbox: '1',
      benefitsTitle: 'What you get:',


      benefitsWithGreenTick: [
        {
          isWordPressMaintained: true,
          benefit: 'WordPress sites maintained for you',
        },
        {
          isDragDropFacility: true,
          benefit: 'Drag and drop website builder',
        },
        {
          benefit: 'Keep every site safe with free SSL',
        },
        {
          benefit: 'Weekly auto backups for easy data recovery',
        },
        {
          benefit: 'Migrate your site for free and with no downtime'
        }
      ],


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
      renewalPrice: '449',
      most: 'MOST POPULAR',
      noOfWebsiteCanBeCreated: '3',
      codingCreditsNo: '5',
      storage: '20 GB',
      noOfMailbox: '2',
      benefitsTitle: 'All the benefits of Single, plus:',
      benefitsWithGreenTick: [
        {

          benefit: 'Free Email marketing for 1 year',
        },
        {
          benefit: 'Free domain for 1 year'

        }
      ],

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
      renewalPrice: '649',
      noOfWebsiteCanBeCreated: '50',
      codingCreditsNo: '5',
      storage: '50 GB',
      noOfMailbox: '5',
      benefitsTitle: 'Everything in Premium, plus:',
      benefitsWithGreenTick: [
        {
          benefit: '5 Managed Node.js web apps',
          extraAsideIcon: true,
          valueOfExtraAsideIcon: 'NEW',
          isNodejs: true,

        },
        {
          benefit: 'Daily and on-demand backups to prevent any data loss',
        },

        {
          benefit: 'Build an ecommerce site with AI',
        },
        {
          benefit: 'AI Agent for WordPress',
          extraAsideIcon: true,
          valueOfExtraAsideIcon: 'FREE'
        },
        {
          benefit: 'Create ready-to-go WordPress sites in minutes with AI',
        },
        {
          benefit: 'Enjoy maximum website speed with free CDN',
        },
        {
          benefit: 'Manage sites easier with WordPress Multisite',
        }
      ],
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
      renewalPrice: '1,599',
      noOfWebsiteCanBeCreated: '100',
      codingCreditsNo: '5',
      storage: '100 GB',
      noOfMailbox: '10',
      benefitsTitle: 'All the benefits of Business, plus:',
      benefitsWithGreenTick: [
        {
          isNodejs: true,
          benefit: '10 Managed Node.js web apps',
          extraAsideIcon: true,
          valueOfExtraAsideIcon: 'NEW',


        },
        {

          benefit: 'Enjoy priority expert support – 24/7',
        },
        {
          benefit: 'Handle peak traffic with a power boost for a week/month',
        },
        {
          benefit: 'Get extra control and stability with a dedicated IP address',
        },
        {
          benefit: '100 PHP workers for busy sites',
        },
        {
          benefit: '2M inodes to scale your files',
        },
        {
          benefit: '4 GB RAM for smooth site performance',
        }
      ],
    }
  ];


  return (
    <div>
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4   md:p-12 lg:p-6 gap-[10px] justify-center  flex-wrap h-[full] items-stretch auto-rows-fr"
      >

        {
          dataArray.map((item, index) => (
            <div key={index} className='h-full'>

              <div className={
                (item.isPopular
                  ? 'bg-violet-500 text-2xl  border-violet-500 rounded-2xl '
                  : '') +
                'h-full flex flex-col'
              }>


                <div className='h-[30px]'>
                  <div className={item.isPopular ? 'font-semibold text-[10px]  flex justify-center py-[7px] text-white' : ''}>
                    {item.most}
                  </div>
                </div>


                <div
                  className={
                    'flex flex-col gap-2 p-4 shadow-md rounded-2xl h-full bg-white text-black ' +
                    (item.isBigger
                      ? 'border-[1.5px] border-violet-500'
                      : 'border border-gray-300')
                  }
                >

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
                    <Pricing item={item} />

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

                  <hr className='my-2 border-gray-300' />

                  {/* FEATURES */}
                  <PlanFeatures item={item} />
                  {/* <Features item={item} /> */}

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
