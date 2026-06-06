import React from 'react'
import { BiLogoWordpress } from 'react-icons/bi'
import { FaCodepen } from 'react-icons/fa'
import GreeenTickBenefits from './GreeenTickBenefits'

const Benefits = ({ item }) => {
    return (
        <div className='mt-2 flex flex-col gap-1 text-[10px] font-serif text-gray-700'>

            <div className='font-semibold'>{item.benefitsTitle}</div>
            {/* <div className={item.isWordPressMaintained ? 'flex gap-2 items-center ' : 'hidden'}>
                <BiLogoWordpress />
                <div>{item.wordPressMaintenancDescription}</div>
            </div>
            <div className={item.isDragDropFacity ? 'flex gap-2 items-center ' : 'hidden'}>
                <FaCodepen  color="#000000" />
                <div>{item.DragDropDescription}</div>
            </div> */}
            <GreeenTickBenefits item={item} />

        </div>
    )
}

export default Benefits
