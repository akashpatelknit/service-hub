import PropTypes from 'prop-types'
import { cn } from '../../lib/utils'

export const Button = ({ className, children, rounded, variant, ...props }) => {
    return (
        <button
            className={cn(
                'flex items-center justify-center gap-3 px-4 py-1 cursor-pointer select-none [outline:none] outline-none w-fit rounded-md whitespace-nowrap',
                className,
                variant === 'primary-xs' ? 'bg-green-500 text-white text-[12px] py-0 px-2 rounded-[4px] h-[28px]' : '',
                variant === 'primary-sm' ? 'bg-green-500 text-white text-[12px] rounded-[4px] h-[37px]' : '',
                variant === 'primary-outline-sm' ? 'border border-green-500 text-green-500 text-[12px] rounded-[4px] h-[37px]' : '',
                variant === 'primary' ? 'bg-green-500 px-3 text-white font-lexend text-[12px] rounded-[4px] h-[31px]' : '',
                variant === 'primary-lg'
                    ? 'bg-green-500 text-white font-medium py-2 px-4 hover:bg-green-700 transition-colors duration-300 font-lexend rounded-[14px] h-[55px]'
                    : '',
                variant === 'delete' ? 'bg-red-500 px-3 text-white font-lexend text-[12px] rounded-[4px] h-[31px]' : '',
                variant === 'secondary'
                    ? 'bg-gray-100 text-gray-800 font-lexend font-medium py-2 px-4 hover:bg-gray-300 transition-colors duration-300 rounded-[14px] h-[55px]'
                    : '',
                variant === 'secondary-sm'
                    ? 'bg-gray-100 text-gray-800 font-lexend font-medium py-2 px-4 hover:bg-gray-300 transition-colors duration-300 rounded-[4px] h-[37px]'
                    : '',
                variant === 'danger-outline-sm' ? 'border border-[#FF1919] text-[#FF1919] font-lexend text-[12px] rounded-[4px] h-[37px]' : '',
                rounded ? 'rounded-full' : '',
                variant === 'gray'
                    ? 'bg-gray-100 text-gray-800 font-medium py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-300 mt-4'
                    : ''
            )}
            {...props}>
            {children}
        </button>
    )
}

Button.defaultProps = {
    className: '',
    rounded: false,
    variant: 'primary'
}

Button.prototype = {
    className: PropTypes.string,
    children: PropTypes.node.isRequired,
    rounded: PropTypes.bool.isRequired,
    variant: PropTypes.oneOf(['primary', 'secondary', 'danger'])
}

{
    /* <button className="bg-gradient-to-r from-green-600 to-lime-400 text-white font-medium py-2 px-4 rounded-lg hover:from-green-800 hover:to-green-600 transition-colors duration-300 w-fit">
Green Gradient Button
</button>
<button className="bg-gradient-to-r from-amber-500 to-yellow-400 text-gray-800 font-medium py-2 px-4 rounded-lg hover:from-orange-500 hover:to-amber-500 transition-colors duration-300 w-fit">
Orange-Yellow Gradient Button
</button>
<button className="bg-gradient-to-r from-red-500 to-orange-500 text-white font-medium py-2 px-4 rounded-lg hover:from-red-700 hover:to-red-500 transition-colors duration-300 w-fit">
Red-Orange Gradient Button
</button>
<button className="bg-gray-100 text-gray-800 font-medium py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-300 w-fit">
Subtle Gray Button
</button>
<button className="bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 text-white font-medium py-2 px-4 rounded-lg hover:from-green-700 hover:via-yellow-600 hover:to-red-700 transition-colors duration-300 w-fit">
Multi-Tone Gradient Button
</button>

<div className="">
<button className="bg-green-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-green-800 transition-colors duration-300">
  Green Button
</button>

<button className="bg-amber-500 text-gray-800 font-medium py-2 px-4 rounded-lg hover:bg-orange-500 transition-colors duration-300 mt-4">
  Orange Button
</button>

<button className="bg-red-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-red-700 transition-colors duration-300 mt-4">
  Red Button
</button>

<button className="bg-gray-100 text-gray-800 font-medium py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-300 mt-4">
  Subtle Gray Button
</button>

<button className="bg-green-500 text-white font-medium py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-300 mt-4">
  Multi-Tone Button
</button>
</div> */
}
