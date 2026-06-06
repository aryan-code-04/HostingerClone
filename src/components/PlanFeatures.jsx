import React from 'react'
import { AiOutlineGlobal } from 'react-icons/ai'
import { CiHeadphones } from 'react-icons/ci'
import { GrStorage } from 'react-icons/gr'
import { MdOutlineEmail } from 'react-icons/md'
import { TiWaves } from 'react-icons/ti'
import Benefits from './Benefits'


const PlanFeatures = ({ item }) => {
  return (
    <div>
      <div className='flex flex-col gap-1 text-[10px] font-serif text-gray-500'>
                <div className='flex flex-col gap-2 text-[9px] ' >
                    <div className='flex justify-right items-center   gap-1'>
                        <AiOutlineGlobal />
                        <div>Create up to {item.noOfWebsiteCanBeCreated} websites</div>
                    </div>
                    <div className='flex justify-right items-center gap-1'>
                        <TiWaves />
                        <div className='underline decoration-dashed underline-offset-4 decoration-1'>{item.codingCreditsNo} vibe coding credits</div>
                    </div>
                    <div className='flex justify-right items-center gap-1'>
                        <GrStorage />
                        <div>{item.storage} of storage for your files (SSD)</div>
                    </div>
                    <div className='flex justify-right items-center gap-1'>
                        <MdOutlineEmail />
                        <div className='underline decoration-dashed underline-offset-4 decoration-1'>{item.noOfMailbox} mailbox per website - free for 1 year</div>
                        {/* <div className='underline decoration-dashed '> {item.noOfMailbox} mailbox per website - free for 1 year</div> */}
                        {/* <hr class="border-t-2 border-dashed border-black my-6" /> */}
                        {/* <CiHeadphones /> */}
                    </div>
                    <Benefits item={item}/>

                </div>
            </div>
    </div>
  )
}

export default PlanFeatures
