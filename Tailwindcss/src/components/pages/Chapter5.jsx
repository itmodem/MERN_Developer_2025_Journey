import React from 'react'

const Chapter5 = () => {
    return (
        <div className='p-6 '>
            <h1 className='text-2xl text-center text-red-500 font-semibold mb-3 tracking-wide  '>CHAPTER 5 - MARGIN, BORDER, AND PADDING </h1>
            <table className='w-full border border-gray-700 text-left '>
                <thead className='bg-blue-200 '>
                    <tr>
                        <th className='border px-6 py-3 '>Topic</th>
                        <th className='border px-6 py-3 '>Explanation</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className='border px-2 py-1 '>1.Margin </td>
                        <td className='border px-2 py-1 '>Defination - Margin element ke bahar ka space hota hain jaise ki thali me roti aur sabji ke beech thoda gap rakhte hain, yahi margin hain.

                            <td>Direction Specific</td>
                            <td>1.mt- Margin Top <br />
                                2.mb- Margin Bottom <br />
                                3.ml- Margin Left <br />
                                4.mr - Margin Right <br />
                                5.mx - Margin left and right se <br />
                                6.my - Margin top and bottom se
                            </td>
                        </td>
                    </tr>

                    <tr>
                        <td className='border px-2 py-1 '>2.Focus State</td>
                        <td className='border px-2 py-1 '>Syntax: focus: &lt;class&gt;
                            <input type="text" className='border broder-blue-500 focus:ring-2 focus:ring-blue-400 ml-3 ' name='Focus State' placeholder='Focus State ' />
                        </td>
                    </tr>

                    <tr>
                        <td className='border px-2 py-1 '>3.Active State</td>
                        <td className='border px-2 py-1 '>Syntax - Active: &lt;class&gt; -
                            <button className='bg-blue-500 text-white text-center rounded-lg px-4 py-2 ml-3 active:bg-blue-800 font-semibold  '>
                                Active                            </button>
                        </td>
                    </tr>

                    <tr>
                        <td className='border px-2 py-1 '>4.Disabled State</td>
                        <td className='border px-2 py-1 '>Syntax -  disabled: &lt;class&gt; 👉

                            <button className='bg-gray-300 px-4 py-2 opacity-50 rounded-lg ml-3 '>
                                Disabled
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default Chapter5 
