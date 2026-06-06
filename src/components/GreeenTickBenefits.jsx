import React from 'react'
import { FaCheck, FaCodepen, FaNodeJs } from 'react-icons/fa'
import { TiTick } from 'react-icons/ti'
import BenefitsRepresentatedWithIcon from './BenefitsRepresentatedWithIcon'
import { BiLogoWordpress } from 'react-icons/bi'

const GreeenTickBenefits = ({ item }) => {
    return (
        <div>
            {item?.benefitsWithGreenTick?.map((benefit, index) => (
                <div key={index}>
                    <div className='flex items-center gap-1 justify-between '>


                        <div className='flex items-center gap-1 '>
                            <div>
                                {benefit.isNodejs?
                                <FaNodeJs />:
                                benefit.isWordPressMaintained?
                                <BiLogoWordpress />:
                                benefit.isDragDropFacility?
                                <FaCodepen  color="#000000" />:
                                <FaCheck className="text-green-500 font-thin" />}
                            </div>
                            
                            {/* <BenefitsRepresentatedWithIcon benefits={benefit} /> */}
                            <div>{benefit.benefit}</div>
                        </div>

                        <div>
                            {benefit.extraAsideIcon && (
                                <div className="bg-green-200 text-green-800 text-[7px] font-bold py-1 px-2 rounded-2xl w-[full]">
                                    {benefit.valueOfExtraAsideIcon}
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            ))}
        </div>
    )
}

export default GreeenTickBenefits
